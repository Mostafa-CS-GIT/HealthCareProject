"""
MediTrack Bonus B1: Indexing Experiment (120,000 Appointments)
Author: Anas AbdElSalam, 202302913 (Member C - Security & Integration Lead)

Generates 120,000 synthetic appointments in an isolated benchmark SQLite database,
measures 3 queries BEFORE and AFTER creating targeted indexes, captures
EXPLAIN QUERY PLAN and timings, prints a summary table, and saves a comparison chart.
"""

import json
from pathlib import Path
import random
import sqlite3
import statistics
import time

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

OUT_DIR = Path(__file__).resolve().parent
DB_PATH = OUT_DIR / "benchmark.db"
RESULTS_JSON = OUT_DIR / "benchmark_results.json"
CHART_PATH = OUT_DIR / "indexing_benchmark.png"

NUM_PATIENTS = 5000
NUM_DOCTORS = 50
NUM_APPOINTMENTS = 120_000
TRIALS = 7

QUERIES = [
    (
        "Q_B1_1: Patient History",
        """
        SELECT appointment_id, doctor_id, appointment_datetime, status
        FROM appointments
        WHERE patient_id = 2500
        ORDER BY appointment_datetime DESC;
        """,
    ),
    (
        "Q_B1_2: Status + Date Window",
        """
        SELECT appointment_id, patient_id, doctor_id, appointment_datetime
        FROM appointments
        WHERE status = 'Scheduled'
          AND appointment_datetime BETWEEN '2026-12-01 00:00' AND '2026-12-15 23:59'
        ORDER BY appointment_datetime ASC;
        """,
    ),
    (
        "Q_B1_3: Completed per Doctor",
        """
        SELECT doctor_id, COUNT(*) AS completed_count
        FROM appointments
        WHERE status = 'Completed'
        GROUP BY doctor_id;
        """,
    ),
]

INDEXES = [
    "CREATE INDEX idx_appt_patient_dt ON appointments(patient_id, appointment_datetime DESC);",
    "CREATE INDEX idx_appt_status_dt ON appointments(status, appointment_datetime);",
    "CREATE INDEX idx_appt_status_doctor ON appointments(status, doctor_id);",
]


