# 🌴 SurvivLA: ACS CAN Personal Navigator (L.A. Edition)

**SurvivLA** is an AI-powered policy navigation tool designed to help cancer patients in Los Angeles overcome non-medical barriers to care. By analyzing a patient's financial, housing, and insurance status, the system matches them with specific California state protections (like SB 987, SB 496) and generates professional advocacy emails to cut through bureaucracy.

![SurvivLA Dashboard](https://via.placeholder.com/800x400?text=SurvivLA+Dashboard+Preview)

---

## 🚀 Quick Start Guide

You can start the entire application (Frontend + Backend) with a single command.

### Prerequisites

1.  **Node.js** (v16 or higher)
2.  **Python** (v3.9 or higher)

### 1. Installation

First, clone the repository or download the source code.

```bash
# Navigate to the project folder
cd SurvivLA
```

**Backend Setup:**

```bash
cd backend
python -m venv venv
.\venv\Scripts\activate   # Activate virtual environment
pip install -r requirements.txt
cd ..
```

**Frontend Setup:**

```bash
cd frontend
npm install
cd ..
```

---

### 2. Running the Application

**Option A: The Easy Way (Recommended)**
Run this command from the main `SurvivLA` folder. It starts both servers automatically.

```bash
npm run dev
```

**Option B: Manual Start (Two Terminals)**
If you prefer running them separately:

_Terminal 1 (Backend):_

```bash
cd backend
.\venv\Scripts\activate
python main.py
```

_Terminal 2 (Frontend):_

```bash
cd frontend
npm run dev
```

---

### 3. Usage

1.  Open your browser to `http://localhost:5173`.
2.  **Sign Up / Login**: Create a username (e.g., "Neighbor").
3.  **Profile Setup**: Enter a Zip Code (e.g., 90033), Income, and Rent.
    - _Try entering $0 income to see Financial Toxicity warnings._
    - _Try "Medi-Cal" to see specialist access barriers._
4.  **Dashboard**: View your "Disposable Income" and "Risk Factors".
5.  **Action Plan**: Click "View Advocacy Options" to see matched policies.
6.  **Generate Email**: Select a policy (e.g., SB 987) and click "Draft Advocacy Email" to get a ready-to-send letter for your State Senator.

---

## 🛠️ Troubleshooting

**Issue: "Address already in use (Port 8000)"**

- This means the backend is already running in another window.
- **Fix:** Close ALL terminal windows and run `npm run dev` again.

**Issue: "Analysis Failed"**

- Ensure the backend terminal says `Application startup complete`.
- Check that you input a valid 5-digit Zip Code.

---

## 🏗️ Technical Architecture

- **Frontend**: React, Vite, TailwindCSS (Glassmorphism UI), Lucide Icons, Framer Motion.
- **Backend**: FastAPI, Pydantic (Data Validation).
- **AI Engine**: Deterministic Policy Matching Engine (Hybrid Logic).
- **Database**: JSON-based flat files (`profiles_db.json`, `users_db.json`) for zero-config persistence.
- **Validation**: Multi-layer validation system with comprehensive security measures.

---

## 🤖 AI Personalization

SurvivLA's AI engine generates **truly personalized summaries** based on each user's unique situation:

### Dynamic Summary Features

- **Specific Dollar Amounts**: Shows exact rent, income, and disposable income
- **Situation-Based Logic**: Different messages for different severity levels:
  - 🚨 **Unhoused**: Emergency housing intervention language
  - ⚠️ **Extreme Stress** (rent > 70%): Crisis-level financial toxicity warnings
  - 📊 **High Stress** (rent > 40%): Financial protection recommendations
  - 🏥 **Medical Barriers**: Insurance-specific access issues
  - ✅ **Stable**: Preventive guidance and surprise billing warnings

### Example Personalization

```
User with $2,800 rent on $3,000 income:
"At $2,800/month on $3,000 income, you have only $200 for food,
utilities, AND cancer treatment. This is the 'Cancer Tax' in its
most brutal form."

User with Medi-Cal:
"Medi-Cal networks often delay the specialized testing required for
Prostate Cancer, particularly for Stage 2 diagnoses."
```

See `DYNAMIC_SUMMARY.md` for detailed examples and technical implementation.

---

## 🔒 Data Validation & Security

SurvivLA implements **comprehensive, multi-layered data validation** to ensure data integrity and security:

### Validation Layers

1. **Frontend Validation**: Real-time feedback with inline error messages
2. **Backend Validation**: Server-side validation with detailed error reporting
3. **Type Safety**: Pydantic models ensure correct data types

### Security Features

- ✅ **XSS Prevention**: Removes script tags and event handlers
- ✅ **SQL Injection Prevention**: Blocks SQL commands and patterns
- ✅ **Input Sanitization**: All user inputs are cleaned before storage
- ✅ **Range Validation**: Realistic min/max values for all numeric fields
- ✅ **Enum Whitelisting**: Only predefined values accepted for categories
- ✅ **LA County Zip Validation**: 200+ valid LA County zip codes

### Testing

Run the comprehensive test suite to verify validation:

```bash
# Unit Tests
cd backend
python test_validation.py

# Integration Tests
python test_integration.py
```

**All tests passing ✅** - See `VALIDATION.md` for detailed documentation.

---

## 📜 License

© 2026 ACS CAN - Los Angeles Division. Generated for Hackathon purposes.
