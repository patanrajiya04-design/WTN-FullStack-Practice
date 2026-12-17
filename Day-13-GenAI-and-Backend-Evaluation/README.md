<p align="center"><img src="docs/banner.svg" alt="Day 13 - GenAI and Backend Evaluation" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/GenAI-assisted-8B5CF6?style=flat-square" alt="GenAI">
  <img src="https://img.shields.io/badge/Test%20cases-14%2F14%20passed-brightgreen?style=flat-square" alt="Tests">
  <img src="https://img.shields.io/badge/SQL-verified%20on%20MySQL-4479A1?style=flat-square" alt="SQL">
  <img src="https://img.shields.io/badge/Mini%20project-complete-06B6D4?style=flat-square" alt="Mini project">
</p>

# Day 13 · GenAI and Backend Evaluation

**We use a generative AI assistant as a helper (test ideas, error explanation, SQL, code review) and then CHECK everything it says by running it. An AI answer is a draft, not a fact.**

> **Honest note:** the AI responses below were written by an AI assistant (Claude). The test results, SQL results and error messages are **real outputs** captured from this project on MySQL 8. Rajiya must still be able to explain every line in her own words.

## Table of contents
1. [Lab exercises covered](#lab-exercises-covered)
2. [Exercise 1: AI-generated REST API test cases](#exercise-1-ai-generated-rest-api-test-cases)
3. [Exercise 2: AI explains a Spring Boot exception](#exercise-2-ai-explains-a-spring-boot-exception)
4. [Exercise 3: AI-generated SQL, verified](#exercise-3-ai-generated-sql-verified)
5. [Exercise 4: AI code review of a service class](#exercise-4-ai-code-review-of-a-service-class)
6. [Exercise 5: Backend mini project](#exercise-5-backend-mini-project)
7. [How to repeat these steps on your computer](#how-to-repeat-these-steps-on-your-computer)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Use GenAI to generate sample REST API test cases | [below](#exercise-1-ai-generated-rest-api-test-cases), runnable script [`test-cases/student-api-tests.sh`](test-cases/student-api-tests.sh) |
| 2 | Use GenAI to explain a Spring Boot exception and suggest debugging steps | [below](#exercise-2-ai-explains-a-spring-boot-exception) |
| 3 | Generate sample SQL queries and verify their correctness | [below](#exercise-3-ai-generated-sql-verified), file [`sql/genai-queries.sql`](sql/genai-queries.sql) |
| 4 | Ask GenAI to review a Spring Boot service class | [below](#exercise-4-ai-code-review-of-a-service-class) |
| 5 | Complete the backend mini-project | [below](#exercise-5-backend-mini-project) |

## Exercise 1: AI-generated REST API test cases

**Prompt used:**
> I have a Spring Boot REST API for students: `GET/POST /students`, `GET/PUT/DELETE /students/{id}`. A student has `studentName`, `department` and a unique `email`, all required, and the email must be valid. Generate test cases covering normal use, validation errors, missing data and bad input. For each give the request and the expected HTTP status.

**AI response (summary), 14 test cases in 4 groups:**
- *Happy path:* list all, get one, create valid, update.
- *Not found:* get / update / delete an id that does not exist should give 404.
- *Validation:* blank name, invalid email, missing department, malformed JSON should give 400; duplicate email should give 409.
- *Edge cases:* a non-numeric id (`/students/abc`) should give 400; a client-supplied `studentId` in the body must be ignored.

**Verification: we ran every case against the real running service** (`student-service` with MySQL). Real result:

| ID | Test case | Expected | Got | Result |
|---|---|---|---|---|
| TC01 | List all students | 200 | 200 | PASS |
| TC02 | Get existing student 1 | 200 | 200 | PASS |
| TC03 | Get student that does not exist (999) | 404 | 404 | PASS |
| TC04 | Create a valid student | 201 | 201 | PASS |
| TC05 | Create with duplicate email | 409 | 409 | PASS |
| TC06 | Create with blank name | 400 | 400 | PASS |
| TC07 | Create with invalid email | 400 | 400 | PASS |
| TC08 | Create with missing department | 400 | 400 | PASS |
| TC09 | Create with malformed JSON | 400 | 400 | PASS |
| TC10 | Update student 1 | 200 | 200 | PASS |
| TC11 | Update a student that does not exist | 404 | 404 | PASS |
| TC12 | Delete a student that does not exist | 404 | 404 | PASS |
| TC13 | Id is not a number | 400 | 400 | PASS |
| TC14 | Create ignores a client-supplied id | 201 | 201 | PASS |

`PASS=14 FAIL=0`

**What we learned by checking:** TC13 passes the status, but the body is Spring's plain default (`{"status":400,"error":"Bad Request","path":"/students/abc"}`) without our friendly `message` field, because our `GlobalExceptionHandler` does not handle `MethodArgumentTypeMismatchException`. A test that only checks the status code would miss this. (Listed in the improvements of Exercise 4.)

## Exercise 2: AI explains a Spring Boot exception

**The real error.** Start the student service with a wrong MySQL password. (We reproduced it with `--spring.datasource.password=wrongpass`.) The console prints a long stack trace. The important lines are:

```text
ERROR ... SqlExceptionHelper : Access denied for user 'root'@'...' (using password: YES)
org.hibernate.exception.GenericJDBCException: unable to obtain isolated JDBC connection [Access denied for user 'root'@'...' (using password: YES)]
Caused by: java.sql.SQLException: Access denied for user 'root'@'...' (using password: YES)
ERROR ... SpringApplication : Application run failed
Caused by: org.hibernate.HibernateException: Unable to determine Dialect without JDBC metadata
   (please set 'jakarta.persistence.jdbc.url' for common cases or 'hibernate.dialect' ...)
```
(The part after `@` is an address that differs on every computer.)

**Prompt used:**
> My Spring Boot app (Spring Data JPA, MySQL) fails at startup with this stack trace: [pasted the trace]. Explain what it means in simple words and give debugging steps in order.

**AI response (summary):**
1. **Read the stack trace from the BOTTOM.** The last `Caused by` is the first real cause. The top lines ("Application run failed", "Unable to determine Dialect") are only the *consequence*.
2. **Root cause:** `Access denied for user 'root' (using password: YES)`. MySQL refused the login. The app reached MySQL (so the server is running and the port is right), but the username or password is wrong.
3. **Why the dialect message appears:** Hibernate asks the database for its version to choose the SQL dialect. It could not connect, so it could not ask. The dialect error is not a separate problem.
4. **Debugging steps:**
   - Check `spring.datasource.username` and `spring.datasource.password` in `application.properties`.
   - Test the same password in MySQL Workbench or with `mysql -u root -p`. If that fails too, the password is wrong, not the code.
   - Check the URL (`jdbc:mysql://localhost:3306/studentdb`): host, port, database name.
   - If the password was changed, reset it in MySQL, then restart the app.
   - Do not "fix" it by changing Hibernate settings; the dialect line is a side effect.

**Verification:** we reproduced it on purpose with the wrong password, which produced exactly the lines above. With the correct password the same application starts normally. This is the most common error when running these projects, so it is also written in the [MySQL setup guide](../docs/MYSQL-SETUP.md).

## Exercise 3: AI-generated SQL, verified

**Prompt used:**
> Tables: `students(student_id, student_name, department, email)`, `student_courses(student_id, course_id)`, `marks(marks_id, student_id, course_id, score)`. Write MySQL queries for: students per department; courses per student including students with none; students whose name starts with R; average score per student of 80 or more; the highest score; duplicate emails.

**Verification method:** run each query on the real data, then check the numbers by hand and against the REST API (`GET /students` returned 6 students and `SELECT COUNT(*) FROM students` returned 6). All queries are in [`sql/genai-queries.sql`](sql/genai-queries.sql). Real results:

**Q1, students per department**
```sql
SELECT department, COUNT(*) AS total_students FROM students GROUP BY department ORDER BY total_students DESC, department;
```
| department | total_students |
|---|---|
| IT | 3 |
| CSE | 2 |
| ECE | 1 |

**Q2, courses per student (LEFT JOIN so students with zero courses still appear)**
```sql
SELECT s.student_name, COUNT(sc.course_id) AS courses_enrolled
FROM students s LEFT JOIN student_courses sc ON sc.student_id = s.student_id
GROUP BY s.student_id, s.student_name ORDER BY courses_enrolled DESC, s.student_name;
```
| student_name | courses_enrolled |
|---|---|
| Rajiya Patan | 2 |
| Ravi Kumar | 1 |
| Id Hacker | 0 |
| Id Hacker2 | 0 |
| Sneha Reddy | 0 |
| Test One | 0 |

(Checked by hand: Rajiya has courses 1 and 2, Ravi has course 3. With a plain `JOIN` the four students with 0 courses would disappear, which is why `LEFT JOIN` is correct here.)

**Q3, names starting with R and `@example.com`:** returns `Rajiya Patan` and `Ravi Kumar`.

**Q4, average of 80 or more** (on `marksdb.marks`)
```sql
SELECT student_id, ROUND(AVG(score),2) AS average, MAX(score) AS best, COUNT(*) AS subjects
FROM marks GROUP BY student_id HAVING AVG(score) >= 80 ORDER BY average DESC;
```
| student_id | average | best | subjects |
|---|---|---|---|
| 1 | 88.75 | 92 | 2 |

Check: student 1 has 92 and 85.5, so (92 + 85.5) / 2 = 88.75. Student 2 has only 71, so `HAVING` correctly removes it. (`HAVING` filters groups; `WHERE` cannot use `AVG`.)

**Q5, the highest score:** `SELECT * FROM marks WHERE score = (SELECT MAX(score) FROM marks)` returns row `marks_id 1, course 1, score 92, student 1`.

**Q6, duplicate emails:** returns no rows, which is correct because `email` is `UNIQUE`.

**Bonus check, is the email search fast?**
```sql
EXPLAIN SELECT * FROM students WHERE email = 'rajiya@example.com';
```
Result: `type = const`, `key = UK...` and `rows = 1`. MySQL uses the unique index and looks at one row, so no full table scan.

## Exercise 4: AI code review of a service class

**Prompt used:**
> Review this Spring Boot `StudentService` (create, update, delete, enroll, getCourseDetails). Point out bugs, risks and improvements, most important first. Do not rewrite everything.

**AI review of** [`StudentService.java`](../Day-11-Resilience4J-Circuit-Breaker/student-service/src/main/java/com/wipro/student/service/StudentService.java)

What is good: constructor injection, clear exceptions, the duplicate check, ignoring a client-supplied id, and the fallback check in `enroll`.

| # | Finding | Why it matters | Suggested improvement |
|---|---|---|---|
| 1 | **Check-then-save race on email.** `existsByEmail` then `save` are two steps. Two simultaneous requests can both pass the check. | The database `UNIQUE` constraint will then throw `DataIntegrityViolationException`, which our handler does not map, so the user sees a 500. | Catch `DataIntegrityViolationException` and return 409; keep the constraint as the final guard. |
| 2 | **The JPA entity is returned directly** from the controller. | The API shape is tied to the table; any new column leaks. | Use a `StudentResponse` DTO (a record). |
| 3 | **`findAll()` has no paging.** | With thousands of students the response is huge. | Return `Page<Student>` using `Pageable` (as in Day 03). |
| 4 | **`getCourseDetails` calls course-service once per course** (N calls). | Slow, and many chances to fail. | Add a batch endpoint `GET /courses?ids=1,2,4` or cache. |
| 5 | **No `@Transactional`** on `enroll`, `update`, `delete`. | Reads and writes are not in one unit. | Add `@Transactional` to write methods. |
| 6 | **`delete` runs `findById` and then `deleteById`** (two queries). | Wasteful. | Use `existsById` and then delete. |
| 7 | **Deleting a student leaves marks in marks-service.** | Orphaned data across services. | Publish a `STUDENT_DELETED` Kafka event (Day 12 pattern) so marks-service cleans up. |
| 8 | **`MethodArgumentTypeMismatchException` is not handled** (found by test TC13). | `/students/abc` gives Spring's plain default body. | Add a handler that returns our `ErrorResponse`. |

**Our decision:** these were reviewed but **not changed**, on purpose. Each of them changes behaviour and would need new tests, so for the evaluation the working, tested version stays as it is. In an interview, being able to name these trade-offs is the point of the exercise.

## Exercise 5: Backend mini project

The mini project **is the Day 12 system**. Everything the lab asks for exists and was run:

| Requirement | Where it is |
|---|---|
| Student Registration Service | [`student-service`](../Day-12-Kafka-Event-Driven/student-service) |
| Course Management Service | [`course-service`](../Day-12-Kafka-Event-Driven/course-service) |
| Marks Management Service | [`marks-service`](../Day-12-Kafka-Event-Driven/marks-service) |
| Eureka Server | [`eureka-server`](../Day-12-Kafka-Event-Driven/eureka-server) |
| API Gateway | [`api-gateway`](../Day-12-Kafka-Event-Driven/api-gateway) |
| Resilience4J | `CourseLookupService` in student-service ([Day 11](../Day-11-Resilience4J-Circuit-Breaker)) |
| Kafka integration | producer in student-service, consumer in marks-service ([Day 12](../Day-12-Kafka-Event-Driven)) |
| MySQL database | `studentdb`, `coursedb`, `marksdb` |
| Swagger API documentation | `/swagger-ui.html` on each service |
| JUnit and Mockito testing | 29 tests in Day 12 (`./mvnw test` in each service) |

**Submission items:**

| Item | File |
|---|---|
| Source code | the folders above |
| GitHub repository | this repository |
| Postman collection | [`Day-12-Kafka.postman_collection.json`](../Day-12-Kafka-Event-Driven/postman) |
| Database scripts | [`microservices.sql`](../Day-12-Kafka-Event-Driven/database/microservices.sql) |
| Architecture diagram | [`docs/architecture.svg`](docs/architecture.svg) (below) |

![Architecture](docs/architecture.svg)

## How to repeat these steps on your computer

1. Run **Day 11** (or Day 12) following its README until `student-service` is up on port 8081.
2. Run the 14 REST test cases:
   ```bash
   cd Day-13-GenAI-and-Backend-Evaluation/test-cases
   bash student-api-tests.sh localhost:8081
   ```
   (On Windows use **Git Bash**, which is installed together with Git.) Expected last line: `PASS=14 FAIL=0`.
3. Run the SQL: open [`sql/genai-queries.sql`](sql/genai-queries.sql) in MySQL Workbench and press the lightning button. Your numbers differ if you added other students.
4. Reproduce the exception: in `student-service` `application.properties` type a wrong password, start the app, read the stack trace from the bottom, then put the correct password back.
5. **Take your own screenshots** of the terminal output and of Workbench and save them in [`screenshots/`](screenshots).

## Questions your teacher may ask

**How did you use GenAI in this project?** To suggest test cases, explain an error, write SQL and review code. Every result was checked: tests were run, SQL was run on real data and compared with hand calculation, and the review points were compared with the code.

**Can you trust what an AI says?** No, never blindly. It can be wrong or invent details, so we verify by running it.

**How do you read a Java stack trace?** From the bottom up. The last `Caused by` is the root cause.

**Why did the "Unable to determine Dialect" error appear with a wrong password?** Hibernate needs a connection to find out which database it talks to. No connection, no dialect. The real problem was the login.

**What is the difference between `WHERE` and `HAVING`?** `WHERE` filters rows before grouping. `HAVING` filters the groups after `GROUP BY` and can use `AVG`, `COUNT`.

**Why `LEFT JOIN` in Q2?** To keep students who have no courses. An inner `JOIN` would hide them.

**Name two improvements to `StudentService`.** Map the duplicate-email database exception to 409, and return DTOs with paging instead of raw entities.
