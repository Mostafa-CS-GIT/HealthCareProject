# MediTrack MongoDB Schema Design (`medical_records`)

**Owner:** Ahmed Ashraf, 202300625 (Member B — NoSQL Engineer)  
**Database:** `meditrack`  
**Collection:** `medical_records` (1 document per completed SQL appointment)

---

## 1. Document Structure

| Field | BSON Type | Required | Description & Cross-DB Link |
|---|---|---|---|
| `_id` | `ObjectId` | Auto | MongoDB internal unique document identifier |
| `patient_id` | `Number` (Int) | Yes | Must exist in SQLite `patients.patient_id` |
| `appointment_id` | `Number` (Int) | Yes | Must be a `Completed` appointment in SQLite `appointments` (1:1 per visit) |
| `doctor_id` | `Number` (Int) | Yes | Treating doctor (`doctors.doctor_id` in SQLite) |
| `visit_date` | `Date` (`ISODate`) | Yes | Visit timestamp stored as true BSON `Date` (enables range & aggregation date math) |
| `specialty` | `String` | Yes | Department / specialty (e.g., `"Cardiology"`, `"Pediatrics"`, `"Endocrinology"`, `"Dermatology"`) |
| `vitals` | `Object` | Yes | `{ bp_systolic, bp_diastolic, heart_rate, temperature, weight_kg }` |
| `diagnoses` | `Array<Object>` | Yes | Each element: `{ code (ICD-10), description }` |
| `lab_results` | `Array<Object>` | Yes | Each element: `{ test, value, unit, ref_range, flag: "N" \| "H" \| "L" }` |
| `notes` | `String` | Yes | Doctor's free-text clinical notes |
| `ecg` | `Object` | Optional | Cardiology-only: `{ rhythm, heart_rate_bpm, qtc_ms, interpretation }` |
| `growth` | `Object` | Optional | Pediatrics-only: `{ height_cm, weight_percentile, height_percentile }` |
| `dermatology` | `Object` | Optional | Dermatology-only (custom specialty): `{ lesion_type, body_site, severity, biopsy_ordered }` |
| `follow_up_date` | `Date` (`ISODate`) | Optional | Added on visit update (M6) when a follow-up lab or check is scheduled |

---

## 2. Example Document

```javascript
{
  patient_id: 11,
  appointment_id: 20,
  doctor_id: 6,
  visit_date: ISODate("2026-08-14T09:00:00Z"),
  specialty: "Endocrinology",
  vitals: {
    bp_systolic: 148,
    bp_diastolic: 92,
    heart_rate: 84,
    temperature: 36.9,
    weight_kg: 86
  },
  diagnoses: [
    { code: "E11.9", description: "Type 2 diabetes mellitus without complications" }
  ],
  lab_results: [
    { test: "HbA1c", value: 7.4, unit: "%", ref_range: "<5.7", flag: "H" },
    { test: "Fasting Glucose", value: 156, unit: "mg/dL", ref_range: "70-99", flag: "H" }
  ],
  notes: "Clinical evaluation for diabetes hba1c review. Patient advised on treatment adherence and follow-up."
}
```

---

## 3. Data Modeling Justification

### Why Embed `vitals`, `diagnoses`, and `lab_results` Inside Each Visit?
1. **Bounded 1-to-few cardinality:** A single clinic visit has 1 vitals snapshot, 1–4 ICD-10 diagnoses, and 1–6 lab results. These arrays remain small and bounded.
2. **Atomic single-read retrieval:** When a doctor opens a visit record, all vitals, diagnoses, and labs load in **one disk read** with zero `$lookup` joins.
3. **Atomic visit-level writes:** Appending a lab result (`$push` in M6) and setting `follow_up_date` (`$set`) happen atomically on one document.
4. **Polymorphic specialty sections:** Cardiology visits carry `ecg`, Pediatrics carries `growth`, and Dermatology carries `dermatology` without sparse NULL columns or extra join tables.

### Why Separate Visit Documents Instead of One Array Inside a `patient` Document?
1. **Unbounded growth risk:** Chronic patients accumulate dozens or hundreds of visits over years; embedding every visit inside one patient document risks approaching MongoDB's **16 MB BSON document limit** and causes costly document reallocations on writes.
2. **Efficient indexing & sorting:** Querying a patient's visits newest-first (M2) or scanning recent HbA1c values across patients (Part C / H1) is directly supported by a compound index `{ patient_id: 1, visit_date: -1 }` without loading unrelated visit history.
3. **Cleaner cross-database linkage:** Each visit document corresponds 1:1 to a `Completed` SQL `appointment_id`, matching the operational boundary where SQL owns scheduling/billing and MongoDB owns clinical detail.
