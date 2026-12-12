-- ============================================================================
-- MediTrack Transactions (Part A5: T1 and T2)
-- Author: Mostafa Nasr, 202302659 (Member A - SQL Architect)
-- ============================================================================

PRAGMA foreign_keys = ON;
.headers on
.mode column

-- ----------------------------------------------------------------------------
-- T1 (Part 1 - Success): Book an appointment and create its Unpaid bill
-- atomically (amount = department's visit_fee).
-- ----------------------------------------------------------------------------
BEGIN TRANSACTION;

INSERT INTO appointments (patient_id, doctor_id, appointment_datetime, status, reason)
VALUES (53, 1, '2027-02-10 10:00', 'Scheduled', 'Initial cardiology checkup');

INSERT INTO bills (appointment_id, amount, status)
VALUES (
    last_insert_rowid(),
    (SELECT dep.visit_fee
     FROM doctors d
     JOIN departments dep ON d.department_id = dep.department_id
     WHERE d.doctor_id = 1),
    'Unpaid'
);

COMMIT;

-- Verify T1 committed both appointment and bill
SELECT a.appointment_id, a.patient_id, a.doctor_id, a.appointment_datetime, a.status,
       b.bill_id, b.amount, b.status AS bill_status
FROM appointments a
JOIN bills b ON b.appointment_id = a.appointment_id
WHERE a.doctor_id = 1 AND a.appointment_datetime = '2027-02-10 10:00';

-- ----------------------------------------------------------------------------
-- T1 (Part 2 - Conflict & ROLLBACK):
-- Try to book a different patient (54) with the SAME doctor (1) at the SAME time
-- ('2027-02-10 10:00'). Using INSERT OR ROLLBACK triggers an immediate full
-- transaction ROLLBACK on UNIQUE constraint violation, leaving no partial data.
-- ----------------------------------------------------------------------------
.bail off
BEGIN TRANSACTION;

-- Insert a harmless sibling action inside the same transaction to prove ROLLBACK undoes everything
INSERT INTO appointments (patient_id, doctor_id, appointment_datetime, status, reason)
VALUES (54, 2, '2027-02-10 11:00', 'Scheduled', 'Should be rolled back on conflict');

-- Conflicting booking for Doctor 1 at 2027-02-10 10:00 -> aborts & rolls back transaction
INSERT OR ROLLBACK INTO appointments (patient_id, doctor_id, appointment_datetime, status, reason)
VALUES (54, 1, '2027-02-10 10:00', 'Scheduled', 'Double-booking attempt');

-- Note: Because INSERT OR ROLLBACK already rolled back the transaction on error,
-- the sibling row (patient 54, doctor 2 at 11:00) was NOT committed.
SELECT COUNT(*) AS partial_rows_left_after_rollback
FROM appointments
WHERE patient_id = 54 AND appointment_datetime = '2027-02-10 11:00';

-- ----------------------------------------------------------------------------
-- T2: Pay a bill atomically.
-- Insert payment for Unpaid bill #83 and update its status to Paid in one transaction.
-- ----------------------------------------------------------------------------
SELECT bill_id, amount, status FROM bills WHERE bill_id = 83;

BEGIN TRANSACTION;

INSERT INTO payments (bill_id, amount, payment_method)
SELECT bill_id, amount, 'Card'
FROM bills
WHERE bill_id = 83 AND status = 'Unpaid';

UPDATE bills
SET status = 'Paid'
WHERE bill_id = 83 AND status = 'Unpaid';

COMMIT;

-- Verify T2 result
SELECT b.bill_id, b.amount AS bill_amount, b.status AS bill_status,
       p.payment_id, p.amount AS paid_amount, p.payment_method, p.paid_at
FROM bills b
JOIN payments p ON p.bill_id = b.bill_id
WHERE b.bill_id = 83;