def setup_benchmark_db() -> None:
    if DB_PATH.exists():
        DB_PATH.unlink()

    random.seed(123)
    statuses = ["Completed", "Completed", "Completed", "Scheduled", "Cancelled", "No-Show"]
    slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "14:00", "14:30", "15:00"]

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("PRAGMA journal_mode = WAL;")
        conn.execute("PRAGMA synchronous = NORMAL;")
        conn.execute(
            """
            CREATE TABLE appointments (
                appointment_id       INTEGER PRIMARY KEY AUTOINCREMENT,
                patient_id           INTEGER NOT NULL,
                doctor_id            INTEGER NOT NULL,
                appointment_datetime TEXT    NOT NULL,
                status               TEXT    NOT NULL,
                reason               TEXT    NOT NULL
            );
            """
        )

        rows = []
        for i in range(NUM_APPOINTMENTS):
            pid = (i % NUM_PATIENTS) + 1
            doc_id = (i % NUM_DOCTORS) + 1
            day_offset = i % 365
            month = (day_offset // 30) + 1
            day = (day_offset % 28) + 1
            month = min(month, 12)
            dt_str = f"2026-{month:02d}-{day:02d} {slots[i % len(slots)]}"
            st = statuses[i % len(statuses)]
            rows.append((pid, doc_id, dt_str, st, "Routine clinic visit"))

        conn.executemany(
            "INSERT INTO appointments (patient_id, doctor_id, appointment_datetime, status, reason) VALUES (?, ?, ?, ?, ?);",
            rows,
        )
        conn.commit()


def measure_query(conn: sqlite3.Connection, sql: str) -> dict:
    plan_rows = conn.execute(f"EXPLAIN QUERY PLAN {sql}").fetchall()
    plan_str = " | ".join(r[3] for r in plan_rows)

    timings_ms = []
    row_count = 0
    for _ in range(TRIALS):
        t0 = time.perf_counter()
        res = conn.execute(sql).fetchall()
        t1 = time.perf_counter()
        timings_ms.append((t1 - t0) * 1000.0)
        row_count = len(res)

    return {
        "median_ms": round(statistics.median(timings_ms), 3),
        "min_ms": round(min(timings_ms), 3),
        "rows_returned": row_count,
        "plan": plan_str,
    }


def run_experiment() -> list[dict]:
    print(f"Setting up benchmark database with {NUM_APPOINTMENTS:,} appointments...")
    setup_benchmark_db()

    results = []
    with sqlite3.connect(DB_PATH) as conn:
        before_stats = {}
        for name, sql in QUERIES:
            before_stats[name] = measure_query(conn, sql)

        for idx_sql in INDEXES:
            conn.execute(idx_sql)
        conn.execute("ANALYZE;")
        conn.commit()

        after_stats = {}
        for name, sql in QUERIES:
            after_stats[name] = measure_query(conn, sql)

    for name, _ in QUERIES:
        b = before_stats[name]
        a = after_stats[name]
        speedup = round(b["median_ms"] / max(a["median_ms"], 0.001), 1)
        results.append(
            {
                "query": name,
                "before_ms": b["median_ms"],
                "after_ms": a["median_ms"],
                "speedup_x": speedup,
                "rows": a["rows_returned"],
                "plan_before": b["plan"],
                "plan_after": a["plan"],
            }
        )

    RESULTS_JSON.write_text(json.dumps(results, indent=2), encoding="utf-8")

    # Print formatted results table
    print("\n=== MediTrack B1 Indexing Experiment (120,000 Appointments) ===")
    print(f"{'Query':<30} {'Before (ms)':>12} {'After (ms)':>11} {'Speedup':>9}")
    print("-" * 66)
    for r in results:
        print(f"{r['query']:<30} {r['before_ms']:>12.3f} {r['after_ms']:>11.3f} {r['speedup_x']:>8.1f}x")
        print(f"  Plan BEFORE: {r['plan_before']}")
        print(f"  Plan AFTER : {r['plan_after']}")

    # Plot bar chart for the report
    labels = [r["query"].split(": ")[1] for r in results]
    before_vals = [r["before_ms"] for r in results]
    after_vals = [r["after_ms"] for r in results]

    x = range(len(labels))
    width = 0.35
    fig, ax = plt.subplots(figsize=(8.5, 4.2), dpi=180)
    b1 = ax.bar([i - width / 2 for i in x], before_vals, width, label="Before Indexes (Full Table Scan)", color="#B22222")
    b2 = ax.bar([i + width / 2 for i in x], after_vals, width, label="After Composite Indexes", color="#1F6FEB")

    ax.set_ylabel("Median Execution Time (ms)")
    ax.set_title("B1 Indexing Experiment on 120,000 Appointments (SQLite)")
    ax.set_xticks(list(x))
    ax.set_xticklabels(labels, fontsize=9)
    ax.legend()
    ax.grid(axis="y", linestyle="--", alpha=0.4)

    for bar in b1:
        h = bar.get_height()
        ax.annotate(f"{h:.2f} ms", xy=(bar.get_x() + bar.get_width() / 2, h), xytext=(0, 3),
                    textcoords="offset points", ha="center", va="bottom", fontsize=8)
    for bar in b2:
        h = bar.get_height()
        ax.annotate(f"{h:.2f} ms", xy=(bar.get_x() + bar.get_width() / 2, h), xytext=(0, 3),
                    textcoords="offset points", ha="center", va="bottom", fontsize=8)

    fig.tight_layout()
    fig.savefig(CHART_PATH)
    plt.close(fig)
    print(f"\nSaved chart to: {CHART_PATH}")
    return results


if __name__ == "__main__":
    run_experiment()
