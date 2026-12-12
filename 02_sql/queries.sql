-- ============================================================================
-- MediTrack Required SQL Queries (Q1 - Q15)
-- Cross-training rule: Every member authored >= 3 SQL queries.
--   Mostafa Nasr, 202302659 (Member A): Q1, Q2, Q3, Q4, Q5, Q10, Q11, Q14, Q15
--   Ahmed Ashraf, 202300625 (Member B): Q6, Q7, Q8
--   Anas AbdElSalam, 202302913 (Member C): Q9, Q12, Q13
-- ============================================================================

PRAGMA foreign_keys = ON;
.headers on
.mode column

-- Q1 | Author: Mostafa Nasr (202302659)
-- List all patients living in Alexandria, sorted by last name then first name.
SELECT patient_id, first_name, last_name, phone, blood_type, city
FROM patients
WHERE city = 'Alexandria'
ORDER BY last_name ASC, first_name ASC;

-- Q2 | Author: Mostafa Nasr (202302659)
-- Count patients per blood type, most common first.
SELECT blood_type, COUNT(*) AS patient_count
FROM patients
GROUP BY blood_type
ORDER BY patient_count DESC, blood_type ASC;

-- Q3 | Author: Mostafa Nasr (202302659)
-- List every doctor with their specialty and department name.
SELECT d.doctor_id,
       d.first_name || ' ' || d.last_name AS doctor_name,
       d.specialty,
       dep.name AS department_name,
       dep.visit_fee
FROM doctors d
JOIN departments dep ON d.department_id = dep.department_id
ORDER BY dep.name, d.last_name;

-- Q4 | Author: Mostafa Nasr (202302659)
-- Show all appointments within a one-month range (November 2026), with patient name,
-- doctor name, and status, in chronological order.
SELECT a.appointment_id,
       a.appointment_datetime,
       p.first_name || ' ' || p.last_name AS patient_name,
       d.first_name || ' ' || d.last_name AS doctor_name,
       a.status
FROM appointments a
JOIN patients p ON a.patient_id = p.patient_id
JOIN doctors d ON a.doctor_id = d.doctor_id
WHERE a.appointment_datetime >= '2026-11-01 00:00'
  AND a.appointment_datetime <= '2026-11-30 23:59'
ORDER BY a.appointment_datetime ASC;

-- Q5 | Author: Mostafa Nasr (202302659)
-- Number of completed visits per doctor. Doctors with zero completed visits must still appear.
SELECT d.doctor_id,
       d.first_name || ' ' || d.last_name AS doctor_name,
       dep.name AS department_name,
       COUNT(a.appointment_id) AS completed_visits
FROM doctors d
JOIN departments dep ON d.department_id = dep.department_id
LEFT JOIN appointments a
       ON a.doctor_id = d.doctor_id AND a.status = 'Completed'
GROUP BY d.doctor_id, d.first_name, d.last_name, dep.name
ORDER BY completed_visits DESC, d.doctor_id ASC;

-- Q6 | Author: Ahmed Ashraf (202300625)
-- Departments with more than N appointments (any status). N = 10 excludes Orthopedics.
SELECT dep.department_id,
       dep.name AS department_name,
       COUNT(a.appointment_id) AS total_appointments
FROM departments dep
JOIN doctors d ON d.department_id = dep.department_id
LEFT JOIN appointments a ON a.doctor_id = d.doctor_id
GROUP BY dep.department_id, dep.name
HAVING COUNT(a.appointment_id) > 10
ORDER BY total_appointments DESC;

-- Q7 | Author: Ahmed Ashraf (202300625)
-- Patients who have never had an appointment.
SELECT p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       p.phone,
       p.city
FROM patients p
LEFT JOIN appointments a ON a.patient_id = p.patient_id
WHERE a.appointment_id IS NULL
ORDER BY p.patient_id;

-- Q8 | Author: Ahmed Ashraf (202300625)
-- Total revenue actually collected (from payments) per department, including departments with zero revenue.
SELECT dep.department_id,
       dep.name AS department_name,
       ROUND(COALESCE(SUM(pay.amount), 0.0), 2) AS total_collected_revenue
FROM departments dep
LEFT JOIN doctors d ON d.department_id = dep.department_id
LEFT JOIN appointments a ON a.doctor_id = d.doctor_id
LEFT JOIN bills b ON b.appointment_id = a.appointment_id
LEFT JOIN payments pay ON pay.bill_id = b.bill_id
GROUP BY dep.department_id, dep.name
ORDER BY total_collected_revenue DESC;

-- Q9 | Author: Anas AbdElSalam (202302913)
-- Top 3 most prescribed medications.
SELECT m.medication_id,
       m.name AS medication_name,
       m.generic_name,
       COUNT(pr.prescription_id) AS times_prescribed
FROM medications m
JOIN prescriptions pr ON pr.medication_id = m.medication_id
GROUP BY m.medication_id, m.name, m.generic_name
ORDER BY times_prescribed DESC, m.name ASC
LIMIT 3;

-- Q10 | Author: Mostafa Nasr (202302659)
-- Patients aged 60 or older, showing their calculated age.
SELECT patient_id,
       first_name || ' ' || last_name AS patient_name,
       date_of_birth,
       (CAST(strftime('%Y', 'now') AS INTEGER) - CAST(strftime('%Y', date_of_birth) AS INTEGER))
       - (strftime('%m-%d', 'now') < strftime('%m-%d', date_of_birth)) AS age_years,
       city
