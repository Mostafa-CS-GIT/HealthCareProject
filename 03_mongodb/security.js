// ============================================================================
// MediTrack MongoDB Security & Privacy (Part D1)
// Author: Anas AbdElSalam, 202302913 (Member C - Security & Integration Lead)
// Run: mongosh meditrack security.js
// ============================================================================

// 1. Read-only role for clinical records (medical_records collection)
// Note: In a standalone local instance without --auth enabled, role creation still
// registers the role metadata (or requires admin db). We create it on meditrack db.
try {
    db.dropRole("meditrack_clinical_readonly");
} catch (e) {}

try {
    db.createRole({
        role: "meditrack_clinical_readonly",
        privileges: [
            {
                resource: { db: "meditrack", collection: "medical_records" },
                actions: ["find"]
            }
        ],
        roles: []
    });
    print("Created read-only role: meditrack_clinical_readonly");
} catch (e) {
    print("Role creation note:", e.message);
}

// 2. Researcher View (v_research_medical_records)
// Hides identifying fields (patient_id, appointment_id, doctor_id, follow_up_date)
// and free-text doctor notes, exposing only de-identified clinical metrics.
db.v_research_medical_records.drop();

db.createView(
    "v_research_medical_records",
    "medical_records",
    [
        {
            $project: {
                _id: 0,
                visit_month: { $dateToString: { format: "%Y-%m", date: "$visit_date" } },
                specialty: 1,
                vitals: 1,
                diagnoses: 1,
                lab_results: 1,
                has_ecg: { $cond: [{ $ifNull: ["$ecg", false] }, true, false] },
                has_growth: { $cond: [{ $ifNull: ["$growth", false] }, true, false] },
                has_dermatology: { $cond: [{ $ifNull: ["$dermatology", false] }, true, false] }
            }
        }
    ]
);

print("\n--- Sample documents from v_research_medical_records ---");
db.v_research_medical_records.find().limit(5).forEach(printjson);
