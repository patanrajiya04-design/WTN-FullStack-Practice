<p align="center"><img src="docs/banner.svg" alt="Day 09 - Eureka and OpenFeign" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Cloud-2025.0-6DB33F?style=flat-square" alt="Spring Cloud">
  <img src="https://img.shields.io/badge/Eureka-discovery-2563EB?style=flat-square" alt="Eureka">
  <img src="https://img.shields.io/badge/OpenFeign-client-0891B2?style=flat-square" alt="OpenFeign">
  <img src="https://img.shields.io/badge/Tests-25%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 09 · Netflix OSS and Spring Cloud: Eureka and OpenFeign

**The three services now register themselves in a discovery server (Eureka) and call each other by NAME using OpenFeign and Spring Cloud LoadBalancer.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Verify with the Eureka dashboard](#verify-with-the-eureka-dashboard)
5. [Service-to-service communication](#service-to-service-communication)
6. [Show the data in MySQL](#show-the-data-in-mysql)
7. [Project layout](#project-layout)
8. [Concepts explained simply](#concepts-explained-simply)
9. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

![Architecture](docs/architecture.svg)

(The gateway in this picture arrives on Day 10. Today we build Eureka and the Feign links between the services.)

```mermaid
sequenceDiagram
    participant M as marks-service
    participant E as Eureka (8761)
    participant S as student-service
    Note over S,E: on start-up every service registers: "I am student-service at 192.168.1.5:8081"
    M->>E: where is "student-service"?
    E-->>M: 192.168.1.5:8081
    M->>S: GET /students/99 (Feign call)
    S-->>M: 404 Not Found
    M-->>M: reject the marks: "Student 99 does not exist"
```

Without Eureka, `marks-service` would need the address `http://localhost:8081` written in its code. With Eureka it only needs the name `student-service`, and the address may change or have several copies.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Create a Eureka Discovery Server | [`eureka-server/`](eureka-server), `@EnableEurekaServer` |
| 2 | Register Student Service | `eureka-client` dependency + `eureka.client.service-url.defaultZone` in [`student-service`](student-service/src/main/resources/application.properties) |
| 3 | Register Course Service | [`course-service`](course-service/src/main/resources/application.properties) |
| 4 | Register Marks Service | [`marks-service`](marks-service/src/main/resources/application.properties) |
| 5 | Verify through the Eureka dashboard | [screenshot](#verify-with-the-eureka-dashboard) |
| 6 | Service-to-service communication with LoadBalancer and OpenFeign | `@FeignClient` interfaces in `client/` of student-service and marks-service |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-09-Eureka-and-Feign
```

### 3. Put your MySQL password in the three services
Change `spring.datasource.password=root` in `application.properties` of `student-service`, `course-service` and `marks-service`.

### 4. Start the system. ORDER MATTERS: Eureka first.

**Mac / Linux, one command:**
```bash
./start-all.sh        # stop later with ./stop-all.sh
```

**Windows, four Command Prompt windows (start them in this order, wait a few seconds between them):**
```bash
cd eureka-server
mvnw.cmd spring-boot:run
```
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

> `start-all.bat` opens the four windows for you. It was not run on Windows, so use the manual method if it fails.

### 5. Wait until everything is UP
Open <http://localhost:8761>. After about a minute you should see `STUDENT-SERVICE`, `COURSE-SERVICE` and `MARKS-SERVICE` with status **UP**.

### Run the tests (nothing needs to be running)
```bash
cd student-service && ./mvnw test      # 9 tests
cd ../course-service && ./mvnw test    # 7 tests
cd ../marks-service && ./mvnw test     # 8 tests
cd ../eureka-server && ./mvnw test     # 1 test
```
The tests switch Eureka off and replace the Feign clients with Mockito mocks.

## Verify with the Eureka dashboard

![Eureka dashboard](screenshots/01-eureka-dashboard-three-services-up.jpg)

*(Captured while the system ran on ports 18761 and 18081-18083, because the development machine already used 8761 and 8081-8083. On your computer the ports are 8761 and 8081-8083.)*

## Service-to-service communication

Import the [Postman collection](postman/Day-09-Eureka-Feign.postman_collection.json). The folders "Student Service (Feign)" and "Marks Service (Feign)" contain the requests below. **Real outputs from the running system:**

### Student service asks Course service
`POST /students/1/courses/4`: the student service first calls course-service (`GET /courses/4`) to check the course exists, then stores the id.
```json
{"studentId":1,"studentName":"Rajiya Patan","department":"CSE","email":"rajiya@example.com","courseIds":[1,2,4]}
```
`POST /students/1/courses/99`: course 99 does not exist, so course-service answers 404 and student-service passes that on.
```json
{"status":404,"error":"Not Found","message":"Related record not found in the other service","path":"/students/1/courses/99"}
```
`GET /students/1/courses`: details come from course-service (the student only stores ids).
```json
[{"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand","fallback":false},
 {"courseId":2,"title":"Database Systems","credits":3,"faculty":"Dr. Lakshmi","fallback":false},
 {"courseId":4,"title":"Spring Boot Microservices","credits":4,"faculty":"Prof. Nisha","fallback":false}]
```

### Marks service asks Student service and Course service
This fixes the problem from Day 08.

`POST /marks` with `{"studentId":99,"courseId":1,"score":70}`
```json
{"status":400,"error":"Bad Request","message":"Student 99 does not exist in student-service"}
```
`POST /marks` with `{"studentId":1,"courseId":99,"score":70}`
```json
{"status":400,"error":"Bad Request","message":"Course 99 does not exist in course-service"}
```
`POST /marks` with `{"studentId":2,"courseId":1,"score":66}` gives `201 Created` with grade `C`.

`GET /marks/report/1`: marks-service builds one answer from **three** services (name from student-service, titles from course-service, scores from its own table).
```json
{"studentId":1,"studentName":"Rajiya Patan","department":"CSE",
 "results":[{"courseId":1,"courseTitle":"Java Programming","score":92.0,"grade":"A+"},
            {"courseId":2,"courseTitle":"Database Systems","score":85.5,"grade":"A"}],
 "average":88.75}
```

### What happens when course-service is down?
Stop course-service and call `POST /students/1/courses/3`. **Real result:**
```json
{"status":503,"error":"Service Unavailable","message":"A dependent service is unavailable. Please try again later."}
```
The caller gets a clean `503` instead of an ugly stack trace, but every request still waits and fails. Day 11 (circuit breaker) improves this.

### Load balancing (two copies of one service)
Start a **second** copy of course-service on another port (a new terminal):
```bash
cd course-service
./mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=8085      # Windows: mvnw.cmd ...
```
Eureka now lists two `COURSE-SERVICE` instances. Every call made through a Feign client is sent to them in turns (round robin) by Spring Cloud LoadBalancer. Call `GET /courses/instance` on the services (through the gateway from Day 10) to see the port alternate. A real capture is in [Day 10](../Day-10-Spring-Cloud-Gateway#load-balancing-proof).

## Show the data in MySQL

Script: [`database/microservices.sql`](database/microservices.sql).
```sql
USE studentdb;  SELECT * FROM students;  SELECT * FROM student_courses;
USE coursedb;   SELECT * FROM courses;
USE marksdb;    SELECT * FROM marks;
```
Enrol a student and create marks through Postman, then run the `SELECT`s again to show the new rows.

## Project layout

```text
Day-09-Eureka-and-Feign/
├── eureka-server/        @EnableEurekaServer, port 8761
├── student-service/      client/CourseClient.java  (Feign)  + dto/
├── course-service/
├── marks-service/        client/StudentClient.java, client/CourseClient.java (Feign) + dto/
├── database/  postman/  docs/  screenshots/
└── start-all.sh / start-all.bat / stop-all.sh
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Service discovery** | A phone book for services: they register their address and others look it up by name. |
| **Eureka Server** | The phone book itself (`@EnableEurekaServer`). |
| **Eureka Client** | A service that registers and looks up (`spring-cloud-starter-netflix-eureka-client`). |
| **`spring.application.name`** | The name a service registers under (`student-service`). |
| **Heartbeat** | Every 30 seconds a service tells Eureka "I am alive". A silent service is removed. |
| **OpenFeign** | We write an interface with `@FeignClient`, and Feign performs the HTTP call. No `RestTemplate` code. |
| **Spring Cloud LoadBalancer** | Chooses one of several running copies of a service for each call (round robin). |
| **DTO** | A small class (here a Java `record`) that describes the JSON another service returns. |

## Questions your teacher may ask

**Why do we need a discovery server?** Service addresses change (new ports, new machines, several copies). Eureka lets services find each other by name instead of a fixed address.

**What does `@FeignClient(name = "course-service")` do?** It creates, at run time, an implementation of the interface that calls the service registered under that name, and spreads calls over its instances.

**What is the difference between Eureka and a load balancer?** Eureka is the list of available instances. The load balancer picks one from that list for each request.

**Why does `eureka-server` set `register-with-eureka=false`?** The server is the registry. It must not register in itself.

**What happens if Eureka is down?** Services keep a local copy of the registry, so existing calls continue for a while, but new services cannot be found.

**How is calling another service different from calling another Java class?** It travels over the network, so it can be slow or fail. We must handle errors (404, 503) and timeouts, which is why Day 11 adds a circuit breaker.
