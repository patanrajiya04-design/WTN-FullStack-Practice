<p align="center"><img src="docs/banner.svg" alt="Day 03 - JPA Advanced Operations" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Spring%20Data-JPA-6DB33F?style=flat-square" alt="JPA">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/Tests-4%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 03 · Spring Data JPA Advanced Operations

**Pagination, sorting, the three relationship types (One-to-One, One-to-Many, Many-to-Many) and custom JPQL queries on the Student database.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Show the data in MySQL](#show-the-data-in-mysql)
5. [API reference](#api-reference)
6. [Project layout](#project-layout)
7. [Concepts explained simply](#concepts-explained-simply)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

The database now has five tables connected by relationships.

```mermaid
erDiagram
    DEPARTMENTS ||--o{ STUDENTS : "has many (One-to-Many)"
    STUDENTS ||--|| ADDRESSES : "has one (One-to-One)"
    STUDENTS }o--o{ COURSES : "enrol in (Many-to-Many)"
    STUDENT_COURSES }o--|| STUDENTS : ""
    STUDENT_COURSES }o--|| COURSES : ""
    STUDENTS {
        bigint student_id PK
        varchar student_name
        varchar email
        double marks
        bigint address_id FK
        bigint department_id FK
    }
    DEPARTMENTS { bigint department_id PK
        varchar name }
    ADDRESSES { bigint address_id PK
        varchar street
        varchar city
        varchar pincode }
    COURSES { bigint course_id PK
        varchar title
        int credits }
    STUDENT_COURSES { bigint student_id FK
        bigint course_id FK }
```

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Display students page by page | `GET /students/page` ([controller](src/main/java/com/wipro/student/controller/StudentController.java)) |
| 1 | Sort by name, sort by marks | `GET /students/sort/name`, `/students/sort/marks` |
| 1 | Students of a department | `GET /students/department/{name}` |
| 2 | Student and Address: One-to-One | [`Student.java`](src/main/java/com/wipro/student/model/Student.java) `@OneToOne` |
| 2 | Department and Students: One-to-Many | [`Department.java`](src/main/java/com/wipro/student/model/Department.java) `@OneToMany` |
| 2 | Students and Courses: Many-to-Many | [`Course.java`](src/main/java/com/wipro/student/model/Course.java) `@ManyToMany` |
| 3 | Custom JPQL queries | [`StudentRepository.java`](src/main/java/com/wipro/student/repository/StudentRepository.java) `@Query` |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman. See the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-03-JPA-Advanced
```

### 3. Put your MySQL password in the project
In `src/main/resources/application.properties` set `spring.datasource.password=` to your root password.

### 4. Start with a clean database
Day 02 used the same database name with a different table layout. If you ran Day 02 before, open MySQL Workbench once and run:
```sql
DROP DATABASE IF EXISTS studentdb;
```
The app re-creates everything (tables and sample data) when it starts.

### 5. Start the application
**Windows:** `mvnw.cmd spring-boot:run`  
**Mac / Linux:** `./mvnw spring-boot:run`

Wait for `Started StudentApplication`.

### 6. Try it
Open <http://localhost:8080/students/page?page=0&size=2&sortBy=marks&direction=desc> or import the [Postman collection](postman/Day-03-JPA-Advanced.postman_collection.json).

### Run the tests
```bash
./mvnw test        # Windows: mvnw.cmd test
```
Expected: `Tests run: 4, Failures: 0`. The tests use an in-memory H2 database.

## Show the data in MySQL

```sql
USE studentdb;
SELECT * FROM students;
SELECT * FROM departments;
SELECT * FROM courses;
SELECT * FROM student_courses;   -- the Many-to-Many link table
```

Show the relationships with joins (all of these are in [`database/studentdb.sql`](database/studentdb.sql)):

```sql
-- One-to-Many: students per department
SELECT d.name, COUNT(*) AS students
FROM departments d JOIN students s ON s.department_id = d.department_id
GROUP BY d.name;
```
| name | students |
|---|---|
| CSE | 2 |
| ECE | 2 |
| IT | 1 |

```sql
-- Many-to-Many: who takes which course
SELECT s.student_name, c.title
FROM students s
JOIN student_courses sc ON sc.student_id = s.student_id
JOIN courses c ON c.course_id = sc.course_id;
```

## API reference

| Method | URL | Feature |
|---|---|---|
| GET | `/students/page?page=0&size=3&sortBy=marks&direction=desc` | **Pagination + sorting** |
| GET | `/students/sort/name?direction=asc` | sort by name |
| GET | `/students/sort/marks?direction=desc` | sort by marks |
| GET | `/students/department/CSE?page=0&size=10` | students of a department (paged) |
| POST | `/students` | create student (send `department` and `address` inside the JSON) |
| POST / DELETE | `/students/{studentId}/courses/{courseId}` | enrol / un-enrol (Many-to-Many) |
| GET | `/departments`, `/departments/{id}/students` | One-to-Many |
| GET | `/courses`, `/courses/{id}/students` | Many-to-Many |
| GET | `/students/top-scorers?min=85` | JPQL: `marks >= min` ordered high to low |
| GET | `/students/search?keyword=raj` | JPQL: name contains text (`LIKE`) |
| GET | `/students/by-course?title=Java Programming` | JPQL: `JOIN` with courses |
| GET | `/students/by-city?city=Vijayawada` | JPQL: through the address |
| GET | `/students/statistics` | JPQL: `GROUP BY` department with `AVG` and `COUNT` |

**Real output of `GET /students/statistics`:**
```json
[{"department":"CSE","averageMarks":90.25,"studentCount":2},
 {"department":"ECE","averageMarks":78.5,"studentCount":2},
 {"department":"IT","averageMarks":64.5,"studentCount":1}]
```

**Creating a student with relationships (POST body):**
```json
{
  "studentName": "Asha Verma",
  "email": "asha@example.com",
  "marks": 81,
  "department": { "departmentId": 1 },
  "address": { "street": "9 Main St", "city": "Vijayawada", "pincode": "520010" }
}
```

## Screenshots

Captured from the running application in a browser (the browser's own JSON view with *Pretty-print* ticked). The address of each request is written under the picture.

| JPQL statistics per department | Departments |
|---|---|
| ![JPQL statistics per department](screenshots/01-department-statistics-jpql.jpg) | ![Departments](screenshots/02-departments-list.jpg) |
| `GET /students/statistics` | `GET /departments` |

*(Captured with the app on port 18090 because 8080 was busy on the development machine. On your computer use port 8080.)*

> **Add your own:** the Postman (and MySQL Workbench, from Day 02) screenshots must be taken on your own computer while you follow the steps above. Save them in this `screenshots/` folder and list them here.

## Project layout

```text
Day-03-JPA-Advanced/
├── database/studentdb.sql          tables, sample data, join queries
├── postman/                        Postman collection (14 requests)
└── src/main/java/com/wipro/student/
    ├── DataLoader.java             sample data
    ├── model/                      Student, Address, Department, Course
    ├── repository/                 StudentRepository (JPQL), DepartmentRepository, CourseRepository
    ├── service/StudentService.java pagination, sorting, enrolment
    └── controller/                 Student, Department, Course controllers
```

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Pageable / PageRequest** | "Give me page 2 with 5 rows each". The database only returns those rows. |
| **Page** | The result: the rows plus `totalElements`, `totalPages`, and page number. |
| **Sort** | Orders rows by a field, ascending or descending. |
| **`@OneToOne`** | One student has one address. The `students` table keeps `address_id`. |
| **`@OneToMany` / `@ManyToOne`** | One department has many students. The "many" side (`students`) holds the foreign key `department_id`. |
| **`@ManyToMany` + `@JoinTable`** | Many students take many courses. A third table `student_courses` stores the pairs. |
| **`mappedBy`** | Says "the other class owns this relationship", so no extra column is created here. |
| **`cascade = ALL`** | Saving the student also saves its address. |
| **`@JsonIgnore`** | Stops an endless JSON loop (student, department, students, student, ...). |
| **JPQL** | SQL-like language written against Java classes (`Student s`) instead of tables. |

## Questions your teacher may ask

**What is the difference between JPQL and SQL?** JPQL uses entity class and field names and is database independent. SQL uses table and column names.

**What is the owning side of a relationship?** The side that has the foreign key column. For Department and Student it is `Student` (`@ManyToOne`), and `Department` uses `mappedBy`.

**How does `Page` differ from `List`?** `Page` also tells you the total number of rows and pages, so a UI can show page numbers.

**Why is a third table needed for Many-to-Many?** One column cannot hold many ids. The join table has one row per student and course pair.

**What does `cascade` do?** It applies an operation (save, delete) on the parent to the related child entity too.

**What is the N+1 problem?** Loading a list and then running one extra query for each item's relationship. It is solved with `JOIN FETCH` or entity graphs.
