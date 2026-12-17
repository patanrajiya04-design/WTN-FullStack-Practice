<p align="center"><img src="docs/banner.svg" alt="Day 08 - Convert Monolith into Microservices" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Architecture-Microservices-06B6D4?style=flat-square" alt="Microservices">
  <img src="https://img.shields.io/badge/MySQL-3%20databases-4479A1?style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/Tests-18%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 08 · Convert the Monolith into Microservices

**The monolith from Day 07 is split into three independent Spring Boot applications. Each one has its own code, its own port and its own database.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Test each service independently](#test-each-service-independently)
5. [Show the data in MySQL](#show-the-data-in-mysql)
6. [The problem we must solve next](#the-problem-we-must-solve-next)
7. [Project layout](#project-layout)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

![Architecture](docs/architecture.svg)

| Service | Port | Database | Owns |
|---|---|---|---|
| **student-service** | 8081 | `studentdb` | students (and the ids of the courses they take) |
| **course-service** | 8082 | `coursedb` | courses |
| **marks-service** | 8083 | `marksdb` | marks (only student ids and course ids, not the objects) |

Rules of this architecture:
- Each service can be started, stopped, tested and deployed **alone**.
- A service never reads another service's database.
- There are **no foreign keys between services**. `marks` keeps `student_id` and `course_id` as plain numbers.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Three independent Spring Boot projects | [`student-service`](student-service), [`course-service`](course-service), [`marks-service`](marks-service), each with its own `pom.xml` and `mvnw` |
| 2 | Separate REST controllers and service classes | each project has `controller/` and `service/` |
| 3 | Separate databases | `studentdb`, `coursedb`, `marksdb` in each `application.properties`; script in [`database/microservices.sql`](database/microservices.sql) |
| 4 | Test each service independently with Postman | [Postman collection](postman/Day-08-Microservices.postman_collection.json) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-08-Convert-Monolith-to-Microservices
```

### 3. Put your MySQL password in all three services
Open `src/main/resources/application.properties` in **each** of the three folders and change:
```properties
spring.datasource.password=root
```

### 4. Start the three services
Each service needs its own terminal window.

**Windows (three Command Prompt windows):**
```bash
cd student-service
mvnw.cmd spring-boot:run
```
```bash
cd course-service
mvnw.cmd spring-boot:run
```
```bash
cd marks-service
mvnw.cmd spring-boot:run
```

**Mac / Linux, one command that starts all three in the background:**
```bash
./start-all.sh        # stop them later with ./stop-all.sh
```

Wait about 40 seconds. Each service prints `Started ... Application` when ready. The first start creates the three databases automatically.

> `start-all.bat` (Windows) opens one window per service. It was written the same way as the Mac script, but it was not run on Windows. If it does not work, use the three-window method above.

### 5. Open each service
| Service | Quick check | Swagger UI |
|---|---|---|
| student-service | <http://localhost:8081/students> | <http://localhost:8081/swagger-ui.html> |
| course-service | <http://localhost:8082/courses> | <http://localhost:8082/swagger-ui.html> |
| marks-service | <http://localhost:8083/marks> | <http://localhost:8083/swagger-ui.html> |

### Run the tests (nothing needs to be running)
```bash
cd student-service && ./mvnw test      # 6 tests
cd ../course-service && ./mvnw test    # 7 tests
cd ../marks-service && ./mvnw test     # 5 tests
```
(Windows: `mvnw.cmd test`.) Expected: `Failures: 0, Errors: 0` for all three. The tests use an in-memory database.

## Test each service independently

Import the [Postman collection](postman/Day-08-Microservices.postman_collection.json). It has three folders, one per service, and each request goes straight to that service's port. Stop one service and notice the other two keep working: that is independence.

**Real output:**

`GET http://localhost:8081/students`
```json
[{"studentId":1,"studentName":"Rajiya Patan","department":"CSE","email":"rajiya@example.com","courseIds":[1,2]}, ...]
```
`GET http://localhost:8082/courses/1`
```json
{"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand"}
```
`GET http://localhost:8083/marks/student/1`
```json
[{"marksId":1,"studentId":1,"courseId":1,"score":92.0,"grade":"A+"},
 {"marksId":2,"studentId":1,"courseId":2,"score":85.5,"grade":"A"}]
```

## Show the data in MySQL

Three services mean three databases. In Workbench run:

```sql
SHOW DATABASES LIKE '%db';      -- coursedb, marksdb, studentdb

USE studentdb;  SELECT * FROM students;
USE coursedb;   SELECT * FROM courses;
USE marksdb;    SELECT * FROM marks;
```

Notice that `marksdb.marks` contains only numbers (`student_id`, `course_id`). It does not contain names or titles.

## The problem we must solve next

Send this to marks-service with a student that **does not exist**:

```http
POST http://localhost:8083/marks
{"studentId": 99, "courseId": 1, "score": 70}
```

**Real result:** `201 Created`. The record is saved for student 99 even though student-service has no such student.

This is the price of splitting the databases: MySQL can no longer check the link for us, because the data lives in different places. The services must **talk to each other**. To do that they must first **find** each other. That is Day 09 (Eureka and OpenFeign).

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| student-service Swagger UI | student-service data |
|---|---|
| ![student-service Swagger UI](screenshots/01-student-service-swagger.jpg) | ![student-service data](screenshots/02-student-service-students.jpg) |
| `student-service /swagger-ui.html` | `GET /students (port 8081)` |

| course-service data | marks-service data |
|---|---|
| ![course-service data](screenshots/03-course-service-courses.jpg) | ![marks-service data](screenshots/04-marks-service-marks.jpg) |
| `GET /courses (port 8082)` | `GET /marks (port 8083)` |

*(Captured with the app on ports 18091-18093 because 8081-8083 were busy on the development machine. On your computer use ports 8081-8083.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Project layout

```text
Day-08-Convert-Monolith-to-Microservices/
├── student-service/      port 8081  (own pom.xml, mvnw, src/, tests)
├── course-service/       port 8082
├── marks-service/        port 8083
├── database/microservices.sql
├── postman/
├── docs/                 banner and architecture diagram
├── start-all.sh / start-all.bat / stop-all.sh
```

Inside every service: `model/` (entity), `repository/`, `service/`, `controller/`, `exception/` (custom exceptions and global handler), `config/` (Swagger), `DataLoader.java` (sample data).

## Questions your teacher may ask

**Why did we create a separate database for each service?** So a service owns its data, can change its tables freely, and can be deployed alone. If two services shared a database they would be coupled again.

**Why does `marks` store only `student_id` and not a `Student` object?** The student belongs to another service. We keep a reference (the id) and fetch the details when needed.

**What is the "database per service" pattern?** Every microservice has a private database that no other service touches directly. Others must call its API.

**What did we lose by splitting?** Foreign keys and single database transactions. Data consistency across services must now be handled in code.

**How do you start one service without the others?** Run its `spring-boot:run` alone. It starts and works because it has no start-up dependency on the others.
