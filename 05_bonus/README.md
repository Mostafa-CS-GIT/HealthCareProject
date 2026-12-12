# Bonus B1: SQLite Indexing Experiment

This experiment generates **120,000** synthetic appointments in `benchmark.db` and measures 3 analytical/operational queries **before** and **after** adding composite B-Tree indexes.

## Run
```powershell
pip install matplotlib
python indexing_experiment.py
```

## Indexes Tested
1. `idx_appt_patient_dt` on `appointments(patient_id, appointment_datetime DESC)` — eliminates full table scan and temp B-tree sort for patient history lookup.
2. `idx_appt_status_dt` on `appointments(status, appointment_datetime)` — supports range scans for upcoming `Scheduled` appointments without sorting.
3. `idx_appt_status_doctor` on `appointments(status, doctor_id)` — acts as a **covering index** for counting `Completed` visits per doctor (`GROUP BY doctor_id`).