FROM patients
WHERE (
    (CAST(strftime('%Y', 'now') AS INTEGER) - CAST(strftime('%Y', date_of_birth) AS INTEGER))
    - (strftime('%m-%d', 'now') < strftime('%m-%d', date_of_birth))
) >= 60
ORDER BY age_years DESC, last_name ASC;

-- Q11 | Author: Mostafa Nasr (202302659)
-- Doctors whose total number of appointments is above the average per doctor (subquery).
SELECT d.doctor_id,
       d.first_name || ' ' || d.last_name AS doctor_name,
       dep.name AS department_name,
       COUNT(a.appointment_id) AS total_appointments
FROM doctors d
JOIN departments dep ON d.department_id = dep.department_id
LEFT JOIN appointments a ON a.doctor_id = d.doctor_id
GROUP BY d.doctor_id, d.first_name, d.last_name, dep.name
HAVING COUNT(a.appointment_id) > (
    SELECT AVG(appt_cnt)
    FROM (
        SELECT COUNT(a2.appointment_id) AS appt_cnt
        FROM doctors d2
        LEFT JOIN appointments a2 ON a2.doctor_id = d2.doctor_id
        GROUP BY d2.doctor_id
    )
)
ORDER BY total_appointments DESC;

-- Q12 | Author: Anas AbdElSalam (202302913)
-- Patients with unpaid bills: number of unpaid bills and total outstanding amount.
SELECT p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       COUNT(b.bill_id) AS unpaid_bills_count,
       ROUND(SUM(b.amount), 2) AS total_outstanding
FROM patients p
JOIN appointments a ON a.patient_id = p.patient_id
JOIN bills b ON b.appointment_id = a.appointment_id
WHERE b.status = 'Unpaid'
GROUP BY p.patient_id, p.first_name, p.last_name
ORDER BY total_outstanding DESC, unpaid_bills_count DESC;

-- Q13 | Author: Anas AbdElSalam (202302913)
-- Patients with 2 or more no-shows, with their no-show percentage (use CASE).
SELECT p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       COUNT(a.appointment_id) AS total_appointments,
       SUM(CASE WHEN a.status = 'No-Show' THEN 1 ELSE 0 END) AS no_show_count,
       ROUND(
           100.0 * SUM(CASE WHEN a.status = 'No-Show' THEN 1 ELSE 0 END)
           / COUNT(a.appointment_id),
           2
       ) AS no_show_pct
FROM patients p
JOIN appointments a ON a.patient_id = p.patient_id
GROUP BY p.patient_id, p.first_name, p.last_name
HAVING SUM(CASE WHEN a.status = 'No-Show' THEN 1 ELSE 0 END) >= 2
ORDER BY no_show_pct DESC, no_show_count DESC;

-- Q14 | Author: Mostafa Nasr (202302659)
-- Rank doctors within each department by completed visits (window function).
SELECT dep.name AS department_name,
       d.first_name || ' ' || d.last_name AS doctor_name,
       COUNT(a.appointment_id) AS completed_visits,
       DENSE_RANK() OVER (
           PARTITION BY dep.department_id
           ORDER BY COUNT(a.appointment_id) DESC
       ) AS dept_rank
FROM doctors d
JOIN departments dep ON d.department_id = dep.department_id
LEFT JOIN appointments a
       ON a.doctor_id = d.doctor_id AND a.status = 'Completed'
GROUP BY dep.department_id, dep.name, d.doctor_id, d.first_name, d.last_name
ORDER BY dep.name ASC, dept_rank ASC;

-- Q15 | Author: Mostafa Nasr (202302659)
-- Create view v_patient_summary (patient, total visits, last visit, total billed, total paid) and query it.
DROP VIEW IF EXISTS v_patient_summary;

CREATE VIEW v_patient_summary AS
WITH bill_totals AS (
    SELECT a.patient_id,
           ROUND(COALESCE(SUM(b.amount), 0.0), 2) AS total_billed
    FROM appointments a
    JOIN bills b ON b.appointment_id = a.appointment_id
    GROUP BY a.patient_id
),
payment_totals AS (
    SELECT a.patient_id,
           ROUND(COALESCE(SUM(pay.amount), 0.0), 2) AS total_paid
    FROM appointments a
    JOIN bills b ON b.appointment_id = a.appointment_id
    JOIN payments pay ON pay.bill_id = b.bill_id
    GROUP BY a.patient_id
)
SELECT p.patient_id,
       p.first_name || ' ' || p.last_name AS patient_name,
       COUNT(CASE WHEN a.status = 'Completed' THEN 1 END) AS total_visits,
       MAX(CASE WHEN a.status = 'Completed' THEN a.appointment_datetime END) AS last_visit,
       COALESCE(bt.total_billed, 0.0) AS total_billed,
       COALESCE(pt.total_paid, 0.0) AS total_paid
FROM patients p
LEFT JOIN appointments a ON a.patient_id = p.patient_id
LEFT JOIN bill_totals bt ON bt.patient_id = p.patient_id
LEFT JOIN payment_totals pt ON pt.patient_id = p.patient_id
GROUP BY p.patient_id, p.first_name, p.last_name, bt.total_billed, pt.total_paid;

SELECT *
FROM v_patient_summary
ORDER BY total_billed DESC, patient_id ASC
LIMIT 15;
