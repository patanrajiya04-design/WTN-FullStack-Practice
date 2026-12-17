<p align="center"><img src="docs/banner.svg" alt="Day 06 - OpenAPI and Swagger UI" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/springdoc--openapi-2.8-85EA2D?style=flat-square" alt="springdoc">
  <img src="https://img.shields.io/badge/OpenAPI-3.1-6BA539?style=flat-square" alt="OpenAPI">
  <img src="https://img.shields.io/badge/Tests-25%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 06 · API Documentation using OpenAPI

**The Student API now documents itself. Open one web page (Swagger UI), read every endpoint and run it with one click.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Using Swagger UI](#using-swagger-ui)
5. [Screenshots](#screenshots)
6. [Project layout](#project-layout)
7. [Concepts explained simply](#concepts-explained-simply)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

```mermaid
flowchart LR
    CODE["Controllers with<br/>@Operation, @ApiResponse,<br/>@Parameter, @Schema"] -- "springdoc reads them" --> JSON["/v3/api-docs<br/>(OpenAPI JSON)"]
    JSON --> UI["/swagger-ui.html<br/>(interactive web page)"]
    UI -- "Try it out + Execute" --> API["The real API"]
```

Documentation is written **next to the code**, so it cannot become out of date.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Integrate Springdoc OpenAPI | dependency in [`pom.xml`](pom.xml), config in [`OpenApiConfig.java`](src/main/java/com/wipro/student/config/OpenApiConfig.java) |
| 2 | Document GET, POST, PUT, DELETE | [`StudentController.java`](src/main/java/com/wipro/student/controller/StudentController.java) |
| 3 | Descriptions, request parameters, response codes, schemas | `@Operation`, `@Parameter`, `@ApiResponse`, `@Schema` on the controller, [`Student.java`](src/main/java/com/wipro/student/model/Student.java) and [`ErrorResponse.java`](src/main/java/com/wipro/student/exception/ErrorResponse.java) |
| 4 | Open Swagger UI and execute the APIs | [Using Swagger UI](#using-swagger-ui) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench. See the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-06-OpenAPI
```

### 3. Put your MySQL password in the project
In `src/main/resources/application.properties` set `spring.datasource.password=` to your root password. If you ran an earlier day, run `DROP DATABASE IF EXISTS studentdb;` in MySQL Workbench first.

### 4. Start the application
**Windows:** `mvnw.cmd spring-boot:run`  
**Mac / Linux:** `./mvnw spring-boot:run`

### 5. Open Swagger UI
| Page | URL |
|---|---|
| **Swagger UI** | <http://localhost:8080/swagger-ui.html> |
| Raw OpenAPI JSON | <http://localhost:8080/v3/api-docs> |

### Run the tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
Expected: `Tests run: 25, Failures: 0`.

### Show the data in MySQL
```sql
USE studentdb;
SELECT * FROM students;
```
Create a student from Swagger UI, then run the `SELECT` again to show the new row.

## Using Swagger UI

1. Open <http://localhost:8080/swagger-ui.html>. Endpoints are grouped under **Students**, **Departments** and **Courses**.
2. Click an endpoint, for example **GET /students/page**, to expand it. You will see its description, parameters and possible response codes.
3. Click **Try it out**, change the values if you wish, and click **Execute**.
4. Read the **Curl**, **Request URL**, **Response code** and **Response body** below the button.
5. For **POST /students**, edit the example JSON body. Send an empty name to see the `400` error, and send the same email twice to see the `409`.

## Screenshots

| Swagger UI overview | Executing `GET /students/page` |
|---|---|
| ![Swagger overview](screenshots/01-swagger-ui-overview.jpg) | ![Execute](screenshots/02-swagger-execute-page-endpoint.jpg) |

*(Captured with the app running on port 18090 because 8080 was busy on the development machine. On your computer the address is port 8080.)*

## Project layout

```text
Day-06-OpenAPI/
├── pom.xml                         springdoc-openapi-starter-webmvc-ui 2.8.17
├── database/studentdb.sql
├── postman/
├── screenshots/                    Swagger UI proof
└── src/main/java/com/wipro/student/
    ├── config/OpenApiConfig.java   API title, description, version, server
    ├── controller/                 @Tag, @Operation, @ApiResponses, @Parameter
    ├── model/Student.java          @Schema on fields (examples, limits)
    └── exception/ErrorResponse.java  @Schema for the error body
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **OpenAPI** | A standard way to describe a REST API in JSON, readable by tools. |
| **Swagger UI** | A web page that turns that JSON into readable, runnable documentation. |
| **springdoc-openapi** | The library that creates the OpenAPI JSON from our Spring controllers automatically. |
| **`@Tag`** | Groups endpoints (Students, Departments, Courses). |
| **`@Operation`** | A title and description for one endpoint. |
| **`@Parameter`** | Describes one URL or query parameter, with an example. |
| **`@ApiResponse`** | Documents one response code (200, 404, 409...) and what it means. |
| **`@Schema`** | Describes a model class or a field: description, example, allowed range. |

## Questions your teacher may ask

**What is the difference between Swagger and OpenAPI?** OpenAPI is the specification (the standard). Swagger is the set of tools around it, such as Swagger UI.

**Which dependency did you add?** `springdoc-openapi-starter-webmvc-ui`. Spring Boot 3 needs the 2.x line of springdoc.

**What is the default URL of Swagger UI?** `/swagger-ui.html`, which redirects to `/swagger-ui/index.html`. The JSON is at `/v3/api-docs`.

**Why document response codes?** So the caller knows which errors to expect (404, 409, 400) and can handle them.

**How is this better than a Word document?** It is generated from the code, so it is always up to date, and it lets you execute the requests.

**Does Swagger change how the API works?** No. It only reads the code and displays it.
