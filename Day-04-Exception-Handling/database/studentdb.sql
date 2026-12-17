-- Day 04: database script. Same tables as Day 03, plus a UNIQUE constraint on students.email
-- (that is what stops duplicate students at the database level).
-- Run in MySQL Workbench if you want to create everything by hand. The app also creates the tables itself.

CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

-- tables (parents first, so the foreign keys can be created)
CREATE TABLE IF NOT EXISTS `addresses` (
  `address_id` bigint NOT NULL AUTO_INCREMENT,
  `city` varchar(255) DEFAULT NULL,
  `pincode` varchar(255) DEFAULT NULL,
  `street` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`address_id`)
);

CREATE TABLE IF NOT EXISTS `courses` (
  `course_id` bigint NOT NULL AUTO_INCREMENT,
  `credits` int NOT NULL,
  `title` varchar(255) NOT NULL,
  PRIMARY KEY (`course_id`)
);

CREATE TABLE IF NOT EXISTS `departments` (
  `department_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`department_id`),
  UNIQUE KEY `UKj6cwks7xecs5jov19ro8ge3qk` (`name`)
);

CREATE TABLE IF NOT EXISTS `students` (
  `student_id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `marks` double NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `address_id` bigint DEFAULT NULL,
  `department_id` bigint DEFAULT NULL,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `UKe2rndfrsx22acpq2ty1caeuyw` (`email`),
  UNIQUE KEY `UKopab8dbthaah3udqf9l64u5d7` (`address_id`),
  KEY `FKalgc33nsolpmegw14o3h6g6rr` (`department_id`),
  CONSTRAINT `FKalgc33nsolpmegw14o3h6g6rr` FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`),
  CONSTRAINT `FKefnng0g6wqmnmuo7tt0kumd5r` FOREIGN KEY (`address_id`) REFERENCES `addresses` (`address_id`)
);

CREATE TABLE IF NOT EXISTS `student_courses` (
  `student_id` bigint NOT NULL,
  `course_id` bigint NOT NULL,
  PRIMARY KEY (`student_id`,`course_id`),
  KEY `FKsfpq78oyrqua1h0obpl7ulc18` (`course_id`),
  CONSTRAINT `FKsfpq78oyrqua1h0obpl7ulc18` FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`),
  CONSTRAINT `FKwj1l0mta35u161acdl2tupoo` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`)
);

-- ---------- sample data ----------
INSERT INTO departments (name) VALUES ('CSE'), ('ECE'), ('IT');
INSERT INTO courses (title, credits) VALUES ('Java Programming', 4), ('Database Systems', 3), ('Web Development', 3);
INSERT INTO addresses (street, city, pincode) VALUES
 ('12 MG Road', 'Vijayawada', '520001'), ('4 Temple Street', 'Guntur', '522001'),
 ('8 Lake View', 'Hyderabad', '500001'), ('21 Park Lane', 'Vijayawada', '520002'),
 ('5 Beach Road', 'Visakhapatnam', '530001');
INSERT INTO students (student_name, email, marks, address_id, department_id) VALUES
 ('Rajiya Patan', 'rajiya@example.com', 88.5, 1, 1), ('Ravi Kumar', 'ravi@example.com', 76.0, 2, 2),
 ('Sneha Reddy', 'sneha@example.com', 92.0, 3, 1), ('Arjun Rao', 'arjun@example.com', 64.5, 4, 3),
 ('Meena Iyer', 'meena@example.com', 81.0, 5, 2);
INSERT INTO student_courses (student_id, course_id) VALUES (1,1),(1,2),(2,3),(3,1),(3,3),(4,2),(5,1);

-- ---------- verification queries ----------
SELECT * FROM students;
-- One-to-One: student with address
SELECT s.student_name, a.city FROM students s JOIN addresses a ON s.address_id = a.address_id;
-- One-to-Many: students per department
SELECT d.name, COUNT(*) AS students FROM departments d JOIN students s ON s.department_id = d.department_id GROUP BY d.name;
-- Many-to-Many: who takes which course
SELECT s.student_name, c.title FROM students s JOIN student_courses sc ON sc.student_id = s.student_id JOIN courses c ON c.course_id = sc.course_id;

