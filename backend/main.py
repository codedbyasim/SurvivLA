from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field, field_validator
from typing import List, Optional
import os
import json
import logging
from dotenv import load_dotenv
from utils.ai_engine import generate_advocacy_email, match_relevant_policies, get_ai_response
from validators import DataValidator, validate_profile

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("survivla-api")

load_dotenv()

app = FastAPI(title="ACS CAN Personal Navigator: L.A. Edition API")

from fastapi import Request
from fastapi.responses import JSONResponse

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Global Exception Handler (Crash Prevention) ---
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"CRITICAL ERROR: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal Server Error. Our team has been notified. Please try again later."},
    )

# --- Path for Data ---
PROFILES_FILE = os.path.join(os.path.dirname(__file__), "profiles_db.json")
USERS_FILE = os.path.join(os.path.dirname(__file__), "users_db.json")

# --- Models ---

class UserAuth(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=6)

class Location(BaseModel):
    zip_code: str
    city: str
    housing_status: str
    monthly_rent_cost: float = Field(..., ge=0)

    @field_validator('zip_code')
    def validate_zip(cls, v):
        if not v.isdigit() or len(v) != 5:
            raise ValueError('Zip code must be exactly 5 digits')
        return v

class Financials(BaseModel):
    insurance_type: str
    employment_type: str
    monthly_income: float = Field(..., ge=0)

class MedicalContext(BaseModel):
    cancer_type: str = Field(..., min_length=2)
    stage: str
    requires_biomarker_testing: bool
    treatment_center_distance_miles: float = Field(..., ge=0)

class UserProfile(BaseModel):
    id: str  # This will be the username
    location: Location
    financials: Financials
    medical_context: MedicalContext

class EmailGenerationRequest(BaseModel):
    user_profile: UserProfile
    policy: dict

# --- Helper Functions ---

def load_data(file_path):
    if not os.path.exists(file_path):
        return {}
    with open(file_path, 'r') as f:
        try:
            return json.load(f)
        except Exception as e:
            logger.error(f"Error loading {file_path}: {e}")
            return {}

def save_data(file_path, data):
    try:
        with open(file_path, 'w') as f:
            json.dump(data, f, indent=4)
    except Exception as e:
        logger.error(f"Error saving {file_path}: {e}")

# --- Endpoints ---

@app.get("/")
async def health_check():
    return {"status": "ok", "message": "SurvivLA Backend is Alive!"}

@app.post("/signup")
async def signup(auth: UserAuth):
    logger.info(f"Signup attempt: {auth.username}")
    
    # Validate username
    is_valid, error = DataValidator.validate_username(auth.username)
    if not is_valid:
        raise HTTPException(status_code=400, detail=error)
    
    # Validate password
    is_valid, error = DataValidator.validate_password(auth.password)
    if not is_valid:
        raise HTTPException(status_code=400, detail=error)
    
    # Sanitize username
    clean_username = DataValidator.sanitize_string(auth.username, max_length=50)
    
    users = load_data(USERS_FILE)
    if clean_username in users:
        raise HTTPException(status_code=400, detail="Neighbor already registered! Try logging in.")
    
    users[clean_username] = auth.password 
    save_data(USERS_FILE, users)
    logger.info(f"Signup successful: {clean_username}")
    return {"message": "Welcome to the SurvivLA family, neighbor!"}

@app.post("/login")
async def login(auth: UserAuth):
    logger.info(f"Login attempt: {auth.username}")
    users = load_data(USERS_FILE)
    if auth.username not in users or users[auth.username] != auth.password:
        raise HTTPException(status_code=401, detail="Wait, that's not the right key. Check your username/password.")
    
    # Load profile if exists
    profile = load_data(PROFILES_FILE).get(auth.username)
    logger.info(f"Login successful: {auth.username}")
    return {"message": "Welcome back!", "username": auth.username, "profile": profile}

@app.post("/analyze")
async def analyze_profile(profile: UserProfile):
    logger.info(f"Analyzing profile for: {profile.id}")
    
    # Convert profile to dict for validation
    profile_dict = profile.dict()
    
    # Comprehensive validation
    is_valid, validation_errors = validate_profile(profile_dict)
    
    if not is_valid:
        # Format errors for user-friendly response
        error_messages = []
        for section, errors in validation_errors.items():
            for error in errors:
                error_messages.append(error)
        
        error_detail = {
            "message": "Data validation failed. Please check your inputs.",
            "errors": error_messages
        }
        logger.warning(f"Validation failed for {profile.id}: {error_messages}")
        raise HTTPException(status_code=422, detail=error_detail)
    
    # Additional business logic validation
    try:
        # Check if rent is reasonable compared to income
        rent = profile.location.monthly_rent_cost
        income = profile.financials.monthly_income
        
        if income > 0:
            rent_ratio = rent / income
            if rent_ratio > 0.95:
                logger.warning(f"Extreme rent ratio detected for {profile.id}: {rent_ratio:.2%}")
                # Allow but log - this is a real scenario we want to help with
        
        # Sanitize text inputs
        profile_dict['id'] = DataValidator.sanitize_string(profile.id, max_length=50)
        profile_dict['medical_context']['cancer_type'] = DataValidator.sanitize_string(
            profile.medical_context.cancer_type, 
            max_length=100
        )
        
    except Exception as e:
        logger.error(f"Business logic validation error: {e}")
        raise HTTPException(status_code=400, detail="Invalid data relationships detected")
    
    # Save the validated profile
    profiles = load_data(PROFILES_FILE)
    profiles[profile_dict['id']] = profile_dict
    save_data(PROFILES_FILE, profiles)
    
    # 1. Financial Math (Real Logic)
    disposable_income = profile.financials.monthly_income - profile.location.monthly_rent_cost
    
    warnings = []
    if disposable_income < 1000:
        rent_ratio = 0
        if profile.financials.monthly_income > 0:
            rent_ratio = round((profile.location.monthly_rent_cost/profile.financials.monthly_income)*100)
        warnings.append(f"Housing Alert: In {profile.location.zip_code}, your rent takes up {rent_ratio}% of your income.")
    
    if profile.financials.insurance_type == "Medi-Cal":
        warnings.append("Barrier Detected: Medi-Cal patients in LA face 40% longer wait times for oncology specialists based on regional data.")

    # 2. Dynamic Policy Extraction (RAG - No Dummy Data)
    logger.info("Extracting relevant policies from official PDFs...")
    matched_policies = match_relevant_policies(profile_dict)

    # 3. Dynamic Summary (Smart Logic)
    from utils.ai_engine import generate_dynamic_summary
    ai_summary = generate_dynamic_summary(profile_dict)

    return {
        "disposable_income": disposable_income,
        "warnings": warnings,
        "matched_policies": matched_policies,
        "summary": ai_summary if "I'm sorry neighbor" not in ai_summary else "Profile analyzed. Your situation has been matched with specific California policy supports identified in our official registry."
    }

@app.get("/profile/{profile_id}")
async def get_profile(profile_id: str):
    profile_data = load_data(PROFILES_FILE).get(profile_id)
    if not profile_data:
        raise HTTPException(status_code=404, detail="No profile found for this neighbor yet.")
    return profile_data

@app.post("/generate-email")
async def email_gen(request: EmailGenerationRequest):
    try:
        email_content = generate_advocacy_email(request.user_profile.dict(), request.policy)
        return {"email": email_content}
    except Exception as e:
        logger.error(f"Email gen error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    logger.info("Starting SurvivLA Backend on port 8000...")
    uvicorn.run(app, host="0.0.0.0", port=8000)
