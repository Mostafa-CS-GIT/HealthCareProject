-- ============================================================================
-- MediTrack Security & Privacy Layer (SQLite: Part D1, D2, D3)
-- Author: Anas AbdElSalam, 202302913 (Member C - Security & Integration Lead)
-- ============================================================================

PRAGMA foreign_keys = ON;
.headers on
.mode column

-- ============================================================================
-- D1. Role-Based Access Views (one SQL view per role)
-- ============================================================================

-- 1. Reception: appointment schedule, patient name & phone, book/cancel info.
--    Excludes: diagnoses, lab results, notes, bill amounts.
DROP VIEW IF EXISTS v_role_reception;
CREATE VIEW v_role_reception AS
SELECT a.appointment_id,
       a.appointment_datetime,
       a.status AS appointment_status,
       p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       p.phone AS patient_phone,
       d.doctor_id,
       d.first_name || ' ' || d.last_name AS doctor_name,
       dep.name AS department_name
FROM appointments a
JOIN patients p ON p.patient_id = a.patient_id
JOIN doctors d ON d.doctor_id = a.doctor_id
JOIN departments dep ON dep.department_id = d.department_id;

-- 2. Doctor: their patients' details, appointment schedule, and prescriptions.
--    Excludes: bills and payment details.
--    (Row-level filtering per doctor_id is enforced in application queries / PostgreSQL RLS.)
DROP VIEW IF EXISTS v_role_doctor;
CREATE VIEW v_role_doctor AS
SELECT a.doctor_id,
       a.appointment_id,
       a.appointment_datetime,
       a.status AS appointment_status,
       a.reason,
       p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       p.date_of_birth,
       p.gender,
       p.blood_type,
       m.name AS medication_name,
       pr.dosage,
       pr.duration_days,
       pr.instructions
FROM appointments a
JOIN patients p ON p.patient_id = a.patient_id
LEFT JOIN prescriptions pr ON pr.appointment_id = a.appointment_id
LEFT JOIN medications m ON m.medication_id = pr.medication_id;

-- 3. Accounting: bills and payments only.
--    Excludes: clinical reasons, diagnoses, lab results, notes.
DROP VIEW IF EXISTS v_role_accounting;
CREATE VIEW v_role_accounting AS
SELECT b.bill_id,
       b.appointment_id,
       a.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       dep.name AS department_name,
       b.amount AS bill_amount,
       b.status AS bill_status,
       b.issued_at,
       pay.payment_id,
       pay.amount AS payment_amount,
       pay.payment_method,
       pay.paid_at
FROM bills b
JOIN appointments a ON a.appointment_id = b.appointment_id
JOIN patients p ON p.patient_id = a.patient_id
JOIN doctors d ON d.doctor_id = a.doctor_id
JOIN departments dep ON dep.department_id = d.department_id
LEFT JOIN payments pay ON pay.bill_id = b.bill_id;

-- ============================================================================
-- D3. Anonymization (Researcher view)
-- Non-reversible pseudonymous ID via patient_pseudonyms (random 128-bit hex),
-- age band instead of DOB, gender, city, blood_type.
-- Excludes: real patient_id, names, national_id, phone, exact date_of_birth.
-- ============================================================================
DROP VIEW IF EXISTS v_research_patients;
CREATE VIEW v_research_patients AS
SELECT pp.pseudo_id,
       CASE
           WHEN (
               (CAST(strftime('%Y', 'now') AS INTEGER) - CAST(strftime('%Y', p.date_of_birth) AS INTEGER))
               - (strftime('%m-%d', 'now') < strftime('%m-%d', p.date_of_birth))
           ) BETWEEN 0 AND 17 THEN '0-17'
           WHEN (
               (CAST(strftime('%Y', 'now') AS INTEGER) - CAST(strftime('%Y', p.date_of_birth) AS INTEGER))
               - (strftime('%m-%d', 'now') < strftime('%m-%d', p.date_of_birth))
           ) BETWEEN 18 AND 39 THEN '18-39'
           WHEN (
               (CAST(strftime('%Y', 'now') AS INTEGER) - CAST(strftime('%Y', p.date_of_birth) AS INTEGER))
               - (strftime('%m-%d', 'now') < strftime('%m-%d', p.date_of_birth))
           ) BETWEEN 40 AND 59 THEN '40-59'
           ELSE '60+'
       END AS age_band,
       p.gender,
       p.city,
       p.blood_type
