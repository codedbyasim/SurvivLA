"""
Test Dynamic Summary Generation
--------------------------------
Test that summaries are unique for different user profiles
"""

import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from utils.ai_engine import generate_dynamic_summary


def test_different_profiles():
    print("\n🧪 Testing Dynamic Summary Generation...")
    print("=" * 80)
    
    # Profile 1: High financial stress
    profile1 = {
        "id": "user1",
        "location": {"zip_code": "90033", "monthly_rent_cost": 2800, "housing_status": "Renter"},
        "financials": {"insurance_type": "Medi-Cal", "employment_type": "Gig Economy", "monthly_income": 3000},
        "medical_context": {"cancer_type": "Lung Cancer", "stage": "Stage 3", "requires_biomarker_testing": True}
    }
    
    # Profile 2: Extreme stress (unhoused)
    profile2 = {
        "id": "user2",
        "location": {"zip_code": "90001", "monthly_rent_cost": 0, "housing_status": "Unhoused"},
        "financials": {"insurance_type": "Uninsured", "employment_type": "Unemployed", "monthly_income": 800},
        "medical_context": {"cancer_type": "Breast Cancer", "stage": "Stage 4", "requires_biomarker_testing": True}
    }
    
    # Profile 3: Stable but medical barriers
    profile3 = {
        "id": "user3",
        "location": {"zip_code": "90210", "monthly_rent_cost": 1500, "housing_status": "Owner"},
        "financials": {"insurance_type": "Medi-Cal", "employment_type": "Full-Time", "monthly_income": 5000},
        "medical_context": {"cancer_type": "Prostate Cancer", "stage": "Stage 2", "requires_biomarker_testing": False}
    }
    
    # Profile 4: Financially stable, PPO
    profile4 = {
        "id": "user4",
        "location": {"zip_code": "90024", "monthly_rent_cost": 2000, "housing_status": "Renter"},
        "financials": {"insurance_type": "PPO", "employment_type": "Full-Time", "monthly_income": 8000},
        "medical_context": {"cancer_type": "Melanoma", "stage": "Stage 1", "requires_biomarker_testing": True}
    }
    
    profiles = [
        ("High Financial Stress (Medi-Cal, Gig Economy)", profile1),
        ("Extreme Crisis (Unhoused, Uninsured)", profile2),
        ("Stable Housing, Medical Barriers (Medi-Cal)", profile3),
        ("Financially Stable (PPO, Full-Time)", profile4)
    ]
    
    summaries = []
    
    for name, profile in profiles:
        print(f"\n{'='*80}")
        print(f"📋 Profile: {name}")
        print(f"{'='*80}")
        print(f"Cancer: {profile['medical_context']['cancer_type']} ({profile['medical_context']['stage']})")
        print(f"Insurance: {profile['financials']['insurance_type']}")
        print(f"Income: ${profile['financials']['monthly_income']:,.0f}/month")
        print(f"Rent: ${profile['location']['monthly_rent_cost']:,.0f}/month")
        print(f"Housing: {profile['location']['housing_status']}")
        print(f"\n💬 AI Summary:")
        print("-" * 80)
        
        summary = generate_dynamic_summary(profile)
        summaries.append(summary)
        print(summary)
        print()
    
    # Check that all summaries are different
    print("\n" + "=" * 80)
    print("🔍 Uniqueness Check:")
    print("=" * 80)
    
    unique_summaries = set(summaries)
    if len(unique_summaries) == len(summaries):
        print(f"✅ All {len(summaries)} summaries are UNIQUE!")
    else:
        print(f"⚠️  Only {len(unique_summaries)} unique summaries out of {len(summaries)}")
    
    # Check that summaries contain specific user data
    print("\n" + "=" * 80)
    print("🔍 Specificity Check:")
    print("=" * 80)
    
    checks = [
        ("Lung Cancer" in summaries[0], "Profile 1 mentions Lung Cancer"),
        ("Breast Cancer" in summaries[1], "Profile 2 mentions Breast Cancer"),
        ("unhoused" in summaries[1].lower() or "housing" in summaries[1].lower(), "Profile 2 mentions housing crisis"),
        ("Prostate Cancer" in summaries[2], "Profile 3 mentions Prostate Cancer"),
        ("Melanoma" in summaries[3], "Profile 4 mentions Melanoma"),
    ]
    
    all_passed = True
    for check, description in checks:
        if check:
            print(f"✅ {description}")
        else:
            print(f"❌ {description}")
            all_passed = False
    
    print("\n" + "=" * 80)
    if all_passed and len(unique_summaries) == len(summaries):
        print("🎉 SUCCESS! Summaries are DYNAMIC and USER-SPECIFIC!")
    else:
        print("⚠️  Some checks failed - review summaries above")
    print("=" * 80)


if __name__ == "__main__":
    test_different_profiles()
