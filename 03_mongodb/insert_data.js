// ============================================================================
// MediTrack MongoDB Sample Data (M1: insertMany)
// Author: Ahmed Ashraf, 202300625 (Member B - NoSQL Engineer)
// Run: mongosh meditrack insert_data.js
// ============================================================================

// M1 | Author: Ahmed Ashraf (202300625)
db.medical_records.drop();

const sampleRecords = [
{
  "patient_id": 1,
  "appointment_id": 1,
  "doctor_id": 9,
  "visit_date": ISODate("2026-07-17T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 119,
    "bp_diastolic": 66,
    "heart_rate": 79,
    "temperature": 37.3,
    "weight_kg": 25
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for mole examination. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Macule",
    "body_site": "Forearm",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 2,
  "appointment_id": 2,
  "doctor_id": 4,
  "visit_date": ISODate("2026-07-18T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 113,
    "bp_diastolic": 79,
    "heart_rate": 68,
    "temperature": 37.0,
    "weight_kg": 38
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.4,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 123,
    "weight_percentile": 50,
    "height_percentile": 45
  }
},
{
  "patient_id": 3,
  "appointment_id": 3,
  "doctor_id": 9,
  "visit_date": ISODate("2026-07-19T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 107,
    "bp_diastolic": 84,
    "heart_rate": 64,
    "temperature": 37.6,
    "weight_kg": 42
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Face",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 4,
  "appointment_id": 4,
  "doctor_id": 5,
  "visit_date": ISODate("2026-07-20T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 78,
    "heart_rate": 67,
    "temperature": 37.2,
    "weight_kg": 21
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.0,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for pediatric allergy review. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 134,
    "weight_percentile": 58,
    "height_percentile": 65
  }
},
{
  "patient_id": 5,
  "appointment_id": 5,
  "doctor_id": 5,
  "visit_date": ISODate("2026-07-22T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 118,
    "bp_diastolic": 78,
    "heart_rate": 96,
    "temperature": 37.0,
    "weight_kg": 35
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.0,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine immunization follow-up. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 139,
    "weight_percentile": 80,
    "height_percentile": 60
  }
},
{
  "patient_id": 6,
  "appointment_id": 6,
  "doctor_id": 4,
  "visit_date": ISODate("2026-07-23T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 126,
    "bp_diastolic": 72,
    "heart_rate": 79,
    "temperature": 37.6,
    "weight_kg": 26
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.9,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 132,
    "weight_percentile": 40,
    "height_percentile": 47
  }
},
{
  "patient_id": 7,
  "appointment_id": 7,
  "doctor_id": 4,
  "visit_date": ISODate("2026-07-24T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 126,
    "bp_diastolic": 66,
    "heart_rate": 82,
    "temperature": 36.7,
    "weight_kg": 28
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.7,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 100,
    "weight_percentile": 34,
    "height_percentile": 44
  }
},
{
  "patient_id": 8,
  "appointment_id": 8,
  "doctor_id": 5,
  "visit_date": ISODate("2026-07-26T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 122,
    "bp_diastolic": 68,
    "heart_rate": 77,
    "temperature": 36.5,
    "weight_kg": 31
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.7,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 118,
    "weight_percentile": 28,
    "height_percentile": 43
  }
},
{
  "patient_id": 9,
  "appointment_id": 9,
  "doctor_id": 9,
  "visit_date": ISODate("2026-07-27T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 76,
    "heart_rate": 101,
    "temperature": 37.7,
    "weight_kg": 18
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Forearm",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 10,
  "appointment_id": 10,
  "doctor_id": 9,
  "visit_date": ISODate("2026-07-28T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 117,
    "bp_diastolic": 76,
    "heart_rate": 90,
    "temperature": 37.2,
    "weight_kg": 41
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Face",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 11,
  "appointment_id": 11,
  "doctor_id": 1,
  "visit_date": ISODate("2026-07-29T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 145,
    "bp_diastolic": 87,
    "heart_rate": 88,
    "temperature": 36.9,
    "weight_kg": 83
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 176,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 88,
    "qtc_ms": 400,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 12,
  "appointment_id": 12,
  "doctor_id": 1,
  "visit_date": ISODate("2026-07-31T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 144,
    "bp_diastolic": 76,
    "heart_rate": 98,
    "temperature": 36.4,
    "weight_kg": 83
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 167,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 98,
    "qtc_ms": 426,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 13,
  "appointment_id": 13,
  "doctor_id": 1,
  "visit_date": ISODate("2026-08-01T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 147,
    "bp_diastolic": 72,
    "heart_rate": 91,
    "temperature": 36.6,
    "weight_kg": 87
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.0,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 141,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 91,
    "qtc_ms": 393,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 14,
  "appointment_id": 14,
  "doctor_id": 6,
  "visit_date": ISODate("2026-08-02T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 76,
    "heart_rate": 84,
    "temperature": 36.7,
    "weight_kg": 78
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 151,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 15,
  "appointment_id": 15,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-04T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 153,
    "bp_diastolic": 84,
    "heart_rate": 90,
    "temperature": 36.8,
    "weight_kg": 63
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 160,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 90,
    "qtc_ms": 391,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 16,
  "appointment_id": 16,
  "doctor_id": 7,
  "visit_date": ISODate("2026-08-05T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 162,
    "bp_diastolic": 89,
    "heart_rate": 67,
    "temperature": 37.8,
    "weight_kg": 80
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.2,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 144,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 17,
  "appointment_id": 17,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-06T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 156,
    "bp_diastolic": 74,
    "heart_rate": 66,
    "temperature": 37.5,
    "weight_kg": 73
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "Total Cholesterol",
      "value": 228,
      "unit": "mg/dL",
      "ref_range": "<200",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 66,
    "qtc_ms": 402,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 18,
  "appointment_id": 18,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-08T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 116,
    "bp_diastolic": 83,
    "heart_rate": 73,
    "temperature": 36.7,
    "weight_kg": 88
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "Total Cholesterol",
      "value": 228,
      "unit": "mg/dL",
      "ref_range": "<200",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 73,
    "qtc_ms": 432,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 19,
  "appointment_id": 19,
  "doctor_id": 7,
  "visit_date": ISODate("2026-08-09T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 122,
    "bp_diastolic": 82,
    "heart_rate": 77,
    "temperature": 37.1,
    "weight_kg": 74
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 1.96,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 20,
  "appointment_id": 20,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-10T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 153,
    "bp_diastolic": 95,
    "heart_rate": 71,
    "temperature": 37.5,
    "weight_kg": 68
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 71,
    "qtc_ms": 396,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 21,
  "appointment_id": 21,
  "doctor_id": 7,
  "visit_date": ISODate("2026-08-11T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 152,
    "bp_diastolic": 72,
    "heart_rate": 83,
    "temperature": 37.2,
    "weight_kg": 82
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 5.9,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 22,
  "appointment_id": 22,
  "doctor_id": 7,
  "visit_date": ISODate("2026-08-13T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 127,
    "bp_diastolic": 66,
    "heart_rate": 101,
    "temperature": 37.4,
    "weight_kg": 98
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "TSH",
      "value": 1.62,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for metabolic checkup. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 23,
  "appointment_id": 23,
  "doctor_id": 8,
  "visit_date": ISODate("2026-08-14T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 117,
    "bp_diastolic": 83,
    "heart_rate": 71,
    "temperature": 37.5,
    "weight_kg": 94
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Trunk",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 24,
  "appointment_id": 24,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-15T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 119,
    "bp_diastolic": 80,
    "heart_rate": 85,
    "temperature": 36.4,
    "weight_kg": 84
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 85,
    "qtc_ms": 396,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 25,
  "appointment_id": 25,
  "doctor_id": 7,
  "visit_date": ISODate("2026-08-17T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 142,
    "bp_diastolic": 83,
    "heart_rate": 93,
    "temperature": 37.4,
    "weight_kg": 85
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "TSH",
      "value": 4.84,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 26,
  "appointment_id": 26,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-18T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 156,
    "bp_diastolic": 80,
    "heart_rate": 98,
    "temperature": 37.5,
    "weight_kg": 87
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 98,
    "qtc_ms": 442,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 27,
  "appointment_id": 27,
  "doctor_id": 4,
  "visit_date": ISODate("2026-08-19T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 115,
    "bp_diastolic": 74,
    "heart_rate": 79,
    "temperature": 37.6,
    "weight_kg": 63
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.6,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 107,
    "weight_percentile": 73,
    "height_percentile": 59
  }
},
{
  "patient_id": 28,
  "appointment_id": 28,
  "doctor_id": 9,
  "visit_date": ISODate("2026-08-20T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 122,
    "bp_diastolic": 74,
    "heart_rate": 65,
    "temperature": 37.1,
    "weight_kg": 78
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for mole examination. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Face",
    "severity": "Moderate",
    "biopsy_ordered": true
  }
},
{
  "patient_id": 29,
  "appointment_id": 29,
  "doctor_id": 3,
  "visit_date": ISODate("2026-08-22T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 74,
    "heart_rate": 81,
    "temperature": 37.6,
    "weight_kg": 75
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 175,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 81,
    "qtc_ms": 390,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 30,
  "appointment_id": 30,
  "doctor_id": 3,
  "visit_date": ISODate("2026-08-23T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 148,
    "bp_diastolic": 78,
    "heart_rate": 69,
    "temperature": 36.7,
    "weight_kg": 84
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 69,
    "qtc_ms": 425,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 31,
  "appointment_id": 31,
  "doctor_id": 8,
  "visit_date": ISODate("2026-08-24T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 113,
    "bp_diastolic": 79,
    "heart_rate": 95,
    "temperature": 37.0,
    "weight_kg": 59
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Face",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 32,
  "appointment_id": 32,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-26T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 159,
    "bp_diastolic": 79,
    "heart_rate": 83,
    "temperature": 37.3,
    "weight_kg": 81
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 83,
    "qtc_ms": 425,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 33,
  "appointment_id": 33,
  "doctor_id": 9,
  "visit_date": ISODate("2026-08-27T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 75,
    "heart_rate": 91,
    "temperature": 37.8,
    "weight_kg": 93
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Trunk",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 34,
  "appointment_id": 34,
  "doctor_id": 1,
  "visit_date": ISODate("2026-08-28T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 134,
    "bp_diastolic": 72,
    "heart_rate": 78,
    "temperature": 36.6,
    "weight_kg": 70
  },
  "diagnoses": [
    {
      "code": "I25.10",
      "description": "Atherosclerotic heart disease"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 78,
    "qtc_ms": 397,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 35,
  "appointment_id": 35,
  "doctor_id": 2,
  "visit_date": ISODate("2026-08-30T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 162,
    "bp_diastolic": 89,
    "heart_rate": 75,
    "temperature": 36.7,
    "weight_kg": 88
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 75,
    "qtc_ms": 436,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 36,
  "appointment_id": 36,
  "doctor_id": 3,
  "visit_date": ISODate("2026-08-31T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 152,
    "bp_diastolic": 96,
    "heart_rate": 97,
    "temperature": 37.2,
    "weight_kg": 64
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 97,
    "qtc_ms": 408,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 37,
  "appointment_id": 37,
  "doctor_id": 8,
  "visit_date": ISODate("2026-09-01T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 112,
    "bp_diastolic": 75,
    "heart_rate": 75,
    "temperature": 36.8,
    "weight_kg": 92
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for mole examination. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Forearm",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 38,
  "appointment_id": 38,
  "doctor_id": 4,
  "visit_date": ISODate("2026-09-02T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 116,
    "bp_diastolic": 68,
    "heart_rate": 95,
    "temperature": 36.5,
    "weight_kg": 58
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.3,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine immunization follow-up. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 122,
    "weight_percentile": 53,
    "height_percentile": 51
  }
},
{
  "patient_id": 39,
  "appointment_id": 39,
  "doctor_id": 1,
  "visit_date": ISODate("2026-09-04T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 126,
    "bp_diastolic": 65,
    "heart_rate": 80,
    "temperature": 37.7,
    "weight_kg": 88
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 80,
    "qtc_ms": 442,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 40,
  "appointment_id": 40,
  "doctor_id": 7,
  "visit_date": ISODate("2026-09-05T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 119,
    "bp_diastolic": 76,
    "heart_rate": 95,
    "temperature": 36.5,
    "weight_kg": 98
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.9,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 1.37,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 41,
  "appointment_id": 41,
  "doctor_id": 7,
  "visit_date": ISODate("2026-09-06T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 82,
    "heart_rate": 83,
    "temperature": 36.5,
    "weight_kg": 73
  },
  "diagnoses": [
    {
      "code": "E03.9",
      "description": "Hypothyroidism, unspecified"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "TSH",
      "value": 3.95,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 42,
  "appointment_id": 42,
  "doctor_id": 8,
  "visit_date": ISODate("2026-09-08T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 83,
    "heart_rate": 102,
    "temperature": 37.5,
    "weight_kg": 72
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Trunk",
    "severity": "Moderate",
    "biopsy_ordered": true
  }
},
{
  "patient_id": 43,
  "appointment_id": 43,
  "doctor_id": 7,
  "visit_date": ISODate("2026-09-09T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 152,
    "bp_diastolic": 85,
    "heart_rate": 83,
    "temperature": 37.2,
    "weight_kg": 61
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.9,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 6.0,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for metabolic checkup. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 44,
  "appointment_id": 44,
  "doctor_id": 3,
  "visit_date": ISODate("2026-09-10T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 121,
    "bp_diastolic": 70,
    "heart_rate": 77,
    "temperature": 36.8,
    "weight_kg": 63
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 77,
    "qtc_ms": 405,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 45,
  "appointment_id": 45,
  "doctor_id": 5,
  "visit_date": ISODate("2026-09-11T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 109,
    "bp_diastolic": 81,
    "heart_rate": 68,
    "temperature": 36.6,
    "weight_kg": 84
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.0,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 110,
    "weight_percentile": 27,
    "height_percentile": 44
  }
},
{
  "patient_id": 46,
  "appointment_id": 46,
  "doctor_id": 1,
  "visit_date": ISODate("2026-09-13T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 133,
    "bp_diastolic": 73,
    "heart_rate": 93,
    "temperature": 36.5,
    "weight_kg": 72
  },
  "diagnoses": [
    {
      "code": "I25.10",
      "description": "Atherosclerotic heart disease"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 93,
    "qtc_ms": 440,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 47,
  "appointment_id": 47,
  "doctor_id": 6,
  "visit_date": ISODate("2026-09-14T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 165,
    "bp_diastolic": 92,
    "heart_rate": 101,
    "temperature": 37.3,
    "weight_kg": 70
  },
  "diagnoses": [
    {
      "code": "E03.9",
      "description": "Hypothyroidism, unspecified"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 1.69,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 48,
  "appointment_id": 48,
  "doctor_id": 1,
  "visit_date": ISODate("2026-09-15T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 129,
    "bp_diastolic": 84,
    "heart_rate": 73,
    "temperature": 37.7,
    "weight_kg": 67
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 73,
    "qtc_ms": 393,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 1,
  "appointment_id": 49,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-17T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 108,
    "bp_diastolic": 73,
    "heart_rate": 102,
    "temperature": 37.4,
    "weight_kg": 36
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Forearm",
    "severity": "Moderate",
    "biopsy_ordered": true
  }
},
{
  "patient_id": 2,
  "appointment_id": 50,
  "doctor_id": 4,
  "visit_date": ISODate("2026-09-18T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 117,
    "bp_diastolic": 76,
    "heart_rate": 81,
    "temperature": 37.1,
    "weight_kg": 33
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.0,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 148,
    "weight_percentile": 52,
    "height_percentile": 77
  }
},
{
  "patient_id": 3,
  "appointment_id": 51,
  "doctor_id": 4,
  "visit_date": ISODate("2026-09-19T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 118,
    "bp_diastolic": 83,
    "heart_rate": 80,
    "temperature": 36.4,
    "weight_kg": 25
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 13.4,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 140,
    "weight_percentile": 68,
    "height_percentile": 82
  }
},
{
  "patient_id": 4,
  "appointment_id": 52,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-21T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 115,
    "bp_diastolic": 82,
    "heart_rate": 66,
    "temperature": 37.5,
    "weight_kg": 23
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Trunk",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 5,
  "appointment_id": 53,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-22T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 109,
    "bp_diastolic": 82,
    "heart_rate": 91,
    "temperature": 37.3,
    "weight_kg": 33
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Scalp",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 6,
  "appointment_id": 54,
  "doctor_id": 5,
  "visit_date": ISODate("2026-09-23T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 119,
    "bp_diastolic": 74,
    "heart_rate": 70,
    "temperature": 37.6,
    "weight_kg": 28
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.9,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 110,
    "weight_percentile": 67,
    "height_percentile": 55
  }
},
{
  "patient_id": 7,
  "appointment_id": 55,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-24T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 100,
    "bp_diastolic": 78,
    "heart_rate": 69,
    "temperature": 36.8,
    "weight_kg": 28
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Forearm",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 8,
  "appointment_id": 56,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-26T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 65,
    "heart_rate": 76,
    "temperature": 37.1,
    "weight_kg": 37
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Trunk",
    "severity": "Mild",
    "biopsy_ordered": true
  }
},
{
  "patient_id": 9,
  "appointment_id": 57,
  "doctor_id": 9,
  "visit_date": ISODate("2026-09-27T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 111,
    "bp_diastolic": 72,
    "heart_rate": 99,
    "temperature": 36.6,
    "weight_kg": 27
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Trunk",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 10,
  "appointment_id": 58,
  "doctor_id": 5,
  "visit_date": ISODate("2026-09-28T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 99,
    "bp_diastolic": 84,
    "heart_rate": 102,
    "temperature": 37.5,
    "weight_kg": 40
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.2,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for pediatric allergy review. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 127,
    "weight_percentile": 51,
    "height_percentile": 35
  }
},
{
  "patient_id": 11,
  "appointment_id": 59,
  "doctor_id": 6,
  "visit_date": ISODate("2026-09-30T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 159,
    "bp_diastolic": 67,
    "heart_rate": 71,
    "temperature": 37.3,
    "weight_kg": 67
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 161,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 12,
  "appointment_id": 60,
  "doctor_id": 6,
  "visit_date": ISODate("2026-10-01T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 160,
    "bp_diastolic": 81,
    "heart_rate": 96,
    "temperature": 37.4,
    "weight_kg": 84
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 183,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 13,
  "appointment_id": 61,
  "doctor_id": 6,
  "visit_date": ISODate("2026-10-02T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 152,
    "bp_diastolic": 87,
    "heart_rate": 93,
    "temperature": 37.2,
    "weight_kg": 82
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.0,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 142,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for metabolic checkup. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 14,
  "appointment_id": 62,
  "doctor_id": 2,
  "visit_date": ISODate("2026-10-03T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 153,
    "bp_diastolic": 88,
    "heart_rate": 72,
    "temperature": 37.6,
    "weight_kg": 75
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 179,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 72,
    "qtc_ms": 440,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 15,
  "appointment_id": 63,
  "doctor_id": 7,
  "visit_date": ISODate("2026-10-05T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 161,
    "bp_diastolic": 82,
    "heart_rate": 81,
    "temperature": 37.5,
    "weight_kg": 76
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 176,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 16,
  "appointment_id": 64,
  "doctor_id": 1,
  "visit_date": ISODate("2026-10-06T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 134,
    "bp_diastolic": 82,
    "heart_rate": 101,
    "temperature": 37.8,
    "weight_kg": 89
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.2,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 185,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 101,
    "qtc_ms": 399,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 17,
  "appointment_id": 65,
  "doctor_id": 7,
  "visit_date": ISODate("2026-10-07T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 143,
    "bp_diastolic": 89,
    "heart_rate": 94,
    "temperature": 36.9,
    "weight_kg": 93
  },
  "diagnoses": [
    {
      "code": "E03.9",
      "description": "Hypothyroidism, unspecified"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "Total Cholesterol",
      "value": 228,
      "unit": "mg/dL",
      "ref_range": "<200",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 18,
  "appointment_id": 66,
  "doctor_id": 1,
  "visit_date": ISODate("2026-10-09T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 163,
    "bp_diastolic": 89,
    "heart_rate": 88,
    "temperature": 37.0,
    "weight_kg": 78
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "Total Cholesterol",
      "value": 228,
      "unit": "mg/dL",
      "ref_range": "<200",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 88,
    "qtc_ms": 445,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 19,
  "appointment_id": 67,
  "doctor_id": 9,
  "visit_date": ISODate("2026-10-10T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 110,
    "bp_diastolic": 71,
    "heart_rate": 100,
    "temperature": 36.9,
    "weight_kg": 84
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Trunk",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 20,
  "appointment_id": 68,
  "doctor_id": 3,
  "visit_date": ISODate("2026-10-11T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 139,
    "bp_diastolic": 93,
    "heart_rate": 73,
    "temperature": 37.1,
    "weight_kg": 60
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 73,
    "qtc_ms": 422,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 21,
  "appointment_id": 69,
  "doctor_id": 2,
  "visit_date": ISODate("2026-10-13T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 152,
    "bp_diastolic": 82,
    "heart_rate": 70,
    "temperature": 37.6,
    "weight_kg": 86
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 70,
    "qtc_ms": 423,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 22,
  "appointment_id": 70,
  "doctor_id": 6,
  "visit_date": ISODate("2026-10-14T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 144,
    "bp_diastolic": 72,
    "heart_rate": 73,
    "temperature": 37.0,
    "weight_kg": 67
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "TSH",
      "value": 3.49,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 23,
  "appointment_id": 71,
  "doctor_id": 3,
  "visit_date": ISODate("2026-10-15T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 74,
    "heart_rate": 89,
    "temperature": 37.3,
    "weight_kg": 79
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 175,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 89,
    "qtc_ms": 444,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 24,
  "appointment_id": 72,
  "doctor_id": 9,
  "visit_date": ISODate("2026-10-16T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 132,
    "bp_diastolic": 76,
    "heart_rate": 84,
    "temperature": 37.3,
    "weight_kg": 89
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Forearm",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 25,
  "appointment_id": 73,
  "doctor_id": 9,
  "visit_date": ISODate("2026-10-18T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 116,
    "bp_diastolic": 71,
    "heart_rate": 69,
    "temperature": 37.0,
    "weight_kg": 64
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Face",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 26,
  "appointment_id": 74,
  "doctor_id": 9,
  "visit_date": ISODate("2026-10-19T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 99,
    "bp_diastolic": 65,
    "heart_rate": 84,
    "temperature": 37.5,
    "weight_kg": 76
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Trunk",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 27,
  "appointment_id": 75,
  "doctor_id": 2,
  "visit_date": ISODate("2026-10-20T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 130,
    "bp_diastolic": 80,
    "heart_rate": 90,
    "temperature": 37.2,
    "weight_kg": 69
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 90,
    "qtc_ms": 401,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 28,
  "appointment_id": 76,
  "doctor_id": 5,
  "visit_date": ISODate("2026-10-22T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 103,
    "bp_diastolic": 83,
    "heart_rate": 88,
    "temperature": 37.3,
    "weight_kg": 73
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.1,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 106,
    "weight_percentile": 54,
    "height_percentile": 70
  }
},
{
  "patient_id": 29,
  "appointment_id": 77,
  "doctor_id": 2,
  "visit_date": ISODate("2026-10-23T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 131,
    "bp_diastolic": 78,
    "heart_rate": 80,
    "temperature": 37.3,
    "weight_kg": 87
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 80,
    "qtc_ms": 433,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 30,
  "appointment_id": 78,
  "doctor_id": 5,
  "visit_date": ISODate("2026-10-24T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 132,
    "bp_diastolic": 69,
    "heart_rate": 68,
    "temperature": 37.0,
    "weight_kg": 80
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 13.5,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for pediatric allergy review. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 132,
    "weight_percentile": 52,
    "height_percentile": 74
  }
},
{
  "patient_id": 31,
  "appointment_id": 79,
  "doctor_id": 4,
  "visit_date": ISODate("2026-10-25T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 114,
    "bp_diastolic": 78,
    "heart_rate": 83,
    "temperature": 36.7,
    "weight_kg": 82
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 13.1,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for pediatric allergy review. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 107,
    "weight_percentile": 49,
    "height_percentile": 66
  }
},
{
  "patient_id": 32,
  "appointment_id": 80,
  "doctor_id": 4,
  "visit_date": ISODate("2026-10-27T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 120,
    "bp_diastolic": 82,
    "heart_rate": 82,
    "temperature": 37.8,
    "weight_kg": 76
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 10.9,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for pediatric allergy review. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 109,
    "weight_percentile": 25,
    "height_percentile": 66
  }
},
{
  "patient_id": 33,
  "appointment_id": 81,
  "doctor_id": 9,
  "visit_date": ISODate("2026-10-28T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 101,
    "bp_diastolic": 83,
    "heart_rate": 95,
    "temperature": 37.6,
    "weight_kg": 76
  },
  "diagnoses": [
    {
      "code": "L20.9",
      "description": "Atopic dermatitis (eczema)"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for mole examination. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Scalp",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 34,
  "appointment_id": 82,
  "doctor_id": 5,
  "visit_date": ISODate("2026-10-29T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 110,
    "bp_diastolic": 83,
    "heart_rate": 80,
    "temperature": 37.3,
    "weight_kg": 66
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.5,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 111,
    "weight_percentile": 75,
    "height_percentile": 58
  }
},
{
  "patient_id": 35,
  "appointment_id": 83,
  "doctor_id": 2,
  "visit_date": ISODate("2026-10-31T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 117,
    "bp_diastolic": 82,
    "heart_rate": 87,
    "temperature": 37.4,
    "weight_kg": 63
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 87,
    "qtc_ms": 410,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 36,
  "appointment_id": 84,
  "doctor_id": 5,
  "visit_date": ISODate("2026-11-01T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 69,
    "heart_rate": 76,
    "temperature": 36.6,
    "weight_kg": 92
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 13.2,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for fever and cough. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 125,
    "weight_percentile": 57,
    "height_percentile": 47
  }
},
{
  "patient_id": 37,
  "appointment_id": 85,
  "doctor_id": 1,
  "visit_date": ISODate("2026-11-02T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 125,
    "bp_diastolic": 72,
    "heart_rate": 94,
    "temperature": 37.8,
    "weight_kg": 76
  },
  "diagnoses": [
    {
      "code": "I25.10",
      "description": "Atherosclerotic heart disease"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 175,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 94,
    "qtc_ms": 445,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 38,
  "appointment_id": 86,
  "doctor_id": 3,
  "visit_date": ISODate("2026-11-04T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 136,
    "bp_diastolic": 97,
    "heart_rate": 71,
    "temperature": 37.1,
    "weight_kg": 62
  },
  "diagnoses": [
    {
      "code": "I48.91",
      "description": "Unspecified atrial fibrillation"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 71,
    "qtc_ms": 438,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 39,
  "appointment_id": 87,
  "doctor_id": 3,
  "visit_date": ISODate("2026-11-05T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 129,
    "bp_diastolic": 76,
    "heart_rate": 99,
    "temperature": 36.9,
    "weight_kg": 83
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 99,
    "qtc_ms": 406,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 40,
  "appointment_id": 88,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-06T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 132,
    "bp_diastolic": 67,
    "heart_rate": 93,
    "temperature": 36.9,
    "weight_kg": 74
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for mole examination. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Scalp",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 41,
  "appointment_id": 89,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-07T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 112,
    "bp_diastolic": 79,
    "heart_rate": 65,
    "temperature": 37.3,
    "weight_kg": 93
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Face",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 42,
  "appointment_id": 90,
  "doctor_id": 2,
  "visit_date": ISODate("2026-11-09T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 155,
    "bp_diastolic": 98,
    "heart_rate": 93,
    "temperature": 37.7,
    "weight_kg": 77
  },
  "diagnoses": [
    {
      "code": "I10",
      "description": "Essential (primary) hypertension"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 175,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 93,
    "qtc_ms": 416,
    "interpretation": "Left ventricular hypertrophy pattern"
  }
},
{
  "patient_id": 43,
  "appointment_id": 91,
  "doctor_id": 3,
  "visit_date": ISODate("2026-11-10T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 122,
    "bp_diastolic": 68,
    "heart_rate": 66,
    "temperature": 37.7,
    "weight_kg": 77
  },
  "diagnoses": [
    {
      "code": "I25.10",
      "description": "Atherosclerotic heart disease"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 148,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 66,
    "qtc_ms": 397,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 44,
  "appointment_id": 92,
  "doctor_id": 6,
  "visit_date": ISODate("2026-11-11T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 121,
    "bp_diastolic": 71,
    "heart_rate": 98,
    "temperature": 36.6,
    "weight_kg": 87
  },
  "diagnoses": [
    {
      "code": "E03.9",
      "description": "Hypothyroidism, unspecified"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 4.52,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 45,
  "appointment_id": 93,
  "doctor_id": 7,
  "visit_date": ISODate("2026-11-13T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 162,
    "bp_diastolic": 94,
    "heart_rate": 98,
    "temperature": 37.0,
    "weight_kg": 67
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 4.44,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 46,
  "appointment_id": 94,
  "doctor_id": 1,
  "visit_date": ISODate("2026-11-14T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 146,
    "bp_diastolic": 91,
    "heart_rate": 90,
    "temperature": 37.7,
    "weight_kg": 75
  },
  "diagnoses": [
    {
      "code": "I25.10",
      "description": "Atherosclerotic heart disease"
    }
  ],
  "lab_results": [
    {
      "test": "LDL Cholesterol",
      "value": 112,
      "unit": "mg/dL",
      "ref_range": "<100",
      "flag": "H"
    },
    {
      "test": "Troponin I",
      "value": 0.02,
      "unit": "ng/mL",
      "ref_range": "<0.04",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for palpitations. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 90,
    "qtc_ms": 434,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 47,
  "appointment_id": 95,
  "doctor_id": 6,
  "visit_date": ISODate("2026-11-15T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 138,
    "bp_diastolic": 78,
    "heart_rate": 92,
    "temperature": 37.0,
    "weight_kg": 73
  },
  "diagnoses": [
    {
      "code": "E03.9",
      "description": "Hypothyroidism, unspecified"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.8,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "TSH",
      "value": 1.61,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 48,
  "appointment_id": 96,
  "doctor_id": 6,
  "visit_date": ISODate("2026-11-16T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 158,
    "bp_diastolic": 83,
    "heart_rate": 98,
    "temperature": 37.7,
    "weight_kg": 80
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 5.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "N"
    },
    {
      "test": "TSH",
      "value": 3.13,
      "unit": "mIU/L",
      "ref_range": "0.4-4.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 1,
  "appointment_id": 97,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-18T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 110,
    "bp_diastolic": 67,
    "heart_rate": 93,
    "temperature": 36.5,
    "weight_kg": 24
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Macule",
    "body_site": "Scalp",
    "severity": "Mild",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 2,
  "appointment_id": 98,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-19T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 106,
    "bp_diastolic": 82,
    "heart_rate": 77,
    "temperature": 36.5,
    "weight_kg": 42
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 18,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for skin rash evaluation. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Plaque",
    "body_site": "Face",
    "severity": "Mild",
    "biopsy_ordered": true
  }
},
{
  "patient_id": 3,
  "appointment_id": 99,
  "doctor_id": 5,
  "visit_date": ISODate("2026-11-20T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 119,
    "bp_diastolic": 68,
    "heart_rate": 102,
    "temperature": 36.4,
    "weight_kg": 22
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 13.5,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for routine immunization follow-up. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 143,
    "weight_percentile": 36,
    "height_percentile": 37
  }
},
{
  "patient_id": 4,
  "appointment_id": 100,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-22T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 99,
    "bp_diastolic": 68,
    "heart_rate": 64,
    "temperature": 36.9,
    "weight_kg": 25
  },
  "diagnoses": [
    {
      "code": "L70.0",
      "description": "Acne vulgaris"
    },
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for eczema follow-up. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Macule",
    "body_site": "Face",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 5,
  "appointment_id": 101,
  "doctor_id": 4,
  "visit_date": ISODate("2026-11-23T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 101,
    "bp_diastolic": 68,
    "heart_rate": 90,
    "temperature": 37.1,
    "weight_kg": 41
  },
  "diagnoses": [
    {
      "code": "R62.51",
      "description": "Failure to thrive (child)"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.0,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 141,
    "weight_percentile": 48,
    "height_percentile": 62
  }
},
{
  "patient_id": 6,
  "appointment_id": 102,
  "doctor_id": 4,
  "visit_date": ISODate("2026-11-24T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 104,
    "bp_diastolic": 78,
    "heart_rate": 96,
    "temperature": 36.7,
    "weight_kg": 37
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 10.9,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine immunization follow-up. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 121,
    "weight_percentile": 66,
    "height_percentile": 31
  }
},
{
  "patient_id": 7,
  "appointment_id": 103,
  "doctor_id": 4,
  "visit_date": ISODate("2026-11-26T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 101,
    "bp_diastolic": 79,
    "heart_rate": 89,
    "temperature": 37.0,
    "weight_kg": 21
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 12.1,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 96,
    "weight_percentile": 82,
    "height_percentile": 35
  }
},
{
  "patient_id": 8,
  "appointment_id": 104,
  "doctor_id": 9,
  "visit_date": ISODate("2026-11-27T09:00:00Z"),
  "specialty": "Dermatology",
  "vitals": {
    "bp_systolic": 118,
    "bp_diastolic": 83,
    "heart_rate": 73,
    "temperature": 36.5,
    "weight_kg": 26
  },
  "diagnoses": [
    {
      "code": "L40.0",
      "description": "Psoriasis vulgaris"
    }
  ],
  "lab_results": [
    {
      "test": "Vitamin D",
      "value": 34,
      "unit": "ng/mL",
      "ref_range": "30-100",
      "flag": "L"
    }
  ],
  "notes": "Clinical evaluation for acne treatment review. Patient advised on treatment adherence and follow-up.",
  "dermatology": {
    "lesion_type": "Papule",
    "body_site": "Scalp",
    "severity": "Moderate",
    "biopsy_ordered": false
  }
},
{
  "patient_id": 9,
  "appointment_id": 105,
  "doctor_id": 5,
  "visit_date": ISODate("2026-11-28T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 130,
    "bp_diastolic": 83,
    "heart_rate": 91,
    "temperature": 36.5,
    "weight_kg": 40
  },
  "diagnoses": [
    {
      "code": "J06.9",
      "description": "Acute upper respiratory infection"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.1,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 3.0,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "N"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 119,
    "weight_percentile": 53,
    "height_percentile": 44
  }
},
{
  "patient_id": 10,
  "appointment_id": 106,
  "doctor_id": 5,
  "visit_date": ISODate("2026-11-29T09:00:00Z"),
  "specialty": "Pediatrics",
  "vitals": {
    "bp_systolic": 124,
    "bp_diastolic": 74,
    "heart_rate": 93,
    "temperature": 37.0,
    "weight_kg": 41
  },
  "diagnoses": [
    {
      "code": "J45.909",
      "description": "Unspecified asthma, uncomplicated"
    }
  ],
  "lab_results": [
    {
      "test": "Hemoglobin",
      "value": 11.1,
      "unit": "g/dL",
      "ref_range": "11.5-14.5",
      "flag": "N"
    },
    {
      "test": "CRP",
      "value": 14.5,
      "unit": "mg/L",
      "ref_range": "<5.0",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for annual growth check. Patient advised on treatment adherence and follow-up.",
  "growth": {
    "height_cm": 112,
    "weight_percentile": 67,
    "height_percentile": 46
  }
},
{
  "patient_id": 11,
  "appointment_id": 107,
  "doctor_id": 1,
  "visit_date": ISODate("2026-12-01T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 166,
    "bp_diastolic": 76,
    "heart_rate": 94,
    "temperature": 36.5,
    "weight_kg": 63
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 135,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 94,
    "qtc_ms": 417,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 12,
  "appointment_id": 108,
  "doctor_id": 1,
  "visit_date": ISODate("2026-12-02T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 121,
    "bp_diastolic": 75,
    "heart_rate": 72,
    "temperature": 37.2,
    "weight_kg": 95
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.4,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 165,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for routine cardiac checkup. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 72,
    "qtc_ms": 425,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 13,
  "appointment_id": 109,
  "doctor_id": 2,
  "visit_date": ISODate("2026-12-03T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 148,
    "bp_diastolic": 93,
    "heart_rate": 90,
    "temperature": 36.9,
    "weight_kg": 85
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.0,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 185,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for hypertension follow-up. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Normal Sinus Rhythm",
    "heart_rate_bpm": 90,
    "qtc_ms": 436,
    "interpretation": "No acute ischemic changes"
  }
},
{
  "patient_id": 14,
  "appointment_id": 110,
  "doctor_id": 7,
  "visit_date": ISODate("2026-12-05T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 118,
    "bp_diastolic": 73,
    "heart_rate": 102,
    "temperature": 36.8,
    "weight_kg": 64
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 8.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 166,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for blood sugar monitoring. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 15,
  "appointment_id": 111,
  "doctor_id": 6,
  "visit_date": ISODate("2026-12-06T09:00:00Z"),
  "specialty": "Endocrinology",
  "vitals": {
    "bp_systolic": 149,
    "bp_diastolic": 78,
    "heart_rate": 94,
    "temperature": 36.7,
    "weight_kg": 64
  },
  "diagnoses": [
    {
      "code": "E11.65",
      "description": "Type 2 diabetes mellitus with hyperglycemia"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 6.6,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 152,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for thyroid panel follow-up. Patient advised on treatment adherence and follow-up."
},
{
  "patient_id": 16,
  "appointment_id": 112,
  "doctor_id": 2,
  "visit_date": ISODate("2026-12-07T09:00:00Z"),
  "specialty": "Cardiology",
  "vitals": {
    "bp_systolic": 150,
    "bp_diastolic": 83,
    "heart_rate": 71,
    "temperature": 37.5,
    "weight_kg": 94
  },
  "diagnoses": [
    {
      "code": "E11.9",
      "description": "Type 2 diabetes mellitus without complications"
    }
  ],
  "lab_results": [
    {
      "test": "HbA1c",
      "value": 7.2,
      "unit": "%",
      "ref_range": "<5.7",
      "flag": "H"
    },
    {
      "test": "Fasting Glucose",
      "value": 144,
      "unit": "mg/dL",
      "ref_range": "70-99",
      "flag": "H"
    }
  ],
  "notes": "Clinical evaluation for chest discomfort. Patient advised on treatment adherence and follow-up.",
  "ecg": {
    "rhythm": "Sinus Tachycardia",
    "heart_rate_bpm": 71,
    "qtc_ms": 441,
    "interpretation": "No acute ischemic changes"
  }
}
];

const insertResult = db.medical_records.insertMany(sampleRecords);
print("Inserted medical_records count:", Object.keys(insertResult.insertedIds).length);
