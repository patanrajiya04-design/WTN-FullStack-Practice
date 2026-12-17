<p align="center"><img src="docs/banner.svg" alt="Day 07 - Introduction to Microservices" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Architecture-Monolith-8B5CF6?style=flat-square" alt="Monolith">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/Tests-6%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 07 · Introduction to Microservices

**First we build the Student Management System the traditional way, as ONE application (a monolith). Then we study its dependencies, draw its architecture and compare it with microservices.**

## Table of contents
1. [Lab exercises covered](#lab-exercises-covered)
2. [Exercise 1: the monolithic application](#exercise-1-the-monolithic-application)
3. [Exercise 2: dependencies between modules](#exercise-2-dependencies-between-modules)
4. [Exercise 3: architecture of a monolith](#exercise-3-architecture-of-a-monolith)
5. [Exercise 4: monolith vs microservices](#exercise-4-monolith-vs-microservices)
6. [How to run it (step by step)](#how-to-run-it-step-by-step)
7. [Show the data in MySQL](#show-the-data-in-mysql)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Monolithic Student Management app with Student, Course, Marks and Department modules | [`student-monolith/`](student-monolith) |
| 2 | Identify dependencies between modules | [Exercise 2](#exercise-2-dependencies-between-modules) |
| 3 | Draw the architecture of a monolithic application | [`docs/monolith-architecture.svg`](docs/monolith-architecture.svg) and the diagram below |
| 4 | Explain monolithic vs microservices | [Exercise 4](#exercise-4-monolith-vs-microservices) |

## Exercise 1: the monolithic application

One Spring Boot project. One database (`monolithdb`). One `java -jar` to deploy. The four modules are separate packages:

```text
student-monolith/src/main/java/com/wipro/monolith/
├── department/   Department, DepartmentRepository, DepartmentController
├── student/      Student, StudentRepository, StudentService, StudentController
├── course/       Course, CourseRepository, CourseController
├── marks/        Marks, MarksRepository, MarksService, MarksController
└── common/       exceptions and the global exception handler
```

| Module | Endpoints |
|---|---|
| Department | `GET/POST /departments`, `GET/PUT/DELETE /departments/{id}` |
| Student | `GET/POST /students`, `GET/PUT/DELETE /students/{id}` |
| Course | `GET/POST /courses`, `GET/PUT/DELETE /courses/{id}` |
| Marks | `GET/POST /marks`, `GET /marks/student/{id}`, `GET /marks/report/{studentId}`, `DELETE /marks/{id}` |

## Exercise 2: dependencies between modules

A dependency means "this module needs that module to do its job".

| Module | Depends on | How the dependency looks in the code |
|---|---|---|
| **Department** | nothing | independent |
| **Course** | nothing | independent |
| **Student** | **Department** | `Student.department` is a `@ManyToOne`; `StudentService` calls `DepartmentRepository` |
| **Marks** | **Student** and **Course** | `Marks.student` and `Marks.course` are `@ManyToOne`; `MarksService` calls `StudentRepository` and `CourseRepository` |

```mermaid
flowchart LR
    M["Marks"] --> S["Student"]
    M --> C["Course"]
    S --> D["Department"]
```

In a monolith each dependency is a **plain Java method call** and a **database foreign key**. MySQL itself refuses a mark for a student that does not exist. Remember this: on Day 08 we cut these links, and we will have to replace them.

## Exercise 3: architecture of a monolith

![Monolith architecture](docs/monolith-architecture.svg)

```mermaid
flowchart LR
    CL["Client<br/>Postman / UI"] -- HTTP --> APP
    subgraph APP["student-monolith (one Spring Boot app, port 8080)"]
        D["Department module"]
        S["Student module"]
        C["Course module"]
        M["Marks module"]
    end
    APP -- JDBC --> DB[("monolithdb<br/>ONE database")]
```

## Exercise 4: monolith vs microservices

| | **Monolith** (today) | **Microservices** (Day 08 onwards) |
|---|---|---|
| Structure | One application, many packages | Many small applications, one job each |
| Deployment | Deploy everything together | Deploy each service on its own |
| Database | One shared database, foreign keys | One database per service, no foreign keys across services |
| Communication | Java method calls (fast, simple) | HTTP (REST/Feign) or messages (Kafka) |
| Scaling | Copy the whole application | Scale only the busy service |
| A bug or crash | Can bring down the whole application | Usually limited to one service |
| Technology | One language and framework | Each service can choose its own |
| Testing | Easy to start, harder as it grows | Each service is small, but the whole system is harder to test |
| Complexity | Simple at first, grows tangled | Simple parts, complex network (discovery, gateway, failures) |
| Good for | Small teams, small apps, quick start | Big systems, many teams, parts that scale differently |

**In one sentence:** a monolith is one big shop where everything shares one till, microservices are a food court where each stall has its own till and the stalls must talk to each other.

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-07-Intro-to-Microservices/student-monolith
```

### 3. Put your MySQL password in the project
In `src/main/resources/application.properties` set `spring.datasource.password=` to your root password.

### 4. Start the application
**Windows:** `mvnw.cmd spring-boot:run`  
**Mac / Linux:** `./mvnw spring-boot:run`

The database `monolithdb` and its tables are created automatically.

### 5. Try it
Open <http://localhost:8080/students/1>. Import the [Postman collection](postman/Day-07-Monolith.postman_collection.json) for every request.

**Real output of `GET /students/1`:**
```json
{"studentId":1,"studentName":"Rajiya Patan","email":"rajiya@example.com","department":{"departmentId":1,"name":"CSE"}}
```

**Real output of `GET /marks/report/1`** (one request that joins Student, Department, Course and Marks):
```json
{"average":88.75,"studentName":"Rajiya Patan",
 "results":[{"course":"Java Programming","score":92.0,"grade":"A+"},
            {"course":"Database Systems","score":85.5,"grade":"A"}],
 "department":"CSE"}
```

**Real output of `POST /marks` for a student that does not exist** (the monolith protects its data):
```json
{"status":400,"error":"Bad Request","message":"Student 99 does not exist"}
```

### Run the tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
Expected: `Tests run: 6, Failures: 0`. They use an in-memory H2 database.

## Show the data in MySQL

Script: [`database/monolith.sql`](database/monolith.sql). In Workbench:

```sql
USE monolithdb;
SHOW TABLES;
SELECT s.student_name, d.name AS department
FROM students s JOIN departments d ON s.department_id = d.department_id;
```

| student_name | department |
|---|---|
| Rajiya Patan | CSE |
| Ravi Kumar | ECE |
| Sneha Reddy | CSE |

Tables created: `courses`, `departments`, `marks`, `students`. The `marks` table has foreign keys to `students` and `courses`.

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| Swagger UI of the monolith |
|---|
| ![Swagger UI of the monolith](screenshots/01-swagger-ui-monolith.jpg) |
| `GET /swagger-ui.html` |

*(Captured with the app on port 18090 because 8080 was busy on the development machine. On your computer use port 8080.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Questions your teacher may ask

**What is a monolithic application?** An application built and deployed as a single unit, usually with one codebase and one database.

**Name two advantages of a monolith.** Simple to develop and test at the start, and simple to deploy. Calls between modules are fast Java calls and one database transaction can cover everything.

**Name two disadvantages.** The whole application must be redeployed for a small change, and one failing part can bring everything down. It also becomes harder to understand as it grows.

**What is a dependency between modules?** One module needs another to work. Here Marks needs Student and Course, and Student needs Department.

**What would break if we separated the modules into different applications?** The Java method calls and the database foreign keys. They would have to be replaced by network calls. That is what Day 08 to Day 12 do.
