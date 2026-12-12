// ============================================================================
// MediTrack MongoDB Required Queries (M2 - M8; M1 insertMany is in insert_data.js)
// Cross-training rule: Every member authored >= 2 MongoDB queries.
//   Ahmed Ashraf, 202300625 (Member B): M1 (insert_data.js), M2, M5, M8
//   Mostafa Nasr, 202302659 (Member A): M4, M6
//   Anas AbdElSalam, 202302913 (Member C): M3, M7
// Run: mongosh meditrack queries.js
// ============================================================================

// M2 | Author: Ahmed Ashraf (202300625)
// All visits of a given patient (patient_id = 11), newest first,
// showing only visit_date, specialty, and diagnosis codes.
print("\n--- M2: Visits for patient 11 (newest first) ---");
db.medical_records.find(
    { patient_id: 11 },
    { _id: 0, visit_date: 1, specialty: 1, "diagnoses.code": 1 }
).sort({ visit_date: -1 }).forEach(printjson);

// M3 | Author: Anas AbdElSalam (202302913)
// Visits where systolic blood pressure is above 140.
print("\n--- M3: Visits with bp_systolic > 140 (showing first 5) ---");
db.medical_records.find(
    { "vitals.bp_systolic": { $gt: 140 } },
    { _id: 0, patient_id: 1, appointment_id: 1, visit_date: 1, "vitals.bp_systolic": 1, "vitals.bp_diastolic": 1 }
).limit(5).forEach(printjson);

// M4 | Author: Mostafa Nasr (202302659)
// Visits where the HbA1c result itself is 6.5 or higher.
// Uses $elemMatch so both conditions apply to the SAME array element
// (avoids false positives like patient 17/18 who have HbA1c 5.6 and Cholesterol 228).
print("\n--- M4: Visits with HbA1c >= 6.5 ($elemMatch, showing first 5) ---");
db.medical_records.find(
    { lab_results: { $elemMatch: { test: "HbA1c", value: { $gte: 6.5 } } } },
    { _id: 0, patient_id: 1, appointment_id: 1, visit_date: 1, lab_results: 1 }
).limit(5).forEach(printjson);

// M5 | Author: Ahmed Ashraf (202300625)
// Visits with any diagnosis code starting with E11 (Type 2 diabetes).
print("\n--- M5: Visits with ICD-10 diagnosis starting with E11 (showing first 5) ---");
db.medical_records.find(
    { "diagnoses.code": { $regex: /^E11/ } },
    { _id: 0, patient_id: 1, appointment_id: 1, specialty: 1, diagnoses: 1 }
).limit(5).forEach(printjson);

// M6 | Author: Mostafa Nasr (202302659)
// Update one visit (appointment_id = 20): append a new lab result and set follow_up_date.
print("\n--- M6: Update appointment_id = 20 ---");
const m6Res = db.medical_records.updateOne(
    { appointment_id: 20 },
    {
        $push: {
            lab_results: {
                test: "eGFR",
                value: 82,
                unit: "mL/min",
                ref_range: ">60",
                flag: "N"
            }
        },
        $set: { follow_up_date: ISODate("2027-01-15T09:00:00Z") }
    }
);
printjson(m6Res);

// M7 | Author: Anas AbdElSalam (202302913)
// Visits that contain an ECG section.
print("\n--- M7: Visits containing an ECG section (showing first 5) ---");
db.medical_records.find(
    { ecg: { $exists: true } },
    { _id: 0, patient_id: 1, appointment_id: 1, specialty: 1, ecg: 1 }
).limit(5).forEach(printjson);

// M8 | Author: Ahmed Ashraf (202300625)
// Create compound index supporting M2 ({ patient_id: 1, visit_date: -1 })
// and compare explain("executionStats") before and after.
print("\n--- M8: explain('executionStats') BEFORE index ---");
try { db.medical_records.dropIndex("idx_patient_visit_desc"); } catch (e) {}

const beforeExplain = db.medical_records.find(
    { patient_id: 11 },
    { _id: 0, visit_date: 1, specialty: 1, "diagnoses.code": 1 }
).sort({ visit_date: -1 }).explain("executionStats");

printjson({
    stage: beforeExplain.queryPlanner.winningPlan.stage,
    nReturned: beforeExplain.executionStats.nReturned,
    totalKeysExamined: beforeExplain.executionStats.totalKeysExamined,
    totalDocsExamined: beforeExplain.executionStats.totalDocsExamined,
    executionTimeMillis: beforeExplain.executionStats.executionTimeMillis
});

db.medical_records.createIndex(
    { patient_id: 1, visit_date: -1 },
    { name: "idx_patient_visit_desc" }
);

print("\n--- M8: explain('executionStats') AFTER compound index ---");
const afterExplain = db.medical_records.find(
    { patient_id: 11 },
    { _id: 0, visit_date: 1, specialty: 1, "diagnoses.code": 1 }
).sort({ visit_date: -1 }).explain("executionStats");

printjson({
    winningPlan: afterExplain.queryPlanner.winningPlan,
    nReturned: afterExplain.executionStats.nReturned,
    totalKeysExamined: afterExplain.executionStats.totalKeysExamined,
    totalDocsExamined: afterExplain.executionStats.totalDocsExamined,
    executionTimeMillis: afterExplain.executionStats.executionTimeMillis
});
