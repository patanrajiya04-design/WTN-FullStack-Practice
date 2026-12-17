-- Day 07: the monolith uses ONE database, and tables are linked with real FOREIGN KEYS.
-- Run in MySQL Workbench if you want to create everything by hand; the app also creates the tables itself.

CREATE DATABASE IF NOT EXISTS monolithdb;
USE monolithdb;

CREATE TABLE IF NOT EXISTS `departments` (
  `department_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`department_id`),
  UNIQUE KEY `UKj6cwks7xecs5jov19ro8ge3qk` (`name`)
);

CREATE TABLE IF NOT EXISTS `courses` (
  `course_id` bigint NOT NULL AUTO_INCREMENT,
  `credits` int NOT NULL,
  `title` varchar(255) NOT NULL,
  PRIMARY KEY (`course_id`),
  UNIQUE KEY `UKpag0ngrmsyx23ii8bnu9k0438` (`title`),
  CONSTRAINT `courses_chk_1` CHECK (((`credits` >= 1) and (`credits` <= 10)))
);

CREATE TABLE IF NOT EXISTS `students` (
  `student_id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `department_id` bigint DEFAULT NULL,
  PRIMARY KEY (`student_id`),
  UNIQUE KEY `UKe2rndfrsx22acpq2ty1caeuyw` (`email`),
  KEY `FKalgc33nsolpmegw14o3h6g6rr` (`department_id`),
  CONSTRAINT `FKalgc33nsolpmegw14o3h6g6rr` FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`)
);

CREATE TABLE IF NOT EXISTS `marks` (
  `marks_id` bigint NOT NULL AUTO_INCREMENT,
  `score` double NOT NULL,
  `course_id` bigint NOT NULL,
  `student_id` bigint NOT NULL,
  PRIMARY KEY (`marks_id`),
  UNIQUE KEY `UKqqijot5i2rmwvi1oqns8vqb8e` (`student_id`,`course_id`),
  KEY `FKqmibkydr77dcr0r32lo91regw` (`course_id`),
  CONSTRAINT `FK6o5buy4g7i65v20hjy9inwn05` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`),
  CONSTRAINT `FKqmibkydr77dcr0r32lo91regw` FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`)
);

INSERT INTO departments (name) VALUES ('CSE'), ('ECE');
INSERT INTO courses (title, credits) VALUES ('Java Programming', 4), ('Database Systems', 3), ('Web Development', 3);
INSERT INTO students (student_name, email, department_id) VALUES
 ('Rajiya Patan', 'rajiya@example.com', 1), ('Ravi Kumar', 'ravi@example.com', 2), ('Sneha Reddy', 'sneha@example.com', 1);
INSERT INTO marks (student_id, course_id, score) VALUES (1, 1, 92.0), (1, 2, 85.5), (2, 3, 71.0);

-- verification: ONE query joins all four modules (possible only because they share one database)
SELECT s.student_name, d.name AS department, c.title AS course, m.score
FROM marks m
JOIN students s    ON s.student_id = m.student_id
JOIN departments d ON d.department_id = s.department_id
JOIN courses c     ON c.course_id = m.course_id;
