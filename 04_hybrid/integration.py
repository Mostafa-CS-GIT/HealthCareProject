"""
MediTrack Part C: Hybrid Integration (H1: The Doctor's Morning List)
Author: Anas AbdElSalam, 202302913 (Member C - Security & Integration Lead)
Supported by: Mostafa Nasr, 202302659 (SQL side); Ahmed Ashraf, 202300625 (MongoDB side)

Question H1:
  Which patients have a Scheduled appointment in the next 7 days AND a most recent
  HbA1c of 6.5% or higher?
  Show: patient name, appointment date/time, doctor name, latest HbA1c.

Design constraints enforced:
  - Queries SQLite in SQL and MongoDB in MQL; combines results in Python.
  - Only queries MongoDB for the patient_ids returned by SQL (never loads the whole collection).
"""

from pathlib import Path
import sqlite3
from pymongo import MongoClient

SQLITE_DB_PATH = Path(__file__).resolve().parent.parent / "02_sql" / "meditrack.db"
MONGO_URI = "mongodb://localhost:27017/"
MONGO_DB_NAME = "meditrack"


def fetch_upcoming_scheduled_appointments(conn: sqlite3.Connection) -> list[dict]:
    """Query SQLite for Scheduled appointments in the next 7 days."""
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    sql = """
        SELECT a.appointment_id,
               a.patient_id,
               p.first_name || ' ' || p.last_name AS patient_name,
               a.appointment_datetime,
               d.first_name || ' ' || d.last_name AS doctor_name,
               dep.name AS department_name
        FROM appointments a
        JOIN patients p ON p.patient_id = a.patient_id
        JOIN doctors d ON d.doctor_id = a.doctor_id
        JOIN departments dep ON dep.department_id = d.department_id
        WHERE a.status = 'Scheduled'
          AND a.appointment_datetime >= date('now') || ' 00:00'
          AND a.appointment_datetime <= date('now', '+7 days') || ' 23:59'
        ORDER BY a.appointment_datetime ASC;
    """
    rows = conn.execute(sql).fetchall()
    return [dict(row) for row in rows]


def fetch_latest_high_hba1c_by_patients(
    mongo_uri: str, db_name: str, patient_ids: list[int], threshold: float = 6.5
) -> dict[int, dict]:
    """
    Query MongoDB ONLY for the given patient_ids to retrieve each patient's
    most recent HbA1c value >= threshold.
    """
    if not patient_ids:
        return {}

    client = MongoClient(mongo_uri, serverSelectionTimeoutMS=5000)
    collection = client[db_name]["medical_records"]

    pipeline = [
        {
            "$match": {
                "patient_id": {"$in": patient_ids},
                "lab_results.test": "HbA1c",
            }
        },
        {"$sort": {"visit_date": -1}},
        {"$unwind": "$lab_results"},
        {"$match": {"lab_results.test": "HbA1c"}},
        {
            "$group": {
                "_id": "$patient_id",
                "latest_hba1c": {"$first": "$lab_results.value"},
                "unit": {"$first": "$lab_results.unit"},
                "latest_lab_date": {"$first": "$visit_date"},
            }
        },
        {"$match": {"latest_hba1c": {"$gte": threshold}}},
    ]

    results = {}
    for doc in collection.aggregate(pipeline):
        results[doc["_id"]] = {
            "latest_hba1c": doc["latest_hba1c"],
            "unit": doc.get("unit", "%"),
            "latest_lab_date": doc["latest_lab_date"].strftime("%Y-%m-%d"),
        }
    client.close()
    return results


def build_morning_list() -> list[dict]:
    """Combine SQL upcoming appointments with MongoDB latest HbA1c >= 6.5%."""
    if not SQLITE_DB_PATH.exists():
        raise FileNotFoundError(f"SQLite database not found at: {SQLITE_DB_PATH}")

    with sqlite3.connect(SQLITE_DB_PATH) as conn:
        upcoming = fetch_upcoming_scheduled_appointments(conn)

    if not upcoming:
        return []

    candidate_patient_ids = sorted({row["patient_id"] for row in upcoming})
    high_hba1c_map = fetch_latest_high_hba1c_by_patients(
        MONGO_URI, MONGO_DB_NAME, candidate_patient_ids, threshold=6.5
    )

    morning_list = []
    for appt in upcoming:
        lab_info = high_hba1c_map.get(appt["patient_id"])
        if lab_info is not None:
            morning_list.append(
                {
                    "patient_name": appt["patient_name"],
                    "appointment_datetime": appt["appointment_datetime"],
                    "doctor_name": appt["doctor_name"],
                    "department": appt["department_name"],
                    "latest_hba1c": f"{lab_info['latest_hba1c']}{lab_info['unit']}",
                    "lab_date": lab_info["latest_lab_date"],
                }
            )
    return morning_list


def main() -> None:
    rows = build_morning_list()
    print("=" * 88)
    print("MediTrack - Doctor's Morning List (Scheduled in next 7 days & latest HbA1c >= 6.5%)")
    print("=" * 88)
    if not rows:
        print("No matching patients found.")
        return

    header = f"{'Patient Name':<20} {'Appointment Date/Time':<22} {'Doctor Name':<22} {'Latest HbA1c':<12} {'Lab Date'}"
    print(header)
    print("-" * len(header))
    for r in rows:
        print(
            f"{r['patient_name']:<20} {r['appointment_datetime']:<22} "
            f"{r['doctor_name']:<22} {r['latest_hba1c']:<12} {r['lab_date']}"
        )
    print(f"\nTotal alerts: {len(rows)}")


if __name__ == "__main__":
    main()
