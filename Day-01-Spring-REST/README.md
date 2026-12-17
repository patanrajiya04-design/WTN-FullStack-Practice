<p align="center"><img src="docs/banner.svg" alt="Day 01 - Spring REST API Fundamentals" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot 3.5">
  <img src="https://img.shields.io/badge/Maven-wrapper%20included-C71A36?style=flat-square" alt="Maven">
  <img src="https://img.shields.io/badge/Postman-collection%20included-FF6C37?style=flat-square" alt="Postman">
  <img src="https://img.shields.io/badge/Tests-3%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 01 · Spring REST API Fundamentals

**A Student Management REST API that supports the four basic operations of the web: create, read, update and delete (CRUD).**

> Data is kept in a Java list in memory on this day. There is no database yet, so restarting the app resets the data. The database arrives on [Day 02](../Day-02-Spring-Data-JPA).

## Table of contents
1. [What is this?](#what-is-this)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [API reference](#api-reference)
5. [Test with Postman](#test-with-postman)
6. [Project layout](#project-layout)
7. [Concepts explained simply](#concepts-explained-simply)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is this?

A small web service. A client (Postman, a browser, later a React or Angular app) sends an **HTTP request**, and the service replies with **JSON**.

```mermaid
flowchart LR
    C["Client<br/>Postman / Browser"] -- "HTTP request<br/>GET /students/1" --> CT["StudentController<br/>@RestController"]
    CT -- "uses" --> M["Student<br/>(POJO)"]
    CT -- "JSON response<br/>200 OK" --> C
```

A **Student** has five fields: `studentId`, `studentName`, `department`, `email`, `marks`.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Create a Spring Boot project | [`pom.xml`](pom.xml), [`StudentApplication.java`](src/main/java/com/wipro/student/StudentApplication.java) |
| 1 | `Student` class with the 5 fields | [`Student.java`](src/main/java/com/wipro/student/model/Student.java) |
| 1 | `StudentController` with GET, GET by id, POST, PUT, DELETE | [`StudentController.java`](src/main/java/com/wipro/student/controller/StudentController.java) |
| 2 | Test all endpoints in Postman | [`postman/`](postman/Day-01-Student-REST.postman_collection.json) |

## How to run it (step by step)

You do **not** need to install Maven. The project ships with the Maven wrapper (`mvnw`).

### 1. Install the tools (one time)
| Tool | Version | Check with |
|---|---|---|
| JDK (Java Development Kit) | 17 or newer | `java -version` |
| Postman | any | open the app |
| Git | any | `git --version` |

Download the JDK from <https://adoptium.net> (choose **Temurin 17**). On Windows, tick **"Set JAVA_HOME"** during the install.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-01-Spring-REST
```

### 3. Start the application
**Windows (Command Prompt or PowerShell):**
```bash
mvnw.cmd spring-boot:run
```
**Mac / Linux:**
```bash
./mvnw spring-boot:run
```
The first run downloads libraries and takes a couple of minutes. Wait for this line:

```text
Started StudentApplication in 2.1 seconds
```

### 4. Try it
Open <http://localhost:8080/students> in a browser. You should see the three sample students as JSON.

### 5. Stop it
Press `Ctrl + C` in the terminal.

### Run the automated tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
Expected: `Tests run: 3, Failures: 0, Errors: 0`.

### Troubleshooting
| Problem | Fix |
|---|---|
| `Port 8080 was already in use` | Close the other app, or run `./mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=8090` |
| `'java' is not recognized` | Install the JDK and reopen the terminal |
| `JAVA_HOME is not defined correctly` | Set `JAVA_HOME` to the JDK folder (Windows: *Edit the system environment variables*) |

## API reference

Base URL: `http://localhost:8080`

| Method | URL | Body | Success | Failure |
|---|---|---|---|---|
| GET | `/students` | – | `200` list of students | – |
| GET | `/students/{id}` | – | `200` one student | `404` if not found |
| POST | `/students` | student JSON | `201 Created` new student | – |
| PUT | `/students/{id}` | student JSON | `200` updated student | `404` if not found |
| DELETE | `/students/{id}` | – | `204 No Content` | `404` if not found |

**Example request body (POST / PUT):**
```json
{
  "studentName": "Asha Verma",
  "department": "IT",
  "email": "asha@example.com",
  "marks": 81
}
```

**Actual output of `GET /students`** (captured from the running app):
```json
[
  {"studentId":1,"studentName":"Rajiya Patan","department":"CSE","email":"rajiya@example.com","marks":88.5},
  {"studentId":2,"studentName":"Ravi Kumar","department":"ECE","email":"ravi@example.com","marks":76.0},
  {"studentId":3,"studentName":"Sneha Reddy","department":"CSE","email":"sneha@example.com","marks":92.0}
]
```

## Test with Postman

1. Open Postman and click **Import**.
2. Choose [`postman/Day-01-Student-REST.postman_collection.json`](postman/Day-01-Student-REST.postman_collection.json).
3. Start the app, then press **Send** on each of the five requests in order.

| Request | Expected status |
|---|---|
| GET all students | `200 OK` |
| GET student by id (`/students/1`) | `200 OK` |
| POST create student | `201 Created` |
| PUT update student (`/students/1`) | `200 OK` |
| DELETE student (`/students/2`) | `204 No Content` |

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| GET all students | GET one student |
|---|---|
| ![GET all students](screenshots/01-get-all-students.jpg) | ![GET one student](screenshots/02-get-student-by-id.jpg) |
| `GET /students` | `GET /students/2` |

*(Captured with the app on port 18090 because 8080 was busy on the development machine. On your computer use port 8080.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Project layout

```text
Day-01-Spring-REST/
├── pom.xml                         Maven build file (dependencies)
├── mvnw / mvnw.cmd                 Maven wrapper (no Maven install needed)
├── src/main/java/com/wipro/student/
│   ├── StudentApplication.java     starts the app (@SpringBootApplication)
│   ├── model/Student.java          the data (POJO)
│   └── controller/StudentController.java   the REST endpoints
├── src/main/resources/application.properties
├── src/test/java/.../StudentControllerTest.java
├── postman/                        Postman collection
├── screenshots/                    proof of output
└── docs/banner.svg
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **REST** | A style of building web services where each thing (a student) has a URL and you use standard HTTP verbs on it. |
| **HTTP method** | The action: GET = read, POST = create, PUT = update, DELETE = remove. |
| **`@RestController`** | Tells Spring "this class answers web requests and returns data (JSON), not web pages". |
| **`@RequestMapping("/students")`** | Every method in the class lives under the `/students` URL. |
| **`@GetMapping` / `@PostMapping` / `@PutMapping` / `@DeleteMapping`** | Connects an HTTP method to a Java method. |
| **`@PathVariable`** | Takes a value from the URL (`/students/5` gives `id = 5`). |
| **`@RequestBody`** | Turns the JSON sent by the client into a Java object. |
| **`ResponseEntity`** | Lets us choose the status code (201, 404, 204) as well as the body. |
| **POJO** | A "plain old Java object": private fields plus getters and setters. |
| **Jackson** | The library Spring uses to convert Java objects to JSON and back. |

## Questions your teacher may ask

**What is a REST API?** A web service that exposes resources through URLs and uses HTTP methods to work on them, usually returning JSON.

**Difference between PUT and POST?** POST creates a new resource, and the server decides its id. PUT replaces or updates an existing resource whose id is already in the URL.

**What does `@SpringBootApplication` do?** It combines `@Configuration`, `@EnableAutoConfiguration` and `@ComponentScan`. It sets up Spring Boot and finds our classes.

**Why return `201` and `204` instead of always `200`?** Status codes tell the client exactly what happened: `201` means something was created, `204` means success with nothing to return.

**Why is the data lost when the app restarts?** It is stored in a Java `ArrayList` in memory. Day 02 moves it to MySQL.

**What is `@PathVariable` vs `@RequestParam`?** `@PathVariable` reads a value from the path (`/students/5`). `@RequestParam` reads a query value (`/students?department=CSE`).
