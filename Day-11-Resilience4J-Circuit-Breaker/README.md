<p align="center"><img src="docs/banner.svg" alt="Day 11 - Circuit Breaker with Resilience4J" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Resilience4J-circuit%20breaker-FB923C?style=flat-square" alt="Resilience4J">
  <img src="https://img.shields.io/badge/States-CLOSED%20%7C%20OPEN%20%7C%20HALF__OPEN-informational?style=flat-square" alt="States">
  <img src="https://img.shields.io/badge/Tests-28%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 11 · Circuit Breaker using Resilience4J

**When course-service fails, student-service stops waiting for it, answers immediately with a fallback, and tries again later. The failure does not spread.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [The three states](#the-three-states)
4. [Configuration explained](#configuration-explained)
5. [How to run it (step by step)](#how-to-run-it-step-by-step)
6. [Simulate the failure and watch the states (real output)](#simulate-the-failure-and-watch-the-states-real-output)
7. [Show the data in MySQL](#show-the-data-in-mysql)
8. [Concepts explained simply](#concepts-explained-simply)
9. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

Only `student-service` changes. Every call it makes to `course-service` goes through [`CourseLookupService`](student-service/src/main/java/com/wipro/student/service/CourseLookupService.java), which is protected by `@CircuitBreaker`.

```mermaid
flowchart LR
    C["GET /students/1/courses"] --> S["StudentService"]
    S --> L["CourseLookupService<br/>@CircuitBreaker(courseService)"]
    L -- "circuit CLOSED / HALF_OPEN" --> F["Feign call to course-service"]
    L -- "circuit OPEN or call failed" --> FB["courseFallback()<br/>'details temporarily unavailable'"]
```

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Integrate Resilience4J into Student Service | dependencies in [`pom.xml`](student-service/pom.xml), annotation in [`CourseLookupService.java`](student-service/src/main/java/com/wipro/student/service/CourseLookupService.java) |
| 2 | Configure circuit breaker, failure threshold, wait duration, fallback method | [`application.properties`](student-service/src/main/resources/application.properties) and `courseFallback()` |
| 3 | Simulate Course Service failure | [below](#simulate-the-failure-and-watch-the-states-real-output) |
| 4 | Verify the fallback response | `"fallback": true` in the JSON |
| 5 | Observe CLOSED, OPEN, HALF_OPEN | `/actuator/circuitbreakers` and `/actuator/circuitbreakerevents` |

## The three states

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN: failure rate >= 50% in the last 5 calls
    OPEN --> HALF_OPEN: after 10 seconds
    HALF_OPEN --> CLOSED: trial calls succeed
    HALF_OPEN --> OPEN: trial calls fail
```

| State | What happens |
|---|---|
| **CLOSED** | Normal. Calls go to course-service. Results are counted. |
| **OPEN** | Too many failures. Calls are **not even attempted**. The fallback answers immediately. |
| **HALF_OPEN** | After the wait time, a few trial calls are allowed. Success closes the circuit; failure opens it again. |

The name comes from an electric circuit breaker: when it trips, the circuit is "open" and no current flows.

## Configuration explained

From `student-service/src/main/resources/application.properties`:

| Property (`resilience4j.circuitbreaker.instances.courseService.`) | Value | Meaning |
|---|---|---|
| `sliding-window-size` | 5 | judge by the last 5 calls |
| `minimum-number-of-calls` | 5 | do not decide before 5 calls were made |
| `failure-rate-threshold` | 50 | **failure threshold**: open when 50% or more of the calls failed |
| `wait-duration-in-open-state` | 10s | **wait duration**: stay OPEN for 10 seconds |
| `automatic-transition-from-open-to-half-open-enabled` | true | go to HALF_OPEN by itself when the wait ends |
| `permitted-number-of-calls-in-half-open-state` | 2 | allow 2 trial calls in HALF_OPEN |
| `ignore-exceptions` | `FeignException$NotFound` | a 404 ("this course does not exist") is a normal answer, not an outage |
| `register-health-indicator` | true | show the state in `/actuator/health` |

**Fallback method:** `courseFallback(Long courseId, Throwable cause)` returns a `CourseDto` with the text "Course details are temporarily unavailable" and `fallback = true`. A second overload, `courseFallback(Long, FeignException.NotFound)`, passes a real 404 through to the caller.

Also added: `spring-boot-starter-aop` (the `@CircuitBreaker` annotation does nothing without it) and `spring-boot-starter-actuator` with the `circuitbreakers` and `circuitbreakerevents` endpoints switched on.

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. Follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-11-Resilience4J-Circuit-Breaker
```

### 3. Put your MySQL password in the three services
Change `spring.datasource.password=root` in each service's `application.properties`. If you ran an earlier day: `DROP DATABASE IF EXISTS studentdb; DROP DATABASE IF EXISTS coursedb; DROP DATABASE IF EXISTS marksdb;`

### 4. Start everything
**Mac / Linux:** `./start-all.sh` (stop with `./stop-all.sh`)  
**Windows:** five windows, in this order, each running `mvnw.cmd spring-boot:run`: `eureka-server`, `student-service`, `course-service`, `marks-service`, `api-gateway`.

Wait until <http://localhost:8761> shows four applications **UP**, then wait another 30 seconds for the gateway to learn them.

### Run the tests (nothing needs to be running)
```bash
cd student-service && ./mvnw test      # 11 tests, including CircuitBreakerTest
```
`CircuitBreakerTest` proves: the fallback answers, the circuit really opens after 5 failures, and a 404 does **not** open it.

## Simulate the failure and watch the states (real output)

Use any REST client or browser. `GET /students/1/courses` makes **three** calls to course-service (the student has three courses). Helpful URLs:

| URL | Shows |
|---|---|
| <http://localhost:8080/api/students/1/courses> | the course details (calls course-service) |
| <http://localhost:8081/actuator/circuitbreakers> | the current state and counters |
| <http://localhost:8081/actuator/circuitbreakerevents/courseService> | history of state changes |
| <http://localhost:8081/actuator/health> | health including the circuit breaker |

**Step 1: everything is up, the circuit is CLOSED**
```text
state= CLOSED  failureRate= 0.0%  bufferedCalls= 5  failedCalls= 0  notPermitted= 0
```

**Step 2: stop course-service** (close its window, or `Ctrl + C`).

**Step 3: call `GET /api/students/1/courses` three times.** Every answer arrives at once and contains the fallback:
```json
[{"courseId":1,"title":"Course details are temporarily unavailable","credits":0,"faculty":null,"fallback":true},
 {"courseId":2,"title":"Course details are temporarily unavailable","credits":0,"faculty":null,"fallback":true},
 {"courseId":4,"title":"Course details are temporarily unavailable","credits":0,"faculty":null,"fallback":true}]
```
The state after each request (real):
```text
request 1:  state= OPEN  failureRate= 60.0%  bufferedCalls= 5  failedCalls= 3  notPermitted= 0
request 2:  state= OPEN  failureRate= 60.0%  bufferedCalls= 5  failedCalls= 3  notPermitted= 3
request 3:  state= OPEN  failureRate= 60.0%  bufferedCalls= 5  failedCalls= 3  notPermitted= 6
```
Look at `notPermitted`: once the circuit is **OPEN** the calls are refused without even trying (3, then 6). That protects both services.

**Step 4: wait 10 seconds. The state becomes HALF_OPEN by itself:**
```text
state= HALF_OPEN  failureRate= -1.0%  bufferedCalls= 0  failedCalls= 0  notPermitted= 0
```
`/actuator/health` shows the same: `"status": "CIRCUIT_HALF_OPEN"`.

**Step 5: start course-service again, wait about 30 seconds** so student-service learns the new address, then call `GET /api/students/1/courses`. The real course titles return (`"fallback": false`) and the circuit closes:
```text
trial request:    [(1, 'Java Programming', False), (2, 'Database Systems', False), (4, 'Spring Boot Microservices', False)]
state= CLOSED  failureRate= -1.0%  bufferedCalls= 1  failedCalls= 0  notPermitted= 0
```

**The history, from `/actuator/circuitbreakerevents/courseService`:**
```text
CLOSED_TO_OPEN
OPEN_TO_HALF_OPEN
HALF_OPEN_TO_CLOSED
```
That is the full cycle: **CLOSED → OPEN → HALF_OPEN → CLOSED**.

> The ports in the captured output were 18081 (student) and 18080 (gateway), because the development machine used the standard ones. On your computer use 8081 and 8080.

## Show the data in MySQL

The circuit breaker does not change the database. To show the data your fallback is protecting:
```sql
USE studentdb;
SELECT s.student_id, s.student_name, c.course_id
FROM students s JOIN student_courses c ON c.student_id = s.student_id;   -- only ids are stored
USE coursedb;
SELECT * FROM courses;                                                    -- the details live here
```
While course-service is stopped, students still list normally, but their course details are replaced by the fallback.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Resilience** | A system that keeps working, in a reduced way, when a part fails. |
| **Cascading failure** | One slow service makes its callers slow, which makes their callers slow, until everything is down. |
| **Circuit breaker** | A guard that stops calling a failing service and gives it time to recover. |
| **Fallback** | The substitute answer used instead of an error. |
| **Failure rate threshold** | The percentage of failed calls that trips the breaker. |
| **Sliding window** | The most recent calls that are counted (the last 5). |
| **AOP** | The Spring mechanism that wraps our method so `@CircuitBreaker` can run before and after it. |

## Questions your teacher may ask

**Why do we need a circuit breaker?** Without it, every request waits for the broken service until it times out, threads pile up, and the failure spreads to healthy services.

**Explain CLOSED, OPEN and HALF_OPEN.** CLOSED means normal traffic. OPEN means calls are blocked and the fallback answers. HALF_OPEN lets a few test calls through to see if the service has recovered.

**What triggers the OPEN state in your project?** At least 5 calls were made and 50% or more failed.

**How long does it stay OPEN?** 10 seconds (`wait-duration-in-open-state`).

**Why is a 404 not counted as a failure?** A missing course is a correct answer from a healthy service. Counting it would open the circuit for no reason.

**What is the difference between a timeout and a circuit breaker?** A timeout limits how long ONE call waits. A circuit breaker remembers past failures and stops making calls at all for a while.

**Why did `@CircuitBreaker` need `spring-boot-starter-aop`?** The annotation works through a proxy created by AOP. Without the dependency it is silently ignored.
