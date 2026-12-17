<p align="center"><img src="docs/banner.svg" alt="Day 02 - Spring Data JPA and MySQL" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Data-JPA-6DB33F?style=flat-square" alt="JPA">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/Tests-3%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 02 · Spring Data JPA and Database Connectivity

**The Day-01 Student API now saves its data permanently in a MySQL database called `studentdb`.**

## Table of contents
1. [What is new compared with Day 01?](#what-is-new-compared-with-day-01)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Show the data in MySQL](#show-the-data-in-mysql)
5. [API reference](#api-reference)
6. [Project layout](#project-layout)
7. [Concepts explained simply](#concepts-explained-simply)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new compared with Day 01?

On Day 01 the students lived in a Java list and vanished when the app stopped. Now the app is split into three layers and talks to MySQL.

```mermaid
flowchart LR
    C["Postman"] --> CT["StudentController<br/>HTTP layer"]
    CT --> S["StudentService<br/>business logic"]
    S --> R["StudentRepository<br/>JpaRepository"]
    R -- "Hibernate writes the SQL" --> DB[("MySQL<br/>studentdb.students")]
```

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Create database `studentdb` | created automatically (`createDatabaseIfNotExist=true`), or run [`database/studentdb.sql`](database/studentdb.sql) |
| 1 | Configure `application.properties` | [`application.properties`](src/main/resources/application.properties) |
| 1 | `Student` entity | [`Student.java`](src/main/java/com/wipro/student/model/Student.java) |
| 1 | `StudentRepository extends JpaRepository` | [`StudentRepository.java`](src/main/java/com/wipro/student/repository/StudentRepository.java) |
| 1 | `save()`, `findAll()`, `findById()`, `deleteById()` | used in [`StudentService.java`](src/main/java/com/wipro/student/service/StudentService.java) |
| 2 | `findByDepartment()`, `findByStudentName()`, `findByMarksGreaterThan()` | the repository, plus endpoints in the controller |
| 3 | Verify the records in MySQL | [Show the data in MySQL](#show-the-data-in-mysql) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**, which covers Windows and Mac.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-02-Spring-Data-JPA
```

### 3. Put your MySQL password in the project
Open `src/main/resources/application.properties` and change this line to your own root password:
```properties
spring.datasource.password=root
```

### 4. Start the application
**Windows:**
```bash
mvnw.cmd spring-boot:run
```
**Mac / Linux:**
```bash
./mvnw spring-boot:run
```
Wait for `Started StudentApplication`. The first start creates the database, the `students` table and five sample rows. Because `show-sql` is on, you will see the SQL in the console.

### 5. Try it
Open <http://localhost:8080/students>. Then import the Postman collection from [`postman/`](postman/Day-02-Student-JPA.postman_collection.json).

### Run the tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
The tests use a temporary in-memory database (H2), so they work even when MySQL is off. Expected: `Tests run: 3, Failures: 0`.

## Show the data in MySQL

Open **MySQL Workbench**, connect, open a query tab and run:

```sql
USE studentdb;
SELECT * FROM students;
```

**Actual result after the first start:**

| student_id | department | email | marks | student_name |
|---|---|---|---|---|
| 1 | CSE | rajiya@example.com | 88.5 | Rajiya Patan |
| 2 | ECE | ravi@example.com | 76 | Ravi Kumar |
| 3 | CSE | sneha@example.com | 92 | Sneha Reddy |
| 4 | IT | arjun@example.com | 64.5 | Arjun Rao |
| 5 | ECE | meena@example.com | 81 | Meena Iyer |

Call `POST /students` in Postman, then run `SELECT * FROM students;` again: the new row appears. Do the same for PUT and DELETE to show the table changing.

## API reference

| Method | URL | What it does |
|---|---|---|
| GET | `/students` | all students (`findAll`) |
| GET | `/students/{id}` | one student (`findById`), `404` if missing |
| POST | `/students` | create (`save`), `201` |
| PUT | `/students/{id}` | update (`save` on existing row), `404` if missing |
| DELETE | `/students/{id}` | delete (`deleteById`), `204` |
| GET | `/students/department/{department}` | `findByDepartment` |
| GET | `/students/name/{name}` | `findByStudentName` |
| GET | `/students/marks-above/{marks}` | `findByMarksGreaterThan` |

Example: `GET /students/marks-above/80` returns Rajiya (88.5), Sneha (92) and Meena (81).

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| Students of one department | Students above 80 marks |
|---|---|
| ![Students of one department](screenshots/01-students-by-department.jpg) | ![Students above 80 marks](screenshots/02-students-marks-above-80.jpg) |
| `GET /students/department/CSE` | `GET /students/marks-above/80` |

*(Captured with the app on port 18090 because 8080 was busy on the development machine. On your computer use port 8080.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Project layout

```text
Day-02-Spring-Data-JPA/
├── pom.xml
├── database/studentdb.sql          create table, sample rows, verify queries
├── postman/                        Postman collection
├── src/main/java/com/wipro/student/
│   ├── StudentApplication.java
│   ├── DataLoader.java             adds sample rows when the table is empty
│   ├── model/Student.java          @Entity
│   ├── repository/StudentRepository.java
│   ├── service/StudentService.java
│   └── controller/StudentController.java
├── src/main/resources/application.properties   MySQL settings
└── src/test/...                    repository tests (H2)
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **JPA** | A Java standard for mapping objects to database rows, so we write Java instead of SQL. |
| **Hibernate** | The library that implements JPA and generates the SQL. |
| **Spring Data JPA** | Spring's layer on top: we only write an interface and it provides the code. |
| **`@Entity`** | This class is a database table. |
| **`@Id` + `@GeneratedValue(IDENTITY)`** | The primary key, filled in by MySQL `AUTO_INCREMENT`. |
| **`JpaRepository<Student, Long>`** | Ready-made CRUD methods for `Student` whose id type is `Long`. |
| **Derived query** | A method such as `findByDepartment` is turned into `WHERE department = ?` from its name. |
| **`ddl-auto=update`** | Hibernate creates or alters the table to match the entity, and keeps old data. |
| **Service layer** | Holds the logic, so the controller only deals with HTTP. |

## Questions your teacher may ask

**What is the difference between `save()` for a new and an existing student?** If the id is null (or not found) JPA runs an `INSERT`; if the row exists it runs an `UPDATE`.

**What does `JpaRepository` give you?** CRUD, paging and sorting methods without writing any implementation.

**What is `ddl-auto`?** It tells Hibernate what to do with the schema: `none`, `validate`, `update`, `create`, `create-drop`.

**Why did you add a service layer?** To separate HTTP handling from business logic, which makes each easier to test and change.

**How does `findByMarksGreaterThan(60)` work without any SQL?** Spring Data reads the method name, splits it into `findBy` + `Marks` + `GreaterThan`, and builds `WHERE marks > 60`.

**Where is the database URL configured?** In `application.properties` under `spring.datasource.url`.
