-- Day 02: database script for the Student Management application
-- Run this in MySQL Workbench if you want to create everything by hand.
-- (The application also creates the table automatically with ddl-auto=update.)

CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    student_id   BIGINT       NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(255) NOT NULL,
    department   VARCHAR(255),
    email        VARCHAR(255),
    marks        DOUBLE       NOT NULL,
    PRIMARY KEY (student_id)
);

INSERT INTO students (student_name, department, email, marks) VALUES
 ('Rajiya Patan', 'CSE', 'rajiya@example.com', 88.5),
 ('Ravi Kumar',   'ECE', 'ravi@example.com',   76.0),
 ('Sneha Reddy',  'CSE', 'sneha@example.com',  92.0),
 ('Arjun Rao',    'IT',  'arjun@example.com',  64.5),
 ('Meena Iyer',   'ECE', 'meena@example.com',  81.0);

-- Exercise 3: verify the records
SELECT * FROM students;
SELECT * FROM students WHERE department = 'CSE';
SELECT * FROM students WHERE marks > 80;
