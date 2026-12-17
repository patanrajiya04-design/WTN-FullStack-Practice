-- Run these in MySQL Workbench to SHOW THE DATA to your teacher.
-- (Tables are created by the services; the practice logins are created at the first start.)

USE studentdb;
SELECT * FROM students;
SELECT * FROM student_courses;
SELECT id, username, role, student_id, LEFT(password_hash, 20) AS password_hash_start FROM app_users;  -- BCrypt, not plain text
SELECT * FROM notifications ORDER BY created_at DESC;                                                    -- written from Kafka events

USE coursedb;
SELECT * FROM courses;

USE marksdb;
SELECT * FROM marks;
SELECT * FROM registered_students;                                                                       -- written from the student-events topic
