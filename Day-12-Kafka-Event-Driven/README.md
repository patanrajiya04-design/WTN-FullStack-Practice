<p align="center"><img src="docs/banner.svg" alt="Day 12 - Event-driven microservices with Kafka" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?style=flat-square" alt="Java 17">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Apache%20Kafka-events-EA580C?style=flat-square" alt="Kafka">
  <img src="https://img.shields.io/badge/Pattern-Producer%20%2F%20Consumer-8B5CF6?style=flat-square" alt="Pattern">
  <img src="https://img.shields.io/badge/Tests-29%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 12 · Event-Driven Communication with Apache Kafka

**When a student registers, student-service shouts "a student was registered!" into Kafka and moves on. marks-service hears it and prepares its own records, without being called.**

## Table of contents
1. [What is new?](#what-is-new)
2. [Lab exercises covered](#lab-exercises-covered)
3. [How to run it (step by step)](#how-to-run-it-step-by-step)
4. [Watch the event travel (real output)](#watch-the-event-travel-real-output)
5. [Show the data in MySQL](#show-the-data-in-mysql)
6. [The code](#the-code)
7. [Concepts explained simply](#concepts-explained-simply)
8. [Questions your teacher may ask](#questions-your-teacher-may-ask)

---

## What is new?

![Architecture](docs/architecture.svg)

```mermaid
sequenceDiagram
    participant C as Client
    participant S as student-service (PRODUCER)
    participant K as Kafka topic student-events
    participant M as marks-service (CONSUMER)
    C->>S: POST /students
    S->>S: save student in studentdb
    S-)K: publish STUDENT_REGISTERED (JSON)
    S-->>C: 201 Created (does not wait for marks-service)
    K-)M: deliver the event
    M->>M: save row in marksdb.registered_students
```

Why this differs from Feign (Day 09): Feign is a **question and answer** ("give me course 4", and I wait). Kafka is an **announcement** ("this happened"), and the sender neither waits nor knows who listens. If marks-service is down, the event waits in Kafka and is processed when it starts again.

## Lab exercises covered

| Exercise | Requirement | Where |
|---|---|---|
| 1 | Install and configure Apache Kafka | [`docker-compose.yml`](docker-compose.yml) or the manual steps below |
| 2 | Create a topic | `student-events`, [step 4](#4-create-the-topic-optional) |
| 3 | Producer in Student Service when a student registers | [`StudentEventPublisher.java`](student-service/src/main/java/com/wipro/student/event/StudentEventPublisher.java) |
| 4 | Consumer in Marks Service | [`StudentEventConsumer.java`](marks-service/src/main/java/com/wipro/marks/event/StudentEventConsumer.java) |
| 5 | Verify event-driven communication | [real output](#watch-the-event-travel-real-output) |

## How to run it (step by step)

### 1. Install the tools (one time)
JDK 17, MySQL Server with Workbench, Postman, and **Docker Desktop** (the easiest way to run Kafka): <https://www.docker.com/products/docker-desktop>. For MySQL follow the **[MySQL setup guide](../docs/MYSQL-SETUP.md)**.

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-12-Kafka-Event-Driven
```

### 3. Start Kafka
Open Docker Desktop and wait until it says "running". Then:
```bash
docker compose up -d
```
This downloads Kafka (version 4.3.1) the first time and starts one broker on `localhost:9092`. Check with `docker ps` (you should see `wtn-kafka-lab`).

> If port 9092 is already used on your computer, stop the other Kafka first.
> **Without Docker:** download Kafka from <https://kafka.apache.org/downloads>, unzip it and follow the "KRaft" quick start in its documentation (`kafka-storage.sh format`, then `kafka-server-start.sh config/server.properties`; on Windows use the `.bat` files in `bin\windows`). This route was **not tested** for this project, so Docker is recommended.

### 4. Create the topic (optional)
The topic is created automatically on first use. To create it by hand:
```bash
docker exec wtn-kafka-lab /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --topic student-events --partitions 1 --replication-factor 1
```

### 5. Put your MySQL password in the three services
Change `spring.datasource.password=root` in the `application.properties` of `student-service`, `course-service` and `marks-service`. If you ran an earlier day: `DROP DATABASE IF EXISTS studentdb; DROP DATABASE IF EXISTS coursedb; DROP DATABASE IF EXISTS marksdb;`

### 6. Start the microservices
**Mac / Linux:** `./start-all.sh` (stop with `./stop-all.sh`)  
**Windows:** five windows, in this order, each running `mvnw.cmd spring-boot:run`: `eureka-server`, `student-service`, `course-service`, `marks-service`, `api-gateway`.

Wait until <http://localhost:8761> shows four applications **UP** and then another 30 seconds.

![Eureka dashboard](screenshots/01-eureka-dashboard-four-services-up.jpg)

*(Captured on alternate ports 18761 and 18080-18083 because the development machine already used the standard ones.)*

### Run the tests (nothing needs to be running, not even Kafka)
```bash
cd student-service && ./mvnw test      # 12 tests
cd ../marks-service && ./mvnw test     # 8 tests
cd ../course-service && ./mvnw test    # 7 tests
```
The tests replace Kafka with mocks.

## Watch the event travel (real output)

**1. Before:** `GET http://localhost:8080/api/marks/registered-students` returns an empty list: `[]`

**2. Register a student:** `POST http://localhost:8080/api/students`
```json
{"studentName":"Aisha Khan","email":"aisha12696@example.com","department":"IT"}
```
Response `201 Created`:
```json
{"studentId":4,"studentName":"Aisha Khan","department":"IT","email":"aisha12696@example.com","courseIds":[]}
```

**3. student-service log** (the producer):
```text
StudentEventPublisher : Published to student-events: {"eventType":"STUDENT_REGISTERED","studentId":4,"studentName":"Aisha Khan","email":"aisha12696@example.com","department":"IT","timestamp":"2026-12-17T13:51:12.475833Z"}
```

**4. marks-service log** (the consumer), 38 milliseconds later, without anyone calling it:
```text
StudentEventConsumer  : Received student event: {"eventType":"STUDENT_REGISTERED","studentId":4,"studentName":"Aisha Khan", ... }
```

**5. After:** `GET http://localhost:8080/api/marks/registered-students`
```json
[{"studentId":4,"studentName":"Aisha Khan","email":"aisha12696@example.com","department":"IT","receivedAt":"2026-12-17T19:21:12.844045"}]
```

**6. The message inside Kafka** (read with the console consumer):
```bash
docker exec wtn-kafka-lab /opt/kafka/bin/kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic student-events --from-beginning --property print.key=true
```
```text
4   {"eventType":"STUDENT_REGISTERED","studentId":4,"studentName":"Aisha Khan","email":"aisha12696@example.com","department":"IT","timestamp":"2026-12-17T13:51:12.475833Z"}
```
(The text before the tab is the message **key**, the student id. The timestamp is in UTC, which is why it is 5 hours 30 minutes behind the log time above.) Topic details from `kafka-topics.sh --describe`: `Topic: student-events  PartitionCount: 1  ReplicationFactor: 1`.

## Show the data in MySQL

Script: [`database/microservices.sql`](database/microservices.sql) (includes the new `registered_students` table).
```sql
USE studentdb;  SELECT * FROM students;                 -- the student saved by the producer
USE marksdb;    SELECT * FROM registered_students;      -- the copy saved by the consumer
```
Real result of the second query:

| student_id | department | email | received_at | student_name |
|---|---|---|---|---|
| 4 | IT | aisha12696@example.com | 2026-12-17 13:51:12.844045 | Aisha Khan |

Two different services, two different databases, connected only by an event.

## The code

**Producer** (`student-service`): after a student is saved, it sends JSON text. The student id is the message key, so all events of one student stay in order.
```java
kafkaTemplate.send(topic, String.valueOf(s.getStudentId()), json);
```
**Consumer** (`marks-service`): a method that Spring calls for every new message.
```java
@KafkaListener(topics = "${app.kafka.topic}", groupId = "marks-service")
public void onStudentEvent(String message) { ... save a RegisteredStudent ... }
```
**Configuration:** `spring.kafka.bootstrap-servers=localhost:9092` in both services; the consumer uses `auto-offset-reset=earliest` so it also reads events sent while it was down.

**Important:** start Kafka BEFORE registering students. If Kafka is not running, the producer waits for it and the request is slow or fails. (This was not tested; it is why the run guide starts Kafka first.)

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Event** | A fact that already happened ("student registered"). |
| **Broker** | The Kafka server that stores and delivers messages. |
| **Topic** | A named channel (`student-events`), like a notice board. |
| **Producer** | The one who writes messages to a topic (student-service). |
| **Consumer** | The one who reads messages (marks-service). |
| **Consumer group** | Consumers with the same `groupId` share the work, and each message is handled once per group. |
| **Partition** | A topic can be split in parts to scale. Messages with the same key go to the same partition. |
| **Offset** | The position of a message in a partition. A consumer remembers how far it has read. |
| **Asynchronous** | The sender does not wait for the receiver. |

## Questions your teacher may ask

**Why Kafka and not another Feign call?** Feign makes student-service depend on marks-service being up and fast. With Kafka the services are decoupled in time: the sender finishes at once and the receiver catches up later.

**What is a topic, a producer and a consumer?** A topic is a channel, the producer writes to it, the consumer reads from it.

**What happens if marks-service is down when the event is sent?** Kafka keeps the message. When marks-service starts, it continues from its last offset and receives it.

**What is the message key used for?** Messages with the same key (the student id) go to the same partition, so they stay in order.

**What is a consumer group?** Several copies of marks-service with the same group id split the messages; each message is processed by only one copy.

**Synchronous vs asynchronous communication?** Feign/REST is synchronous: the caller waits for the answer. Kafka is asynchronous: the caller sends and continues.

**What are the disadvantages?** More infrastructure to run, and data becomes *eventually* consistent: for a short moment marks-service does not yet know about the new student.
