# MediTrack Hybrid Integration — How to Run

## Prerequisites
- **SQLite 3** (built into Python 3.11+ or `sqlite3` CLI)
- **MongoDB Community Server** running on `mongodb://localhost:27017/`
- **mongosh** (for running `03_mongodb/*.js`)
- **Python 3.11+** with `pymongo` (`pip install pymongo`)

---

## Step 1: Build & Seed the SQLite Database
From the `TeamXX_MediTrack` root directory:

```powershell
sqlite3 02_sql/meditrack.db ".read 02_sql/schema.sql" ".read 02_sql/data.sql" ".read 02_sql/security.sql"
```

Verify SQL queries and transactions:
```powershell
sqlite3 02_sql/meditrack.db ".read 02_sql/queries.sql"
sqlite3 02_sql/meditrack.db ".read 02_sql/transactions.sql"
```

*(Note: `02_sql/grants.sql` uses PostgreSQL syntax and should be pasted into [db-fiddle.com](https://www.db-fiddle.com/) with PostgreSQL 15+ selected.)*

---

## Step 2: Seed & Query MongoDB
Ensure the `MongoDB` service is running, then run:

```powershell
mongosh meditrack 03_mongodb/insert_data.js
mongosh meditrack 03_mongodb/queries.js
mongosh meditrack 03_mongodb/aggregations.js
mongosh meditrack 03_mongodb/security.js
```

---

## Step 3: Run the Hybrid Integration Script (`H1`)
```powershell
pip install pymongo
python 04_hybrid/integration.py
```

---

## Step 4: Run the Bonus Indexing Experiment (`B1`)
```powershell
pip install matplotlib
python 05_bonus/indexing_experiment.py
```
This generates `05_bonus/benchmark.db` with 120,000 appointments, benchmarks 3 queries before and after index creation, prints `EXPLAIN QUERY PLAN` comparisons, and saves `05_bonus/indexing_benchmark.png`.