FROM patients p
JOIN patient_pseudonyms pp ON pp.patient_id = p.patient_id;

-- 4. Researcher role view (mirrors anonymized v_research_patients)
DROP VIEW IF EXISTS v_role_researcher;
CREATE VIEW v_role_researcher AS
SELECT pseudo_id, age_band, gender, city, blood_type
FROM v_research_patients;

-- ============================================================================
-- D2. Audit Log & Triggers on patients (UPDATE and DELETE)
-- ============================================================================
CREATE TABLE IF NOT EXISTS audit_log (
    audit_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    table_name TEXT    NOT NULL,
    record_id  INTEGER NOT NULL,
    action     TEXT    NOT NULL CHECK (action IN ('UPDATE', 'DELETE')),
    old_values TEXT,
    new_values TEXT,
    changed_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

DROP TRIGGER IF EXISTS trg_patients_audit_update;
CREATE TRIGGER trg_patients_audit_update
AFTER UPDATE ON patients
FOR EACH ROW
BEGIN
    INSERT INTO audit_log (table_name, record_id, action, old_values, new_values, changed_at)
    VALUES (
        'patients',
        OLD.patient_id,
        'UPDATE',
        json_object(
            'national_id', OLD.national_id,
            'first_name', OLD.first_name,
            'last_name', OLD.last_name,
            'date_of_birth', OLD.date_of_birth,
            'gender', OLD.gender,
            'phone', OLD.phone,
            'city', OLD.city,
            'blood_type', OLD.blood_type
        ),
        json_object(
            'national_id', NEW.national_id,
            'first_name', NEW.first_name,
            'last_name', NEW.last_name,
            'date_of_birth', NEW.date_of_birth,
            'gender', NEW.gender,
            'phone', NEW.phone,
            'city', NEW.city,
            'blood_type', NEW.blood_type
        ),
        datetime('now')
    );
END;

DROP TRIGGER IF EXISTS trg_patients_audit_delete;
CREATE TRIGGER trg_patients_audit_delete
AFTER DELETE ON patients
FOR EACH ROW
BEGIN
    INSERT INTO audit_log (table_name, record_id, action, old_values, new_values, changed_at)
    VALUES (
        'patients',
        OLD.patient_id,
        'DELETE',
        json_object(
            'national_id', OLD.national_id,
            'first_name', OLD.first_name,
            'last_name', OLD.last_name,
            'date_of_birth', OLD.date_of_birth,
            'gender', OLD.gender,
            'phone', OLD.phone,
            'city', OLD.city,
            'blood_type', OLD.blood_type
        ),
        NULL,
        datetime('now')
    );
END;

-- ============================================================================
-- Demonstration of D1 Views, D2 Audit Triggers (UPDATE + DELETE), and D3
-- ============================================================================
-- Insert a temporary synthetic patient for safe audit demonstration
INSERT INTO patients (patient_id, national_id, first_name, last_name, date_of_birth, gender, phone, city, blood_type)
VALUES (999, '29901010209999', 'Audit', 'TestUser', '1999-01-01', 'M', '+201099999999', 'Alexandria', 'O+');

-- 1) Demonstrate UPDATE trigger (e.g., changing phone number and city)
UPDATE patients
SET phone = '+201088888888', city = 'Cairo'
WHERE patient_id = 999;

-- 2) Demonstrate DELETE trigger
DELETE FROM patients
WHERE patient_id = 999;

-- Inspect audit_log entries
SELECT audit_id, table_name, record_id, action, old_values, new_values, changed_at
FROM audit_log
ORDER BY audit_id DESC
LIMIT 5;

-- Sample outputs from each role view
SELECT * FROM v_role_reception LIMIT 5;
SELECT * FROM v_role_doctor LIMIT 5;
SELECT * FROM v_role_accounting LIMIT 5;
SELECT * FROM v_research_patients LIMIT 5;
