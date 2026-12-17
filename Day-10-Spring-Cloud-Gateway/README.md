<p align="center"><img src="docs/banner.svg" alt="Day 10 - Spring Cloud Gateway" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Cloud-Gateway-6DB33F?style=flat-square" alt="Gateway">
  <img src="https://img.shields.io/badge/Routing-lb%3A%2F%2F-C026D3?style=flat-square" alt="Routing">
  <img src="https://img.shields.io/badge/Tests-26%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 10 · Spring Cloud Gateway

**One front door for the whole system. Clients only know port 8080, and the gateway forwards each request to the right service, found through Eureka.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Test the routes](#test-the-routes)
5. [Discovery-based routing and load balancing proof](#load-balancing-proof)
6. [Direct access vs gateway access](#direct-access-vs-gateway-access)
7. [Show the data in MySQL](#show-the-data-in-mysql)
8. [Concepts explained simply](#concepts-explained-simply)
9. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

![Architecture](docs/architecture.svg)

A new project, [`api-gateway`](api-gateway), runs on **port 8080**. Its whole configuration is routing rules:

| Request to the gateway | Goes to | Becomes |
|---|---|---|
| `/api/students/**` | `lb://student-service` | `/students/**` |
| `/api/courses/**` | `lb://course-service` | `/courses/**` |
| `/api/marks/**` | `lb://marks-service` | `/marks/**` |

`lb://student-service` means "ask Eureka for a running copy of `student-service` and load-balance". The filter `RewritePath=/api/(?<segment>.*), /${segment}` removes the `/api` prefix.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Create an API Gateway application | [`api-gateway/`](api-gateway) |
| 2 | Configure the three routes | [`api-gateway/src/main/resources/application.properties`](api-gateway/src/main/resources/application.properties) |
| 3 | Send all requests through the Gateway | [Postman collection](postman/Day-10-Gateway.postman_collection.json) uses only port 8080 |
| 4 | Test service discovery-based routing | [Load balancing proof](#load-balancing-proof) |
| 5 | Compare direct access with gateway access | [table below](#direct-access-vs-gateway-access) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-10-Spring-Cloud-Gateway
```

### 3. Put your MySQL password in the three services
Change `spring.datasource.password=root` in `application.properties` of `student-service`, `course-service` and `marks-service`. If you ran an earlier day, drop its databases first in Workbench: `DROP DATABASE IF EXISTS studentdb; DROP DATABASE IF EXISTS coursedb; DROP DATABASE IF EXISTS marksdb;`

### 4. Start everything (order: Eureka, the three services, the gateway)
**Mac / Linux:**
```bash
./start-all.sh        # stop later with ./stop-all.sh
```
**Windows:** open five Command Prompt windows and run `mvnw.cmd spring-boot:run` inside `eureka-server`, `student-service`, `course-service`, `marks-service` and finally `api-gateway`. (`start-all.bat` does this but was not run on Windows.)

### 5. Wait until everything is UP
Open <http://localhost:8761> and wait until four applications show **UP**: `API-GATEWAY`, `COURSE-SERVICE`, `MARKS-SERVICE`, `STUDENT-SERVICE`.

![Eureka dashboard](screenshots/01-eureka-dashboard-four-services-up.jpg)

*(Captured on ports 18761 and 18080-18083 because the development machine already used the standard ones. On your computer they are 8761 and 8080-8083.)*

> **Be patient for the first minute.** The gateway reads Eureka's list only every 30 seconds. If you call it too early you get `503 Service Unavailable`. Wait and try again.

### Run the tests (nothing needs to be running)
```bash
cd api-gateway && ./mvnw test        # 1 test: the three routes exist
```
(and the service tests as on Day 09: 9 + 7 + 8 + 1.) Windows: `mvnw.cmd test`.

## Test the routes

Everything now goes to **8080**. Import the [Postman collection](postman/Day-10-Gateway.postman_collection.json) or open these in a browser:

| URL | Result |
|---|---|
| <http://localhost:8080/api/students> | all students |
| <http://localhost:8080/api/courses> | all courses |
| <http://localhost:8080/api/marks> | all marks |
| <http://localhost:8080/api/marks/report/1> | report built from 3 services |
| <http://localhost:8080/actuator/gateway/routes> | the routes the gateway knows |

**Real outputs through the gateway:**
```text
GET /api/students -> [{"studentId":1,"studentName":"Rajiya Patan","department":"CSE","email":"rajiya@example.com","courseIds":[1,2] ...
GET /api/courses  -> [{"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand"}, ...
GET /api/marks    -> [{"marksId":1,"studentId":1,"courseId":1,"score":92.0,"grade":"A+"}, ...
POST /api/students/1/courses/99 -> 404 "Related record not found in the other service"
POST /api/marks {"studentId":99,...} -> 400 "Student 99 does not exist in student-service"
```

## Load balancing proof

Start a **second** copy of course-service on another port, for example `--server.port=8085`:
```bash
cd course-service
./mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=8085
```
Eureka now shows two `COURSE-SERVICE` instances. After about 30 seconds, call `GET http://localhost:8080/api/courses/instance` several times. **Real capture** (the two copies were on ports 18082 and 18084; yours will be 8082 and 8085):

```text
{"port":"18084","service":"course-service"}
{"service":"course-service","port":"18082"}
{"port":"18084","service":"course-service"}
{"service":"course-service","port":"18082"}
{"port":"18084","service":"course-service"}
{"service":"course-service","port":"18082"}
```
The requests alternate between the two copies: **discovery-based routing with client-side load balancing**. The Eureka list at that moment was `course-service:18082 UP` and `course-service:18084 UP`.

## Direct access vs gateway access

| | Direct (Day 08/09) | Through the gateway (today) |
|---|---|---|
| Address the client uses | a different port for each service (8081, 8082, 8083) | one address: `localhost:8080` |
| URL | `http://localhost:8082/courses/1` | `http://localhost:8080/api/courses/1` |
| Client must know | every service address | only the gateway |
| Service moves to a new port | every client breaks | nothing changes (Eureka tells the gateway) |
| Several copies of a service | client must choose | gateway load-balances |
| Cross-cutting rules (CORS, security, rate limits) | repeated in every service | one place |
| Extra network hop | no | yes (a few milliseconds) |
| Single point of failure | no | the gateway itself (run several copies in production) |

Both of these return the same JSON (real):
```text
http://localhost:8082/courses/1      -> {"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand"}
http://localhost:8080/api/courses/1  -> {"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand"}
```

The gateway also contains a **CORS** setting that allows the React (5173) and Angular (4200) apps of later days to call it from a browser.

## Show the data in MySQL

Same three databases as Day 09 ([`database/microservices.sql`](database/microservices.sql)):
```sql
USE studentdb;  SELECT * FROM students;
USE coursedb;   SELECT * FROM courses;
USE marksdb;    SELECT * FROM marks;
```
Create a student with `POST http://localhost:8080/api/students` and run `SELECT * FROM studentdb.students;` to show it.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **API Gateway** | The single entrance to all services. Like a reception desk that sends visitors to the right office. |
| **Route** | One rule: if the path matches X, send to service Y. |
| **Predicate** | The condition of a route (`Path=/api/students/**`). |
| **Filter** | A step applied to the request (`RewritePath` removes `/api`). |
| **`lb://name`** | "Use Eureka and load balancing to find `name`". |
| **CORS** | Browser rule that decides which websites may call an API. |

## Questions your teacher may ask

**Why use an API gateway?** One address for clients, and a single place for security, CORS, logging and rate limiting.

**What does `lb://student-service` mean?** `lb` stands for load balanced. The gateway asks Eureka for the instances of `student-service` and picks one.

**What is `RewritePath` for?** Clients call `/api/students/1`, but the service only knows `/students/1`, so the gateway strips `/api`.

**What happens if you call the gateway right after starting it?** It may answer `503` for up to 30 seconds, because it has not yet fetched the registry from Eureka.

**Is the gateway a single point of failure?** Yes, so in production several gateway copies run behind a load balancer.

**Gateway vs load balancer?** A load balancer only spreads traffic. A gateway also understands paths and can change, secure and limit requests.
