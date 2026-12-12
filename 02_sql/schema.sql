-- ============================================================================
-- MediTrack Hybrid Healthcare Database - Relational Schema (SQLite)
-- Author: Mostafa Nasr, 202302659 (Member A - SQL Architect)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- Drop objects in reverse dependency order for clean re-runs
DROP TRIGGER IF EXISTS trg_patients_after_insert_pseudo;
DROP TRIGGER IF EXISTS trg_prescription_completed_only;
DROP TABLE IF EXISTS audit_log;
DROP TABLE IF EXISTS patient_pseudonyms;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS bills;
DROP TABLE IF EXISTS prescriptions;
DROP TABLE IF EXISTS medications;
DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS patients;
DROP TABLE IF EXISTS doctors;
DROP TABLE IF EXISTS departments;

-- 1. Departments (clinic specialties with fixed visit fees)
CREATE TABLE departments (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT    NOT NULL UNIQUE,
    visit_fee     REAL    NOT NULL CHECK (visit_fee > 0),
    location      TEXT    NOT NULL
);

-- 2. Doctors (each doctor belongs to exactly one department)
CREATE TABLE doctors (
    doctor_id     INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name    TEXT    NOT NULL,
    last_name     TEXT    NOT NULL,
    specialty     TEXT    NOT NULL,
    phone         TEXT    NOT NULL UNIQUE,
    department_id INTEGER NOT NULL,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- 3. Patients (unique 14-digit Egyptian national ID)
CREATE TABLE patients (
    patient_id    INTEGER PRIMARY KEY AUTOINCREMENT,
    national_id   TEXT    NOT NULL UNIQUE
        CHECK (length(national_id) = 14 AND national_id NOT GLOB '*[^0-9]*'),
    first_name    TEXT    NOT NULL,
    last_name     TEXT    NOT NULL,
    date_of_birth TEXT    NOT NULL
        CHECK (date_of_birth GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'),
    gender        TEXT    NOT NULL CHECK (gender IN ('M', 'F')),
    phone         TEXT    NOT NULL UNIQUE,
    city          TEXT    NOT NULL,
    blood_type    TEXT    NOT NULL
        CHECK (blood_type IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'))
);

-- 4. Appointments (no double-booking per doctor at the same date & time)
CREATE TABLE appointments (
    appointment_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_id           INTEGER NOT NULL,
    doctor_id            INTEGER NOT NULL,
    appointment_datetime TEXT    NOT NULL
        CHECK (appointment_datetime GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9] [0-9][0-9]:[0-9][0-9]'),
    status               TEXT    NOT NULL DEFAULT 'Scheduled'
        CHECK (status IN ('Scheduled', 'Completed', 'Cancelled', 'No-Show')),
    reason               TEXT,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    UNIQUE (doctor_id, appointment_datetime)
);

-- 5. Medications (clinic catalog)
CREATE TABLE medications (
    medication_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT    NOT NULL UNIQUE,
    generic_name  TEXT    NOT NULL,
    unit_price    REAL    NOT NULL CHECK (unit_price > 0),
    dosage_form   TEXT    NOT NULL
);

-- 6. Prescriptions (0..N per Completed appointment, M:N bridge with medications)
CREATE TABLE prescriptions (
    prescription_id INTEGER PRIMARY KEY AUTOINCREMENT,
    appointment_id  INTEGER NOT NULL,
    medication_id   INTEGER NOT NULL,
    dosage          TEXT    NOT NULL,
    duration_days   INTEGER NOT NULL CHECK (duration_days > 0),
    instructions    TEXT,
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (medication_id) REFERENCES medications(medication_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    UNIQUE (appointment_id, medication_id)
);

-- Enforce business rule: prescriptions can only belong to Completed appointments
CREATE TRIGGER trg_prescription_completed_only
BEFORE INSERT ON prescriptions
FOR EACH ROW
BEGIN
    SELECT CASE
        WHEN (SELECT status FROM appointments WHERE appointment_id = NEW.appointment_id) != 'Completed'
        THEN RAISE(ABORT, 'Prescriptions can only be issued for Completed appointments')
    END;
END;

-- 7. Bills (1:1 with billed appointments; every Completed appointment has 1 bill)
CREATE TABLE bills (
    bill_id        INTEGER PRIMARY KEY AUTOINCREMENT,
    appointment_id INTEGER NOT NULL UNIQUE,
    amount         REAL    NOT NULL CHECK (amount >= 0),
    status         TEXT    NOT NULL DEFAULT 'Unpaid' CHECK (status IN ('Unpaid', 'Paid')),
    issued_at      TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 8. Payments (1..N payments per bill: Cash, Card, Insurance)
CREATE TABLE payments (
    payment_id     INTEGER PRIMARY KEY AUTOINCREMENT,
    bill_id        INTEGER NOT NULL,
    amount         REAL    NOT NULL CHECK (amount > 0),
    payment_method TEXT    NOT NULL CHECK (payment_method IN ('Cash', 'Card', 'Insurance')),
    paid_at        TEXT    NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (bill_id) REFERENCES bills(bill_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- 9. Non-reversible Pseudonym Map (supports Part D3 anonymization)
CREATE TABLE patient_pseudonyms (
    patient_id INTEGER PRIMARY KEY,
    pseudo_id  TEXT    NOT NULL UNIQUE,
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE TRIGGER trg_patients_after_insert_pseudo
AFTER INSERT ON patients
FOR EACH ROW
BEGIN
    INSERT INTO patient_pseudonyms (patient_id, pseudo_id)
    VALUES (NEW.patient_id, lower(hex(randomblob(16))));
END;

-- 10. Audit Log (populated by triggers in security.sql for Part D2)
CREATE TABLE audit_log (
    audit_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    table_name TEXT    NOT NULL,
    record_id  INTEGER NOT NULL,
    action     TEXT    NOT NULL CHECK (action IN ('UPDATE', 'DELETE')),
    old_values TEXT,
    new_values TEXT,
    changed_at TEXT    NOT NULL DEFAULT (datetime('now'))
);
