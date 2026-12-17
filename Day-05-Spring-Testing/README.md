<p align="center"><img src="docs/banner.svg" alt="Day 05 - Spring Testing and Mocking" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/JUnit-5-25A162?style=flat-square" alt="JUnit 5">
  <img src="https://img.shields.io/badge/Mockito-mocks-78A641?style=flat-square" alt="Mockito">
  <img src="https://img.shields.io/badge/MockMvc-integration-6DB33F?style=flat-square" alt="MockMvc">
  <img src="https://img.shields.io/badge/Tests-24%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 05 · Spring Testing and Mocking

**24 automated tests prove that the Student API works, without anyone clicking in Postman.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Expected test results](#expected-test-results)
5. [Test files explained](#test-files-explained)
6. [Concepts explained simply](#concepts-explained-simply)
7. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

The application code is the same as Day 04. This day adds **tests** at three levels:

```mermaid
flowchart TB
    subgraph U["1. Unit test - StudentServiceTest"]
        direction LR
        A["StudentService<br/>(real)"] --> B["StudentRepository<br/>(Mockito mock)"]
    end
    subgraph W["2. Web layer test - StudentControllerWebLayerTest"]
        direction LR
        C["StudentController<br/>(real)"] --> D["StudentService<br/>(Mockito mock)"]
    end
    subgraph I["3. Integration test - StudentControllerIntegrationTest"]
        direction LR
        E["MockMvc"] --> F["Controller + Service + Repository<br/>(all real)"] --> G[("H2 database")]
    end
```

| Level | Speed | What is real | What is fake |
|---|---|---|---|
| Unit | very fast | the service | the repository |
| Web layer | fast | the controller and exception handler | the service |
| Integration | slower | everything | only the HTTP network (MockMvc) and the database is H2 |

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | JUnit test cases for `StudentService` | [`StudentServiceTest.java`](src/test/java/com/wipro/student/service/StudentServiceTest.java) |
| 2 | Student creation | `createStudent`, `createDuplicateEmail`, `createInvalidMarks` |
| 2 | Student retrieval | `getStudentById`, `getAllStudents` |
| 2 | Student not found | `studentNotFound` |
| 2 | Student deletion | `deleteStudent`, `deleteMissingStudent` |
| 3 | Mockito: `@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, `verify()` | all used in `StudentServiceTest` |
| 4 | Integration tests for REST endpoints with MockMvc | [`StudentControllerIntegrationTest.java`](src/test/java/com/wipro/student/controller/StudentControllerIntegrationTest.java) |

## How to run it (step by step)

### 1. Install the tools (one time)
Only the **JDK 17** is needed to run the tests. The tests use a temporary in-memory H2 database, so MySQL does not have to be running.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-05-Spring-Testing
```

### 3. Run all the tests
**Windows:** `mvnw.cmd test`  
**Mac / Linux:** `./mvnw test`

The first run downloads libraries. At the end you should see:

```text
Tests run: 24, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

### 4. Run one test class only
```bash
./mvnw test -Dtest=StudentServiceTest
```

### 5. (Optional) run the real application with MySQL
Same as Day 04: set your password in `application.properties`, then `./mvnw spring-boot:run`. The Postman collection in [`postman/`](postman/Day-05-Student-API.postman_collection.json) works against it. To show data, run `SELECT * FROM studentdb.students;` in MySQL Workbench.

## Expected test results

| Test class | Tests | Purpose |
|---|---|---|
| `StudentServiceTest` | 9 | Unit tests with Mockito |
| `StudentControllerWebLayerTest` | 2 | Controller with a mocked service |
| `StudentControllerIntegrationTest` | 8 | Full REST flow with MockMvc |
| `ExceptionHandlingTest` | 5 | Error responses (from Day 04) |
| **Total** | **24** | all passing |

## Test files explained

A Mockito test has three steps: **arrange** (set up fakes), **act** (call the method), **assert/verify** (check the result).

```java
@Test
void createStudent() {
    // arrange: when the service asks the repository, give these answers
    when(repository.existsByEmail("asha@x.com")).thenReturn(false);
    when(repository.save(any(Student.class))).thenReturn(student(1L, "Asha", "asha@x.com", 80));

    // act
    Student saved = service.create(input);

    // assert + verify
    assertThat(saved.getStudentId()).isEqualTo(1L);
    verify(repository).save(input);          // save() was called exactly once
}
```

## Screenshots

This day is about tests, so the proof is the test report. Run `./mvnw test` on your computer and save a screenshot of the terminal showing `Tests run: 25, Failures: 0, Errors: 0` in a `screenshots/` folder in this project, then list it here.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Unit test** | Tests one class alone. |
| **Integration test** | Tests several parts working together. |
| **JUnit 5** | The Java testing framework. `@Test` marks a test method. |
| **Mock** | A fake object that returns the answers we program, so no real database is needed. |
| **`@Mock`** | Creates the fake. |
| **`@InjectMocks`** | Creates the real class under test and injects the fakes into it. |
| **`when(...).thenReturn(...)`** | "When this method is called, return this value." |
| **`verify(...)`** | Checks that a method was called (once, never, N times). |
| **MockMvc** | Sends fake HTTP requests to the controller without starting a real server. |
| **`@SpringBootTest`** | Starts the whole Spring application for the test. |
| **`@WebMvcTest`** | Starts only the web layer. |
| **`@MockitoBean`** | Puts a Mockito mock into the Spring context. |
| **`@Transactional` on a test** | Undoes every change after each test. |
| **H2** | A small in-memory database used only for tests. |

## Questions your teacher may ask

**What is the difference between `@Mock` and `@MockitoBean`?** `@Mock` is plain Mockito (no Spring). `@MockitoBean` adds the mock into the Spring application context, replacing the real bean.

**Why mock the repository in a service test?** So the test is fast, needs no database, and fails only when the service logic is wrong.

**What does `verify(repository, never()).save(any())` prove?** That nothing was saved when the email was a duplicate.

**What is the difference between `@SpringBootTest` and `@WebMvcTest`?** `@SpringBootTest` loads everything. `@WebMvcTest` loads only controllers, so it is faster.

**What is the arrange-act-assert pattern?** Prepare data, run the code, check the result.

**Why use H2 for tests?** It starts in memory in milliseconds, needs no installation, and is wiped after the tests.
