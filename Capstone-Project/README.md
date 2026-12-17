<p align="center"><img src="documentation/banner.svg" alt="Capstone banner" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk&style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white&style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Security-JWT-6DB33F?logo=springsecurity&logoColor=white&style=flat-square" alt="JWT">
  <img src="https://img.shields.io/badge/Kafka-events-231F20?logo=apachekafka&style=flat-square" alt="Kafka">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white&style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/tests-63%20passing-1d7f4d?style=flat-square" alt="63 tests">
</p>

# Capstone Project - Student Portal

<p align="center">
  <a href="#5-run-it---step-by-step"><b>Run it</b></a> ·
  <a href="#6-practice-logins">Logins</a> ·
  <a href="#7-screenshots">Screenshots</a> ·
  <a href="#8-how-the-security-works">Security</a> ·
  <a href="#12-tests">Tests</a> ·
  <a href="#16-questions-your-teacher-may-ask">Teacher Q&amp;A</a>
</p>

> **In one minute:** start MySQL and Docker, run `bash scripts/start-all.sh`, then `cd frontend && npm install && npm run dev`, open http://localhost:5173 and sign in as `admin` / `admin123`.


A complete **microservices** application: three Spring Boot services behind an API gateway, service discovery with Eureka,
**JWT login with three roles** (Admin, Faculty, Student), **Kafka notifications**, MySQL databases and a React front end.
It joins everything from Day 1 to Day 33 into one system.

> **Where this fits:** `WTN-FullStack-Practice / Capstone-Project`. The backend grows out of Day 12 (microservices + Kafka);
> the front end uses the React skills of Days 14-22.

---

