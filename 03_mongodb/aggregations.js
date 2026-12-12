// ============================================================================
// MediTrack MongoDB Aggregation Pipelines (A1 - A3)
// Author: Ahmed Ashraf, 202300625 (Member B - NoSQL Engineer)
// Run: mongosh meditrack aggregations.js
// ============================================================================

// A1 | Author: Ahmed Ashraf (202300625)
// Average systolic and diastolic BP per patient over the last 6 months, highest first.
print("\n--- A1: Avg Systolic & Diastolic BP per patient (last 6 months) ---");
const sixMonthsAgo = new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

db.medical_records.aggregate([
    { $match: { visit_date: { $gte: sixMonthsAgo } } },
    {
        $group: {
            _id: "$patient_id",
            visit_count: { $sum: 1 },
            avg_systolic: { $avg: "$vitals.bp_systolic" },
            avg_diastolic: { $avg: "$vitals.bp_diastolic" }
        }
    },
    {
        $project: {
            _id: 0,
            patient_id: "$_id",
            visit_count: 1,
            avg_systolic: { $round: ["$avg_systolic", 1] },
            avg_diastolic: { $round: ["$avg_diastolic", 1] }
        }
    },
    { $sort: { avg_systolic: -1, avg_diastolic: -1 } },
    { $limit: 15 }
]).forEach(printjson);

// A2 | Author: Ahmed Ashraf (202300625)
// Top 5 most common diagnoses (code + description + count).
print("\n--- A2: Top 5 most common diagnoses ---");
db.medical_records.aggregate([
    { $unwind: "$diagnoses" },
    {
        $group: {
            _id: { code: "$diagnoses.code", description: "$diagnoses.description" },
            count: { $sum: 1 }
        }
    },
    {
        $project: {
            _id: 0,
            code: "$_id.code",
            description: "$_id.description",
            count: 1
        }
    },
    { $sort: { count: -1, code: 1 } },
    { $limit: 5 }
]).forEach(printjson);

// A3 | Author: Ahmed Ashraf (202300625)
// Number of abnormal (flag: "H") results per lab test, and how many distinct patients are affected.
print("\n--- A3: High (flag: 'H') results per lab test & distinct patients affected ---");
db.medical_records.aggregate([
    { $unwind: "$lab_results" },
    { $match: { "lab_results.flag": "H" } },
    {
        $group: {
            _id: "$lab_results.test",
            abnormal_high_count: { $sum: 1 },
            affected_patients: { $addToSet: "$patient_id" }
        }
    },
    {
        $project: {
            _id: 0,
            lab_test: "$_id",
            abnormal_high_count: 1,
            distinct_patients_affected: { $size: "$affected_patients" }
        }
    },
    { $sort: { abnormal_high_count: -1, lab_test: 1 } }
]).forEach(printjson);
