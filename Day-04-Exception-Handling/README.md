<p align="center"><img src="docs/banner.svg" alt="Day 04 - Exception Handling and Validation" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Bean%20Validation-Jakarta-blue?style=flat-square" alt="Validation">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/Tests-5%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 04 · Exception Handling and REST API Validation

**Instead of ugly stack traces, the Student API now answers every mistake with a clean JSON error and the right HTTP status code.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Error responses (real output)](#error-responses-real-output)
5. [Project layout](#project-layout)
6. [Concepts explained simply](#concepts-explained-simply)
7. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

```mermaid
flowchart LR
    C["Client"] --> V{"@Valid<br/>annotations ok?"}
    V -- "no" --> H
    V -- "yes" --> S["StudentService<br/>business rules"]
    S -- "rule broken:<br/>throw exception" --> H["GlobalExceptionHandler<br/>@ControllerAdvice"]
    S -- "ok" --> OK["200 / 201 / 204"]
    H --> E["Clean JSON error<br/>404 / 400 / 409 / 500"]
```

Controllers contain no `try/catch`. The service throws a custom exception, and **one** class turns it into a response.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | `StudentNotFoundException` | [`StudentNotFoundException.java`](src/main/java/com/wipro/student/exception/StudentNotFoundException.java) |
| 1 | `DuplicateStudentException` | [`DuplicateStudentException.java`](src/main/java/com/wipro/student/exception/DuplicateStudentException.java) |
| 1 | `InvalidMarksException` | [`InvalidMarksException.java`](src/main/java/com/wipro/student/exception/InvalidMarksException.java) |
| 2 | Global handling with `@ControllerAdvice` and `@ExceptionHandler` | [`GlobalExceptionHandler.java`](src/main/java/com/wipro/student/exception/GlobalExceptionHandler.java) |
| 3 | Name cannot be empty, email must be valid, marks between 0 and 100 | annotations in [`Student.java`](src/main/java/com/wipro/student/model/Student.java) |
| 3 | `@Valid` on the request | [`StudentController.java`](src/main/java/com/wipro/student/controller/StudentController.java) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. See the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-04-Exception-Handling
```

### 3. Put your MySQL password in the project
In `src/main/resources/application.properties` set `spring.datasource.password=` to your root password.

### 4. Start with a clean database
Email is now `UNIQUE`, so older data from earlier days can clash. In MySQL Workbench run once:
```sql
DROP DATABASE IF EXISTS studentdb;
```

### 5. Start the application
**Windows:** `mvnw.cmd spring-boot:run`  
**Mac / Linux:** `./mvnw spring-boot:run`

### 6. Test in Postman
Import [`postman/Day-04-Exception-Handling.postman_collection.json`](postman/Day-04-Exception-Handling.postman_collection.json) and press **Send** on each request. The name of each request tells you the status code to expect.

### Run the tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
Expected: `Tests run: 5, Failures: 0`.

### Show the data in MySQL
```sql
USE studentdb;
SELECT student_id, student_name, email, marks FROM students;
```
Try creating the same email twice in Postman: the first works, the second returns `409`, and the table still has only one row.

## Error responses (real output)

| Situation | Request | Status |
|---|---|---|
| Student does not exist | `GET /students/999` | **404 Not Found** |
| Empty name, bad email, marks 150 | `POST /students` | **400 Bad Request** |
| Email already used | `POST /students` | **409 Conflict** |
| Marks outside 0-100 (parameter) | `PATCH /students/1/marks?value=101` | **400 Bad Request** |
| Broken JSON body | `POST /students` with `{bad` | **400 Bad Request** |
| Text where a number is expected | `GET /students/abc` | **400 Bad Request** |
| Anything unexpected | - | **500 Internal Server Error** (safe message, no stack trace) |

**404** `GET /students/999`
```json
{"timestamp":"2026-12-17T18:41:03.090262","status":404,"error":"Not Found",
 "message":"Student not found with id 999","path":"/students/999","fieldErrors":null}
```

**400** `POST /students` with `{"studentName":"","email":"bad-email","marks":150}`
```json
{"timestamp":"2026-12-17T18:41:03.162263","status":400,"error":"Bad Request",
 "message":"Validation failed","path":"/students",
 "fieldErrors":{"marks":"Marks must be between 0 and 100",
                "studentName":"Student name cannot be empty",
                "email":"Email must be a valid email address"}}
```

**409** `POST /students` with an email that already exists
```json
{"status":409,"error":"Conflict",
 "message":"A student with email 'rajiya@example.com' already exists","path":"/students"}
```

**400** `PATCH /students/1/marks?value=101`
```json
{"status":400,"error":"Bad Request",
 "message":"Invalid marks 101.0. Marks must be between 0 and 100","path":"/students/1/marks"}
```

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| 404 with a clear message | 400 for a wrong id type |
|---|---|
| ![404 with a clear message](screenshots/01-404-student-not-found.jpg) | ![400 for a wrong id type](screenshots/02-400-invalid-id.jpg) |
| `GET /students/999` | `GET /students/abc` |

*(Captured with the app on port 18090 because 8080 was busy on the development machine. On your computer use port 8080.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Project layout

```text
Day-04-Exception-Handling/
├── database/studentdb.sql
├── postman/                          12 requests (success and every error)
└── src/main/java/com/wipro/student/
    ├── exception/
    │   ├── StudentNotFoundException.java
    │   ├── DuplicateStudentException.java
    │   ├── InvalidMarksException.java
    │   ├── CourseNotFoundException.java
    │   ├── ErrorResponse.java          the JSON shape of every error
    │   └── GlobalExceptionHandler.java @ControllerAdvice
    ├── model/Student.java              validation annotations
    ├── service/StudentService.java     throws the exceptions
    └── controller/StudentController.java   @Valid
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Custom exception** | Our own error class with a clear name, such as `StudentNotFoundException`. |
| **`RuntimeException`** | An unchecked exception: no `throws` clause needed. |
| **`@ControllerAdvice`** | A class that watches all controllers and handles their exceptions in one place. |
| **`@ExceptionHandler`** | Marks the method that handles one type of exception. |
| **`@NotBlank`** | The text cannot be null, empty, or only spaces. |
| **`@Email`** | The text must look like an email address. |
| **`@DecimalMin` / `@DecimalMax`** | A number must stay inside a range (0 to 100 here). |
| **`@Valid`** | Switches validation on for a request body. If it fails, Spring throws `MethodArgumentNotValidException`. |
| **HTTP 409 Conflict** | The request is fine but clashes with existing data (duplicate email). |

## Questions your teacher may ask

**Why use `@ControllerAdvice`?** It keeps error handling in one place. Without it every controller method would need its own `try/catch`.

**Difference between `@ControllerAdvice` and `@RestControllerAdvice`?** `@RestControllerAdvice` is `@ControllerAdvice` plus `@ResponseBody`, so the return values are written as JSON.

**Where is validation done in this project and where are the business rules?** Format rules (empty, email, range) are annotations on `Student`, checked by `@Valid`. Rules that need the database (duplicate email) are checked in the service.

**Why are the exceptions unchecked?** So the service methods stay clean, and the global handler translates them.

**What status code do you send for validation errors and why?** `400 Bad Request`, because the client sent something wrong.

**Why do you not send the stack trace to the client?** It leaks internal details. We log it on the server and return a safe message.
