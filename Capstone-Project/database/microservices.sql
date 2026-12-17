-- Capstone database script: students + logins + notifications, courses, marks. Each service owns its OWN database.
-- Run in MySQL Workbench if you want to create everything by hand; the services also create their tables themselves.

-- ============ studentdb ============
CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS `students` (
  `student_id` bigint NOT NULL AUTO_INCREMENT,
  `department` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `UKe2rndfrsx22acpq2ty1caeuyw` (`email`)
);

CREATE TABLE IF NOT EXISTS `student_courses` (
  `student_id` bigint NOT NULL,
  `course_id` bigint DEFAULT NULL,
  KEY `FKwj1l0mta35u161acdl2tupoo` (`student_id`),
  CONSTRAINT `FKwj1l0mta35u161acdl2tupoo` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`)
);

INSERT INTO students (student_name, department, email) VALUES
 ('Rajiya Patan', 'CSE', 'rajiya@example.com'), ('Ravi Kumar', 'ECE', 'ravi@example.com'), ('Sneha Reddy', 'CSE', 'sneha@example.com');
INSERT INTO student_courses (student_id, course_id) VALUES (1, 1), (1, 2), (2, 3);   -- course ids only: courses live in coursedb

SELECT * FROM students;
SELECT * FROM student_courses;

CREATE TABLE IF NOT EXISTS `app_users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,   -- BCrypt hash, never the real password
  `role` varchar(20) NOT NULL,             -- ADMIN, FACULTY or STUDENT
  `student_id` bigint DEFAULT NULL,        -- only for STUDENT logins
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_app_users_username` (`username`)
);

CREATE TABLE IF NOT EXISTS `notifications` (
  `notification_id` bigint NOT NULL AUTO_INCREMENT,
  `student_id` bigint NOT NULL,
  `message` varchar(500) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  PRIMARY KEY (`notification_id`)
);

-- ============ coursedb ============
CREATE DATABASE IF NOT EXISTS coursedb;
USE coursedb;

CREATE TABLE IF NOT EXISTS `courses` (
  `course_id` bigint NOT NULL AUTO_INCREMENT,
  `credits` int NOT NULL,
  `faculty` varchar(255) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  PRIMARY KEY (`course_id`),
  UNIQUE KEY `UKpag0ngrmsyx23ii8bnu9k0438` (`title`),
  CONSTRAINT `courses_chk_1` CHECK (((`credits` >= 1) and (`credits` <= 10)))
);

INSERT INTO courses (title, credits, faculty) VALUES
 ('Java Programming', 4, 'Dr. Anand'), ('Database Systems', 3, 'Dr. Lakshmi'),
 ('Web Development', 3, 'Prof. Kiran'), ('Spring Boot Microservices', 4, 'Prof. Nisha');

SELECT * FROM courses;

-- ============ marksdb ============
CREATE DATABASE IF NOT EXISTS marksdb;
USE marksdb;

CREATE TABLE IF NOT EXISTS `marks` (
  `marks_id` bigint NOT NULL AUTO_INCREMENT,
  `course_id` bigint NOT NULL,
  `score` double NOT NULL,
  `student_id` bigint NOT NULL,
  PRIMARY KEY (`marks_id`),
  UNIQUE KEY `UKqqijot5i2rmwvi1oqns8vqb8e` (`student_id`,`course_id`)
);

CREATE TABLE IF NOT EXISTS `registered_students` (
  `student_id` bigint NOT NULL,
  `department` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `received_at` datetime(6) DEFAULT NULL,
  `student_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`student_id`)
);

INSERT INTO marks (student_id, course_id, score) VALUES (1, 1, 92.0), (1, 2, 85.5), (2, 3, 71.0);   -- ids only: no foreign keys across services

SELECT * FROM marks;
SELECT * FROM registered_students;   -- filled by the Kafka consumer (Day 12)
