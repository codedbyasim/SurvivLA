"""
Validation Test Suite
---------------------
Test all validation scenarios to ensure robust data validation
"""

import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from validators import DataValidator, validate_profile


def test_zip_code_validation():
    print("\n🧪 Testing Zip Code Validation...")
    
    # Valid cases
    assert DataValidator.validate_zip_code("90033")[0] == True
    assert DataValidator.validate_zip_code("90001")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_zip_code("1234")[0] == False  # Too short
    assert DataValidator.validate_zip_code("123456")[0] == False  # Too long
    assert DataValidator.validate_zip_code("abcde")[0] == False  # Not numeric
    assert DataValidator.validate_zip_code("")[0] == False  # Empty
    
    print("✅ Zip code validation passed!")


def test_currency_validation():
    print("\n🧪 Testing Currency Validation...")
    
    # Valid cases
    assert DataValidator.validate_currency(2200, "rent")[0] == True
    assert DataValidator.validate_currency(0, "rent")[0] == True
    assert DataValidator.validate_currency(50000, "rent")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_currency(-100, "rent")[0] == False  # Negative
    assert DataValidator.validate_currency(2000000, "rent")[0] == False  # Too high
    assert DataValidator.validate_currency("abc", "rent")[0] == False  # Not a number
    
    print("✅ Currency validation passed!")


def test_enum_validation():
    print("\n🧪 Testing Enum Validation...")
    
    valid_insurance = {'Medi-Cal', 'PPO', 'HMO', 'Uninsured'}
    
    # Valid cases
    assert DataValidator.validate_enum("Medi-Cal", valid_insurance, "insurance")[0] == True
    assert DataValidator.validate_enum("PPO", valid_insurance, "insurance")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_enum("Medicare", valid_insurance, "insurance")[0] == False
    assert DataValidator.validate_enum("", valid_insurance, "insurance")[0] == False
    
    print("✅ Enum validation passed!")


def test_cancer_type_validation():
    print("\n🧪 Testing Cancer Type Validation...")
    
    # Valid cases
    assert DataValidator.validate_cancer_type("Lung Cancer")[0] == True
    assert DataValidator.validate_cancer_type("Breast Cancer")[0] == True
    assert DataValidator.validate_cancer_type("Custom Cancer Type")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_cancer_type("")[0] == False  # Empty
    assert DataValidator.validate_cancer_type("A")[0] == False  # Too short
    assert DataValidator.validate_cancer_type("Cancer123!@#")[0] == False  # Invalid chars
    
    print("✅ Cancer type validation passed!")


def test_username_validation():
    print("\n🧪 Testing Username Validation...")
    
    # Valid cases
    assert DataValidator.validate_username("john_doe")[0] == True
    assert DataValidator.validate_username("user123")[0] == True
    assert DataValidator.validate_username("test-user")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_username("ab")[0] == False  # Too short
    assert DataValidator.validate_username("user@email")[0] == False  # Invalid char
    assert DataValidator.validate_username("user name")[0] == False  # Space
    assert DataValidator.validate_username("")[0] == False  # Empty
    
    print("✅ Username validation passed!")


def test_password_validation():
    print("\n🧪 Testing Password Validation...")
    
    # Valid cases
    assert DataValidator.validate_password("password123")[0] == True
    assert DataValidator.validate_password("MyP@ssw0rd!")[0] == True
    
    # Invalid cases
    assert DataValidator.validate_password("12345")[0] == False  # Too short
    assert DataValidator.validate_password("")[0] == False  # Empty
    
    print("✅ Password validation passed!")


def test_complete_profile_validation():
    print("\n🧪 Testing Complete Profile Validation...")
    
    # Valid profile
    valid_profile = {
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
    
    is_valid, errors = validate_profile(valid_profile)
    assert is_valid == True, f"Valid profile should pass: {errors}"
    
    # Invalid profile - bad zip code
    invalid_profile_1 = valid_profile.copy()
    invalid_profile_1["location"] = valid_profile["location"].copy()
    invalid_profile_1["location"]["zip_code"] = "1234"
    
    is_valid, errors = validate_profile(invalid_profile_1)
    assert is_valid == False, "Invalid zip should fail"
    assert "location" in errors, "Should have location errors"
    
    # Invalid profile - negative income
    invalid_profile_2 = valid_profile.copy()
    invalid_profile_2["financials"] = valid_profile["financials"].copy()
    invalid_profile_2["financials"]["monthly_income"] = -1000
    
    is_valid, errors = validate_profile(invalid_profile_2)
    assert is_valid == False, "Negative income should fail"
    assert "financials" in errors, "Should have financial errors"
    
    # Invalid profile - bad insurance type
    invalid_profile_3 = valid_profile.copy()
    invalid_profile_3["financials"] = valid_profile["financials"].copy()
    invalid_profile_3["financials"]["insurance_type"] = "InvalidType"
    
    is_valid, errors = validate_profile(invalid_profile_3)
    assert is_valid == False, "Invalid insurance type should fail"
    
    print("✅ Complete profile validation passed!")


def test_sanitization():
    print("\n🧪 Testing String Sanitization...")
    
    # Test script tag removal
    dirty_input = "<script>alert('xss')</script>Hello"
    clean = DataValidator.sanitize_string(dirty_input)
    assert "<script>" not in clean, "Script tags should be removed"
    
    # Test SQL injection prevention
    dirty_input = "'; DROP TABLE users; --"
    clean = DataValidator.sanitize_string(dirty_input)
    assert "DROP" not in clean, "SQL commands should be removed"
    
    # Test length truncation
    long_input = "A" * 500
    clean = DataValidator.sanitize_string(long_input, max_length=100)
    assert len(clean) <= 100, "Should truncate to max length"
    
    print("✅ String sanitization passed!")


def run_all_tests():
    print("=" * 60)
    print("🚀 Running SurvivLA Data Validation Test Suite")
    print("=" * 60)
    
    try:
        test_zip_code_validation()
        test_currency_validation()
        test_enum_validation()
        test_cancer_type_validation()
        test_username_validation()
        test_password_validation()
        test_complete_profile_validation()
        test_sanitization()
        
        print("\n" + "=" * 60)
        print("✅ ALL TESTS PASSED! Data validation is robust!")
        print("=" * 60)
        return True
        
    except AssertionError as e:
        print("\n" + "=" * 60)
        print(f"❌ TEST FAILED: {e}")
        print("=" * 60)
        return False
    except Exception as e:
        print("\n" + "=" * 60)
        print(f"❌ UNEXPECTED ERROR: {e}")
        print("=" * 60)
        import traceback
        traceback.print_exc()
        return False


if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)
