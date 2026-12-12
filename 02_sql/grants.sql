-- ============================================================================
-- MediTrack Role-Based Access Control (PostgreSQL Syntax for db-fiddle.com)
-- Author: Anas AbdElSalam, 202302913 (Member C - Security & Integration Lead)
-- Note: SQLite does not support CREATE ROLE / GRANT / REVOKE.
--       Run this script in PostgreSQL 15+ (e.g., on https://www.db-fiddle.com/).
-- ============================================================================

-- Minimal PostgreSQL tables & views matching the MediTrack schema
CREATE TABLE departments (
    department_id SERIAL PRIMARY KEY,
    name          TEXT NOT NULL UNIQUE,
    visit_fee     NUMERIC(10,2) NOT NULL CHECK (visit_fee > 0)
);

CREATE TABLE doctors (
    doctor_id     SERIAL PRIMARY KEY,
    first_name    TEXT NOT NULL,
    last_name     TEXT NOT NULL,
    specialty     TEXT NOT NULL,
    department_id INT NOT NULL REFERENCES departments(department_id)
);

CREATE TABLE patients (
    patient_id    SERIAL PRIMARY KEY,
    national_id   CHAR(14) NOT NULL UNIQUE,
    first_name    TEXT NOT NULL,
    last_name     TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    gender        CHAR(1) NOT NULL,
    phone         TEXT NOT NULL UNIQUE,
    city          TEXT NOT NULL,
    blood_type    TEXT NOT NULL
);

CREATE TABLE appointments (
    appointment_id       SERIAL PRIMARY KEY,
    patient_id           INT NOT NULL REFERENCES patients(patient_id),
    doctor_id            INT NOT NULL REFERENCES doctors(doctor_id),
    appointment_datetime TIMESTAMP NOT NULL,
    status               TEXT NOT NULL,
    reason               TEXT,
    UNIQUE (doctor_id, appointment_datetime)
);

CREATE TABLE medications (
    medication_id SERIAL PRIMARY KEY,
    name          TEXT NOT NULL UNIQUE,
    unit_price    NUMERIC(10,2) NOT NULL
);

CREATE TABLE prescriptions (
    prescription_id SERIAL PRIMARY KEY,
    appointment_id  INT NOT NULL REFERENCES appointments(appointment_id),
    medication_id   INT NOT NULL REFERENCES medications(medication_id),
    dosage          TEXT NOT NULL,
    duration_days   INT NOT NULL
);

CREATE TABLE bills (
    bill_id        SERIAL PRIMARY KEY,
    appointment_id INT NOT NULL UNIQUE REFERENCES appointments(appointment_id),
    amount         NUMERIC(10,2) NOT NULL,
    status         TEXT NOT NULL DEFAULT 'Unpaid'
);

CREATE TABLE payments (
    payment_id     SERIAL PRIMARY KEY,
    bill_id        INT NOT NULL REFERENCES bills(bill_id),
    amount         NUMERIC(10,2) NOT NULL,
    payment_method TEXT NOT NULL,
    paid_at        TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Views enforcing least privilege per role
CREATE VIEW v_role_reception AS
SELECT a.appointment_id, a.appointment_datetime, a.status,
       p.patient_id, p.first_name || ' ' || p.last_name AS patient_name, p.phone,
       d.first_name || ' ' || d.last_name AS doctor_name, dep.name AS department_name
FROM appointments a
JOIN patients p ON p.patient_id = a.patient_id
JOIN doctors d ON d.doctor_id = a.doctor_id
JOIN departments dep ON dep.department_id = d.department_id;

CREATE VIEW v_role_accounting AS
SELECT b.bill_id, b.appointment_id, p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       b.amount AS bill_amount, b.status AS bill_status,
       pay.payment_id, pay.amount AS payment_amount, pay.payment_method, pay.paid_at
FROM bills b
JOIN appointments a ON a.appointment_id = b.appointment_id
JOIN patients p ON p.patient_id = a.patient_id
LEFT JOIN payments pay ON pay.bill_id = b.bill_id;

CREATE VIEW v_research_patients AS
SELECT md5(patient_id::text || 'meditrack_secret_salt_2026') AS pseudo_id,
       CASE
           WHEN DATE_PART('year', AGE(date_of_birth)) < 18 THEN '0-17'
           WHEN DATE_PART('year', AGE(date_of_birth)) < 40 THEN '18-39'
           WHEN DATE_PART('year', AGE(date_of_birth)) < 60 THEN '40-59'
           ELSE '60+'
       END AS age_band,
       gender, city, blood_type
FROM patients;

-- ============================================================================
-- Role & User Creation + Least-Privilege Grants
-- ============================================================================
CREATE ROLE role_reception;
CREATE ROLE role_doctor;
CREATE ROLE role_accounting;
CREATE ROLE role_researcher;

-- Revoke default public privileges
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;

-- Reception: read schedule view, book/cancel appointments, update patient contact
GRANT SELECT ON v_role_reception TO role_reception;
GRANT SELECT (patient_id, first_name, last_name, phone, city),
      INSERT, UPDATE (phone, city) ON patients TO role_reception;
GRANT SELECT (appointment_id, patient_id, doctor_id, appointment_datetime, status),
      INSERT, UPDATE (status, appointment_datetime) ON appointments TO role_reception;
-- Explicitly ensure Reception cannot access financial tables
REVOKE ALL ON bills, payments FROM role_reception;

-- Doctor: view patients & appointments, write prescriptions (no bills/payments)
GRANT SELECT ON patients, appointments, medications TO role_doctor;
GRANT SELECT, INSERT, UPDATE ON prescriptions TO role_doctor;
REVOKE ALL ON bills, payments FROM role_doctor;

-- Accounting: view bills/payments & record payments (no prescriptions/clinical notes)
GRANT SELECT ON v_role_accounting, bills TO role_accounting;
GRANT UPDATE (status) ON bills TO role_accounting;
GRANT SELECT, INSERT ON payments TO role_accounting;
REVOKE ALL ON prescriptions, medications FROM role_accounting;

-- Researcher: anonymized view only (no base tables)
GRANT SELECT ON v_research_patients TO role_researcher;
REVOKE ALL ON patients, appointments, bills, payments, prescriptions FROM role_researcher;

-- Create staff user accounts and assign roles
CREATE USER reception_user WITH PASSWORD 'StrongRecPass!2026';
CREATE USER doctor_user    WITH PASSWORD 'StrongDocPass!2026';
CREATE USER account_user   WITH PASSWORD 'StrongAccPass!2026';
CREATE USER research_user  WITH PASSWORD 'StrongResPass!2026';

GRANT role_reception  TO reception_user;
GRANT role_doctor     TO doctor_user;
GRANT role_accounting TO account_user;
GRANT role_researcher TO research_user;