## Table of contents
1. [What you get](#1-what-you-get)
2. [Architecture](#2-architecture)
3. [Roles and permissions](#3-roles-and-permissions)
4. [Before you start (install once)](#4-before-you-start-install-once)
5. [Run it - step by step](#5-run-it---step-by-step)
6. [Practice logins](#6-practice-logins)
7. [Screenshots](#7-screenshots)
8. [How the security works](#8-how-the-security-works)
9. [Kafka notifications](#9-kafka-notifications)
10. [What happens when a service is down](#10-what-happens-when-a-service-is-down)
11. [API reference](#11-api-reference)
12. [Tests](#12-tests)
13. [Real outputs from my run](#13-real-outputs-from-my-run)
14. [Show the data in MySQL](#14-show-the-data-in-mysql)
15. [Mapping to the lab exercises](#15-mapping-to-the-lab-exercises)
16. [Questions your teacher may ask](#16-questions-your-teacher-may-ask)
17. [Troubleshooting](#17-troubleshooting)
18. [Project structure](#18-project-structure)
19. [Notes on how this was built](#19-notes-on-how-this-was-built)

---

## 1. What you get

| Part | What it does | Port |
|---|---|---|
| `eureka-server` | Service registry: every service registers itself here | 8761 |
| `api-gateway` | One front door. The browser only talks to `/api/...` here | 8080 |
| `student-service` | Students, **login (issues the JWT)**, users, notifications | 8081 |
| `course-service` | Courses | 8082 |
| `marks-service` | Marks, grade, report that combines 3 services, publishes Kafka events | 8083 |
| `frontend` | React app: login, dashboard, student registration, courses, marks | 5173 |
| Kafka (Docker) | Event broker, topics `student-events` and `marks-events` | 9092 |
| MySQL | Three databases: `studentdb`, `coursedb`, `marksdb` | 3306 |

## 2. Architecture

<p align="center"><img src="documentation/architecture.svg" alt="Architecture diagram" width="100%"></p>

* The **browser never calls a service directly** - only the gateway (through the Vite dev proxy).
* Each service has **its own database** and only knows the *ids* of other services' data (a mark stores `studentId` and `courseId`).
* `marks-service` asks `student-service` and `course-service` (OpenFeign) before it saves marks, and **forwards the user's token** so they accept the call.

## 3. Roles and permissions

| Action | ADMIN | FACULTY | STUDENT |
|---|:--:|:--:|:--:|
| Log in, see who I am | yes | yes | yes |
| List all students | yes | yes | no (403) |
| Read **one** student / notifications / marks / report | yes | yes | **only my own** |
| Register or delete a student | yes | no (403) | no (403) |
| Enrol a student in a course | yes | yes | no (403) |
| Read courses | yes | yes | yes |
| Add / change / delete a course | yes | no (403) | no (403) |
| List all marks, marks by course | yes | yes | no (403) |
| Enter marks, change a score | yes | yes | no (403) |
| Delete marks | yes | no (403) | no (403) |
| Create a login for someone | yes | no (403) | no (403) |

No token at all gives **401 Unauthorized**. A valid token with the wrong role gives **403 Forbidden**.

## 4. Before you start (install once)

| Tool | Version | Check with |
|---|---|---|
| Java JDK | 17 or newer | `java -version` |
| MySQL Server | 8.x, running | open MySQL Workbench and connect |
| Docker Desktop | any recent, **running** (only for Kafka) | `docker --version` |
| Node.js | 22.12 or newer | `node -v` |
| Git | any | `git --version` |

Maven is **not** needed - every service has the Maven wrapper (`mvnw`).

## 5. Run it - step by step

**Step 1 - get the code**
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Capstone-Project
```

**Step 2 - tell the services your MySQL password.**
The default is user `root`, password `root`. If yours is different, change the line
`spring.datasource.password=root` in the `application.properties` of `student-service`, `course-service` and `marks-service`
(`src/main/resources/`). The databases are created automatically; you do not need to run any SQL.

**Step 3 - start everything (Mac / Linux)**
```bash
bash scripts/start-all.sh
```
**Windows:** double-click `scripts\start-all.bat` (it opens one window per service). Or start them by hand, one terminal each, in this order:
```bash
docker compose up -d                                  # Kafka
cd eureka-server  && ./mvnw spring-boot:run           # wait until it says Started   (Windows: mvnw.cmd)
cd student-service && ./mvnw spring-boot:run
cd course-service  && ./mvnw spring-boot:run
cd marks-service   && ./mvnw spring-boot:run
cd api-gateway     && ./mvnw spring-boot:run          # start this last
```
Open <http://localhost:8761> - after about a minute you should see **API-GATEWAY, STUDENT-SERVICE, COURSE-SERVICE and MARKS-SERVICE** as *UP*.
Wait another 30 seconds: the gateway needs that long to learn the addresses. (If you get **503** at first, just wait and retry.)

**Step 4 - start the front end** (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open <http://localhost:5173> and sign in with one of the [practice logins](#6-practice-logins).

**Step 5 - stop everything:** `bash scripts/stop-all.sh` (Mac/Linux), or close the windows and run `docker compose down`.

## 6. Practice logins

Created automatically the first time `student-service` starts. **Practice credentials only** - never use them in a real system.

| Username | Password | Role | What to try |
|---|---|---|---|
| `admin` | `admin123` | ADMIN | Everything: register students, add courses, enter marks |
| `faculty` | `faculty123` | FACULTY | Read students, enter marks, change a score |
| `rajiya` | `rajiya123` | STUDENT (student id 1) | See only my own results and notifications |
| `ravi` | `ravi123` | STUDENT (student id 2) | Same, for a second student - try to open Rajiya's data (403) |

Passwords are stored as **BCrypt hashes** in MySQL, never as text (see [section 14](#14-show-the-data-in-mysql)).

## 7. Screenshots

All taken from the running application (real data, real backend).

| Login | Admin dashboard |
|---|---|
| ![Login](frontend/screenshots/01-login.jpg) | ![Admin dashboard](frontend/screenshots/02-admin-dashboard.jpg) |

| Students (admin) | Registration form validation |
|---|---|
| ![Students](frontend/screenshots/08-students.jpg) | ![Validation](frontend/screenshots/03-register-validation.jpg) |

| Courses (admin) | Marks (admin) |
|---|---|
| ![Courses](frontend/screenshots/06-courses.jpg) | ![Marks](frontend/screenshots/07-marks.jpg) |

| Student view: results + Kafka notifications | A student opening an admin page |
|---|---|
| ![Student](frontend/screenshots/04-student-dashboard.jpg) | ![Blocked](frontend/screenshots/05-student-blocked.jpg) |

> The notifications on the student dashboard were created by Kafka: the admin saved marks, `marks-service` published an event, `student-service` consumed it.

## 8. How the security works

1. **Login** - `POST /api/auth/login` with `{"username","password"}`. `student-service` loads the user, compares the password with the stored **BCrypt** hash and, if it matches, returns a **JWT**.
2. **The token** is three parts: header, payload and signature. Ours is signed with **HS256** and carries `sub` (username), `role`, `studentId` (for students), `iat` and `exp` (1 hour). Real token of the student `rajiya` from my run (payload decoded):
   ```
   HEADER : {'alg': 'HS256'}
   PAYLOAD: {'studentId': 1, 'sub': 'rajiya', 'role': 'STUDENT', 'exp': 1797535717, 'iat': 1797532117}
   ```
3. **Every request** carries `Authorization: Bearer <token>`.
4. **Every service verifies the token itself** (`SecurityConfig` + `spring-boot-starter-oauth2-resource-server`) using the same secret `app.jwt.secret`. The gateway does *not* trust anyone blindly - a request that skips the gateway is still checked.
5. **Authorization** is written on each controller method, for example
   `@PreAuthorize("hasAnyRole('ADMIN','FACULTY') or @authz.isOwner(authentication, #id)")` - staff, **or** the student whose id is inside the token.
6. **Service-to-service calls** - a Feign `RequestInterceptor` copies the incoming `Authorization` header, so `marks-service` can call `student-service` on behalf of the same user.
7. **Errors** - no/invalid token = `401`; wrong role = `403`; same message for an unknown user and a wrong password, so nobody can discover which usernames exist.

### JWT storage in the browser (a trade-off you should know)
| Option | Good | Bad |
|---|---|---|
| `localStorage` | survives closing the browser | any script on the page can read it (XSS), stays for ever |
| **`sessionStorage` + memory (used here)** | gone when the tab closes, survives a refresh | still readable by a script injected into the page |
| httpOnly cookie | JavaScript cannot read it at all | needs CSRF protection and a cookie-aware backend |

This project uses **memory + `sessionStorage`**, and logs out automatically when the token expires or the server answers 401.
In a production system the better choice is an **httpOnly, Secure, SameSite cookie**, and a short-lived token with a refresh token.

**Known limits (be honest about them):** the secret is in `application.properties` so the project runs on any machine - in real life it comes from an environment variable (`JWT_SECRET` is already supported) or a vault; there is no logout-on-server (tokens simply expire); no refresh tokens; the practice users are seeded in code.

## 9. Kafka notifications

* `marks-service` publishes to **`marks-events`** when marks are **added** (`MARKS_ADDED`) or **changed** (`MARKS_UPDATED`). The message key is the student id, so one student's events stay in order.
* `student-service` has a `@KafkaListener` on that topic and saves a row in the `notifications` table.
* The student sees them at `GET /students/{id}/notifications` (the "Notifications" box on the dashboard).
* If Kafka is down, saving marks **still works** (the publish error is logged, not thrown). The existing `student-events` topic (a new student registers) is kept from Day 12.

## 10. What happens when a service is down

I stopped `course-service` while everything else was running, then called `GET /api/students/1/courses`:

```
BEFORE  [{"courseId":1,"title":"Java Programming","credits":4,"faculty":"Dr. Anand","fallback":false}, ...]   HTTP 200
AFTER   [{"courseId":1,"title":"Course details are temporarily unavailable","credits":0,"faculty":null,"fallback":true}, ...]   HTTP 200
GET /api/students           -> HTTP 200   (does not depend on course-service)
GET /api/marks/report/1     -> HTTP 503   "A dependent service is unavailable. Please try again later."
```
The **Resilience4J circuit breaker** in `student-service` returns a safe fallback instead of an error page; services that cannot do anything useful without the missing data answer a clear `503` JSON message.

## 11. API reference

All paths go through the gateway (`http://localhost:8080`). Import **`documentation/Capstone.postman_collection.json`** into Postman: run the first folder to log in (the three tokens are saved automatically), then run the rest - every request has a test that checks the expected status code (200, 201, 400, 401, 403, 404).

| Method | Path | Who | Notes |
|---|---|---|---|
| POST | `/api/auth/login` | public | returns `token`, `role`, `studentId` |
| GET | `/api/auth/me` | any login | who the token says I am |
| POST | `/api/auth/users` | ADMIN | create a login (`ADMIN`, `FACULTY`, `STUDENT` + `studentId`) |
| GET / POST | `/api/students` | staff / ADMIN | list / register |
| GET | `/api/students/{id}` | staff or owner | |
| PUT / DELETE | `/api/students/{id}` | ADMIN | |
| POST | `/api/students/{id}/courses/{courseId}` | staff | enrol |
| GET | `/api/students/{id}/courses` | staff or owner | course details via Feign + circuit breaker |
| GET | `/api/students/{id}/notifications` | staff or owner | created from Kafka events |
| GET / POST | `/api/courses` | any login / ADMIN | |
| PUT / DELETE | `/api/courses/{id}` | ADMIN | |
| GET / POST | `/api/marks` | staff | list / enter marks |
| GET | `/api/marks/student/{id}`, `/api/marks/report/{id}` | staff or owner | report = student + courses + marks |
| GET | `/api/marks/course/{id}` | staff | |
| PATCH | `/api/marks/{id}/score?value=90` | staff | publishes `MARKS_UPDATED` |
| DELETE | `/api/marks/{id}` | ADMIN | |

Swagger UI of each service (needs no token to open, but "Try it out" needs one): <http://localhost:8081/swagger-ui.html>, `8082`, `8083`.

## 12. Tests

Run any module with `./mvnw test` (no MySQL or Kafka needed - tests use an in-memory H2 database and mocks), and the front end with `npm test`.

| Module | Tests | What they prove |
|---|---:|---|
| `student-service` | 23 | CRUD, validation, circuit breaker, **login (BCrypt + JWT), 401/403 per role, student sees only own record, only admin creates users**, notification text |
| `course-service` | 10 | CRUD + **every role may read, only admin may write** |
| `marks-service` | 13 | marks rules + **student cannot list or enter marks, only reads own, only admin deletes** |
| `api-gateway` | 1 | the four routes (students, courses, marks, **auth**) exist |
| `eureka-server` | 1 | the registry starts |
| `frontend` | 15 | token helper, login errors, redirect to login, token sent with each call, role-based menu, blocked admin URL, form validation, 401 auto-logout |
| **Total** | **63** | |

The security tests in `student-service` use **real tokens from `/auth/login`**; the other services simulate a valid token for each role (`jwt().authorities(...)`).

## 13. Real outputs from my run

<details>
<summary><b>Show the saved output</b></summary>

This is the full stack running on my machine (checks done with `curl` through the gateway; saved in `documentation/live-security-run.txt`):

```
no token  GET /students      : 401
bad login POST /auth/login   : 401
admin     GET /students      : 200
faculty   GET /students      : 200
faculty   POST /students     : 403
student   GET /students      : 403
student   GET /students/1 own: 200
student   GET /students/2    : 403
student   GET /courses       : 200
student   POST /courses      : 403
--- faculty enters marks for student 1 / course 1
{"timestamp":"2026-12-17T23:53:39.591835","status":409,"error":"Conflict","message":"Marks already exist for this student and course","path":"/marks","fieldErrors":null}
student   own report         : 200
student   other's marks      : 403
--- notifications for student 1 (created from the Kafka event):
[]
```
The `409` is correct: marks for that student and course already existed from an earlier step, so no new event was published and the notification list was still empty at that moment.
A moment later a score change (`MARKS_UPDATED`) produced the notification
`"Your marks for Java Programming were updated: 95.0 (grade A+)"` (see the student screenshot in section 7).

</details>

## 14. Show the data in MySQL

<details>
<summary><b>Show the saved output</b></summary>

Open MySQL Workbench and run `database/show-data.sql`. My run produced:

```
id	username	password_hash_start	role	student_id
1	rajiya	$2a$10$1HwLJ8k/6qu1/	STUDENT	1
2	ravi	$2a$10$EosZXqumXN9rk	STUDENT	2
3	admin	$2a$10$abtvZXw9i5DjM	ADMIN	NULL
4	faculty	$2a$10$NRQzBZgwG6XkG	FACULTY	NULL
notification_id	created_at	message	student_id
1	2026-12-17 18:23:52.324004	Your marks for Java Programming were updated: 95.0 (grade A+)	1
2	2026-12-17 18:27:11.240456	Your marks for Spring Boot Microservices were published: 88.0 (grade A)	1
```
Notice that `password_hash` is a long BCrypt string - the real password is not stored anywhere.

</details>

## 15. Mapping to the lab exercises

| Lab area | Where to find it |
|---|---|
| Setup and architecture | `eureka-server`, `api-gateway`, section 2, `documentation/architecture.svg` |
| Backend microservices | `student-service`, `course-service`, `marks-service`, `database/microservices.sql` |
| Communication and security | OpenFeign + token forwarding, **JWT login**, **role-based access**, sections 3 and 8 |
| Frontend | `frontend/` - Login, Dashboard, Student Registration, Course Management, Marks Management |
| Kafka and advanced features | `marks-events` / `student-events`, notifications, circuit breaker (section 10) |
| Testing, debugging and GenAI | Section 12, `documentation/Capstone.postman_collection.json`, Day-13 evaluation of AI answers |

## 16. Questions your teacher may ask

<details>
<summary><b>Open the questions and answers</b></summary>

**What is a JWT?** A signed text token with three parts (header, payload, signature). The server signs it at login; later it only checks the signature, so it needs no session memory.

**Can I read the data inside a JWT?** Yes - the payload is only Base64-encoded, not encrypted. So never put passwords in it. The *signature* is what stops anyone changing the role.

**401 or 403?** 401 = "I do not know who you are" (no or bad token). 403 = "I know who you are, but you may not do this".

**Why does every service check the token, not only the gateway?** Defence in depth: if someone reaches a service directly (port 8082), it is still protected.

**What is BCrypt?** A one-way, salted hash made to be slow, so stolen hashes are hard to crack. We compare by hashing the typed password again (`matches`), we never decrypt.

**How does a student only see their own marks?** The token contains `studentId`. `@authz.isOwner(authentication, #id)` compares it with the id in the URL.

**How does the token reach `student-service` when `marks-service` calls it?** A Feign `RequestInterceptor` copies the `Authorization` header of the incoming request onto the outgoing one.

**Why Kafka and not another REST call for notifications?** The marks service should not fail or wait because notifications are slow. It publishes an event and moves on; any number of services can react later.

**What does the circuit breaker do?** After repeated failures it stops calling the broken service for a while and returns a fallback, so one failure does not take down everything.

**Where is the weak spot of this design?** The shared secret (all services can *create* tokens, not only verify), the token in the browser, and no refresh/revocation. A production design would use an identity provider (OAuth2 / OpenID Connect) with asymmetric keys.

</details>

## 17. Troubleshooting

<details>
<summary><b>Open the troubleshooting table</b></summary>

| Problem | Fix |
|---|---|
| `Access denied for user 'root'` | Wrong MySQL password - Step 2 |
| `Communications link failure` | MySQL is not running |
| Browser shows "Cannot reach the backend" | Gateway not started, or still starting - wait and refresh |
| `503` for the first minute | The gateway has not yet read the Eureka registry - wait 30-60 seconds |
| `401` right after login works | Token expired (1 hour) - log in again |
| `403` on a page | That role is not allowed - this is correct behaviour |
| Port already in use | Stop the other program, or `bash scripts/stop-all.sh` |
| Kafka errors in the logs | Docker Desktop is not running (`docker compose up -d`). Marks still save |
| Changed users but old ones remain | The seed only runs when the tables are empty; delete the databases (`DROP DATABASE studentdb;`) to start fresh |

</details>

## 18. Project structure

```
Capstone-Project/
├── eureka-server/         service registry
├── api-gateway/           routes /api/** (students, courses, marks, auth)
├── student-service/       students, login + JWT, users, notifications (Kafka consumer)
├── course-service/        courses
├── marks-service/         marks, report, Kafka producer
├── frontend/              React app (Vite) + screenshots/
├── database/              microservices.sql (tables) and show-data.sql (queries to show)
├── documentation/         architecture.svg, Postman collection, real outputs, banner
├── scripts/               start-all / stop-all
└── docker-compose.yml     Kafka
```
Every service has the same layers: `controller` -> `service` -> `repository` -> `model`, plus `dto`, `exception` (one JSON error format), `config` (security) and, where needed, `client` (Feign) and `event` (Kafka).

## 19. Notes on how this was built

* This project, like the other days in this repository, was **written with the help of an AI assistant** (Claude), then compiled, tested and run on a real machine; the outputs and screenshots above are from those runs.
* Please make sure you follow your institute's rules on AI assistance for graded work, and be ready to **explain every part yourself** - section 16 is a good place to start.
* Front-end design: a calm "campus operations console" look (deep navy header, teal accent, amber highlights) with plain CSS variables - no UI library.
