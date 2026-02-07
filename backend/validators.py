"""
Data Source Validation Module
------------------------------
Comprehensive validation for all user inputs to ensure data integrity,
security, and proper formatting. This prevents invalid data from entering
the system and provides clear error messages.
"""

import re
from typing import Any, Dict, List, Optional, Tuple
from datetime import datetime


class ValidationError(Exception):
    """Custom exception for validation errors"""
    def __init__(self, field: str, message: str):
        self.field = field
        self.message = message
        super().__init__(f"{field}: {message}")


class DataValidator:
    """Centralized validation logic for all data sources"""
    
    # LA County valid zip codes (sample - expand as needed)
    LA_COUNTY_ZIPS = {
        '90001', '90002', '90003', '90004', '90005', '90006', '90007', '90008',
        '90010', '90011', '90012', '90013', '90014', '90015', '90016', '90017',
        '90018', '90019', '90020', '90021', '90022', '90023', '90024', '90025',
        '90026', '90027', '90028', '90029', '90031', '90032', '90033', '90034',
        '90035', '90036', '90037', '90038', '90039', '90040', '90041', '90042',
        '90043', '90044', '90045', '90046', '90047', '90048', '90049', '90056',
        '90057', '90058', '90059', '90061', '90062', '90063', '90064', '90065',
        '90066', '90067', '90068', '90069', '90071', '90077', '90089', '90094',
        '90095', '90210', '90211', '90212', '90230', '90232', '90247', '90248',
        '90249', '90250', '90254', '90255', '90260', '90262', '90265', '90266',
        '90270', '90272', '90274', '90275', '90277', '90278', '90280', '90290',
        '90291', '90292', '90293', '90301', '90302', '90303', '90304', '90305',
        '90401', '90402', '90403', '90404', '90405', '90501', '90502', '90503',
        '90504', '90505', '90601', '90602', '90603', '90604', '90605', '90606',
        '90638', '90640', '90650', '90660', '90670', '90701', '90703', '90704',
        '90706', '90710', '90712', '90713', '90715', '90716', '90717', '90723',
        '90731', '90732', '90744', '90745', '90746', '90755', '90802', '90803',
        '90804', '90805', '90806', '90807', '90808', '90810', '90813', '90814',
        '90815', '91001', '91006', '91007', '91008', '91010', '91011', '91016',
        '91020', '91024', '91030', '91040', '91042', '91101', '91103', '91104',
        '91105', '91106', '91107', '91108', '91201', '91202', '91203', '91204',
        '91205', '91206', '91207', '91208', '91214', '91301', '91302', '91303',
        '91304', '91306', '91307', '91311', '91316', '91324', '91325', '91326',
        '91330', '91331', '91335', '91340', '91342', '91343', '91344', '91345',
        '91352', '91356', '91364', '91367', '91401', '91402', '91403', '91405',
        '91406', '91411', '91423', '91436', '91501', '91502', '91504', '91505',
        '91506', '91601', '91602', '91604', '91605', '91606', '91607', '91608',
        '91702', '91706', '91722', '91723', '91724', '91731', '91732', '91733',
        '91740', '91741', '91744', '91745', '91746', '91748', '91750', '91754',
        '91755', '91765', '91766', '91767', '91768', '91770', '91773', '91775',
        '91776', '91780', '91789', '91790', '91791', '91792', '91801', '91803'
    }
    
    VALID_INSURANCE_TYPES = {'Medi-Cal', 'PPO', 'HMO', 'Uninsured'}
    VALID_EMPLOYMENT_TYPES = {'Full-Time', 'Part-Time', 'Gig Economy', 'Unemployed'}
    VALID_HOUSING_STATUS = {'Renter', 'Owner', 'Unhoused'}
    VALID_CANCER_STAGES = {'Stage 1', 'Stage 2', 'Stage 3', 'Stage 4', 'Unknown'}
    
    # Common cancer types (expand as needed)
    VALID_CANCER_TYPES = {
        'Lung Cancer', 'Breast Cancer', 'Prostate Cancer', 'Colorectal Cancer',
        'Melanoma', 'Bladder Cancer', 'Non-Hodgkin Lymphoma', 'Kidney Cancer',
        'Leukemia', 'Pancreatic Cancer', 'Thyroid Cancer', 'Liver Cancer',
        'Ovarian Cancer', 'Cervical Cancer', 'Stomach Cancer', 'Brain Cancer',
        'Multiple Myeloma', 'Esophageal Cancer', 'Other'
    }
    
    @staticmethod
    def validate_zip_code(zip_code: str, strict_la: bool = False) -> Tuple[bool, Optional[str]]:
        """
        Validate zip code format and optionally check if it's in LA County
        
        Args:
            zip_code: The zip code to validate
            strict_la: If True, only accept LA County zip codes
            
        Returns:
            Tuple of (is_valid, error_message)
        """
        if not zip_code:
            return False, "Zip code is required"
        
        # Remove any whitespace
        zip_code = str(zip_code).strip()
        
        # Check format (5 digits)
        if not re.match(r'^\d{5}$', zip_code):
            return False, "Zip code must be exactly 5 digits"
        
        # Check if in LA County (if strict mode)
        if strict_la and zip_code not in DataValidator.LA_COUNTY_ZIPS:
            return False, f"Zip code {zip_code} is not in Los Angeles County. This tool is designed for LA residents."
        
        return True, None
    
    @staticmethod
    def validate_currency(amount: Any, field_name: str, min_val: float = 0, max_val: float = 1000000) -> Tuple[bool, Optional[str]]:
        """
        Validate currency amounts
        
        Args:
            amount: The amount to validate
            field_name: Name of the field for error messages
            min_val: Minimum allowed value
            max_val: Maximum allowed value
            
        Returns:
            Tuple of (is_valid, error_message)
        """
        try:
            amount = float(amount)
        except (ValueError, TypeError):
            return False, f"{field_name} must be a valid number"
        
        if amount < min_val:
            return False, f"{field_name} cannot be less than ${min_val}"
        
        if amount > max_val:
            return False, f"{field_name} cannot exceed ${max_val:,.0f} (seems unrealistic)"
        
        return True, None
    
    @staticmethod
    def validate_distance(distance: Any) -> Tuple[bool, Optional[str]]:
        """Validate distance in miles"""
        try:
            distance = float(distance)
        except (ValueError, TypeError):
            return False, "Distance must be a valid number"
        
        if distance < 0:
            return False, "Distance cannot be negative"
        
        if distance > 500:
            return False, "Distance seems unrealistic (max 500 miles)"
        
        return True, None
    
    @staticmethod
    def validate_enum(value: str, valid_values: set, field_name: str) -> Tuple[bool, Optional[str]]:
        """
        Validate that a value is in a set of allowed values
        
        Args:
            value: The value to validate
            valid_values: Set of valid values
            field_name: Name of the field for error messages
            
        Returns:
            Tuple of (is_valid, error_message)
        """
        if not value:
            return False, f"{field_name} is required"
        
        if value not in valid_values:
            return False, f"{field_name} must be one of: {', '.join(sorted(valid_values))}"
        
        return True, None
    
    @staticmethod
    def validate_cancer_type(cancer_type: str) -> Tuple[bool, Optional[str]]:
        """Validate cancer type with fuzzy matching"""
        if not cancer_type or len(cancer_type.strip()) < 2:
            return False, "Cancer type is required (minimum 2 characters)"
        
        cancer_type = cancer_type.strip()
        
        # Check if it's in our known list (case-insensitive)
        cancer_type_lower = cancer_type.lower()
        for valid_type in DataValidator.VALID_CANCER_TYPES:
            if cancer_type_lower == valid_type.lower():
                return True, None
        
        # If not in list but looks reasonable, allow it
        if len(cancer_type) >= 3 and re.match(r'^[a-zA-Z\s\-]+$', cancer_type):
            return True, None
        
        return False, "Cancer type contains invalid characters"
    
    @staticmethod
    def validate_username(username: str) -> Tuple[bool, Optional[str]]:
        """Validate username format"""
        if not username:
            return False, "Username is required"
        
        username = username.strip()
        
        if len(username) < 3:
            return False, "Username must be at least 3 characters"
        
        if len(username) > 50:
            return False, "Username cannot exceed 50 characters"
        
        # Only allow alphanumeric, underscore, and hyphen
        if not re.match(r'^[a-zA-Z0-9_-]+$', username):
            return False, "Username can only contain letters, numbers, underscores, and hyphens"
        
        return True, None
    
    @staticmethod
    def validate_password(password: str) -> Tuple[bool, Optional[str]]:
        """Validate password strength"""
        if not password:
            return False, "Password is required"
        
        if len(password) < 6:
            return False, "Password must be at least 6 characters"
        
        if len(password) > 128:
            return False, "Password is too long (max 128 characters)"
        
        # Optional: Add complexity requirements
        # if not re.search(r'[A-Z]', password):
        #     return False, "Password must contain at least one uppercase letter"
        
        return True, None
    
    @classmethod
    def validate_location(cls, location: Dict[str, Any]) -> List[str]:
        """
        Validate location data
        
        Returns:
            List of error messages (empty if valid)
        """
        errors = []
        
        # Validate zip code
        zip_code = location.get('zip_code')
        is_valid, error = cls.validate_zip_code(zip_code, strict_la=False)
        if not is_valid:
            errors.append(f"zip_code: {error}")
        
        # Validate housing status
        housing_status = location.get('housing_status')
        is_valid, error = cls.validate_enum(housing_status, cls.VALID_HOUSING_STATUS, "housing_status")
        if not is_valid:
            errors.append(f"housing_status: {error}")
        
        # Validate rent cost
        rent = location.get('monthly_rent_cost')
        is_valid, error = cls.validate_currency(rent, "monthly_rent_cost", min_val=0, max_val=50000)
        if not is_valid:
            errors.append(f"monthly_rent_cost: {error}")
        
        return errors
    
    @classmethod
    def validate_financials(cls, financials: Dict[str, Any]) -> List[str]:
        """
        Validate financial data
        
        Returns:
            List of error messages (empty if valid)
        """
        errors = []
        
        # Validate insurance type
        insurance = financials.get('insurance_type')
        is_valid, error = cls.validate_enum(insurance, cls.VALID_INSURANCE_TYPES, "insurance_type")
        if not is_valid:
            errors.append(f"insurance_type: {error}")
        
        # Validate employment type
        employment = financials.get('employment_type')
        is_valid, error = cls.validate_enum(employment, cls.VALID_EMPLOYMENT_TYPES, "employment_type")
        if not is_valid:
            errors.append(f"employment_type: {error}")
        
        # Validate monthly income
        income = financials.get('monthly_income')
        is_valid, error = cls.validate_currency(income, "monthly_income", min_val=0, max_val=500000)
        if not is_valid:
            errors.append(f"monthly_income: {error}")
        
        return errors
    
    @classmethod
    def validate_medical_context(cls, medical: Dict[str, Any]) -> List[str]:
        """
        Validate medical context data
        
        Returns:
            List of error messages (empty if valid)
        """
        errors = []
        
        # Validate cancer type
        cancer_type = medical.get('cancer_type')
        is_valid, error = cls.validate_cancer_type(cancer_type)
        if not is_valid:
            errors.append(f"cancer_type: {error}")
        
        # Validate stage
        stage = medical.get('stage')
        is_valid, error = cls.validate_enum(stage, cls.VALID_CANCER_STAGES, "stage")
        if not is_valid:
            errors.append(f"stage: {error}")
        
        # Validate biomarker testing (boolean)
        biomarker = medical.get('requires_biomarker_testing')
        if not isinstance(biomarker, bool):
            errors.append("requires_biomarker_testing: Must be true or false")
        
        # Validate distance
        distance = medical.get('treatment_center_distance_miles')
        is_valid, error = cls.validate_distance(distance)
        if not is_valid:
            errors.append(f"treatment_center_distance_miles: {error}")
        
        return errors
    
    @classmethod
    def validate_user_profile(cls, profile: Dict[str, Any]) -> Dict[str, List[str]]:
        """
        Validate complete user profile
        
        Returns:
            Dictionary with validation errors grouped by section
        """
        all_errors = {
            'location': [],
            'financials': [],
            'medical_context': [],
            'general': []
        }
        
        # Validate ID
        user_id = profile.get('id')
        is_valid, error = cls.validate_username(user_id)
        if not is_valid:
            all_errors['general'].append(f"id: {error}")
        
        # Validate each section
        if 'location' in profile:
            all_errors['location'] = cls.validate_location(profile['location'])
        else:
            all_errors['general'].append("location: Location data is required")
        
        if 'financials' in profile:
            all_errors['financials'] = cls.validate_financials(profile['financials'])
        else:
            all_errors['general'].append("financials: Financial data is required")
        
        if 'medical_context' in profile:
            all_errors['medical_context'] = cls.validate_medical_context(profile['medical_context'])
        else:
            all_errors['general'].append("medical_context: Medical context is required")
        
        # Remove empty error lists
        all_errors = {k: v for k, v in all_errors.items() if v}
        
        return all_errors
    
    @staticmethod
    def sanitize_string(value: str, max_length: int = 200) -> str:
        """
        Sanitize string input to prevent injection attacks
        
        Args:
            value: The string to sanitize
            max_length: Maximum allowed length
            
        Returns:
            Sanitized string
        """
        if not value:
            return ""
        
        # Convert to string and strip whitespace
        value = str(value).strip()
        
        # Truncate if too long
        if len(value) > max_length:
            value = value[:max_length]
        
        # Remove any potential script tags or SQL injection attempts
        dangerous_patterns = [
            r'<script.*?>.*?</script>',
            r'javascript:',
            r'on\w+\s*=',  # onclick, onload, etc.
            r'--',  # SQL comment
            r';.*?(DROP|DELETE|INSERT|UPDATE)',  # SQL commands
        ]
        
        for pattern in dangerous_patterns:
            value = re.sub(pattern, '', value, flags=re.IGNORECASE)
        
        return value


# Convenience function for quick validation
def validate_profile(profile: Dict[str, Any]) -> Tuple[bool, Dict[str, List[str]]]:
    """
    Quick validation function
    
    Returns:
        Tuple of (is_valid, errors_dict)
    """
    errors = DataValidator.validate_user_profile(profile)
    return len(errors) == 0, errors


if __name__ == "__main__":
    # Test the validator
    test_profile = {
        "id": "test_user",
        "location": {
            "zip_code": "90033",
            "city": "Los Angeles",
            "housing_status": "Renter",
            "monthly_rent_cost": 2200
        },
        "financials": {
            "insurance_type": "Medi-Cal",
            "employment_type": "Gig Economy",
            "monthly_income": 3000
        },
        "medical_context": {
            "cancer_type": "Lung Cancer",
            "stage": "Stage 3",
            "requires_biomarker_testing": True,
            "treatment_center_distance_miles": 15
        }
    }
    
    is_valid, errors = validate_profile(test_profile)
    
    if is_valid:
        print("✅ Profile is valid!")
    else:
        print("❌ Validation errors found:")
        for section, error_list in errors.items():
            print(f"\n{section.upper()}:")
            for error in error_list:
                print(f"  - {error}")
