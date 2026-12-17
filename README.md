<p align="center"><img src="docs/banner.svg" alt="WTN Full Stack Practice" width="100%"></p>

<p align="center"><b>Wipro TalentNext day-wise hands-on lab, built around one Student Management System.</b></p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk&style=flat-square" alt="Java">
  <img src="https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white&style=flat-square" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white&style=flat-square" alt="MySQL">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white&style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/Kafka-events-231F20?logo=apachekafka&style=flat-square" alt="Kafka">
  <img src="https://img.shields.io/badge/days-33%20%2B%20capstone-1d7f4d?style=flat-square" alt="progress">
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#the-learning-path">Learning path</a> ·
  <a href="#all-projects">All projects</a> ·
  <a href="#tools-to-install-once">Tools</a> ·
  <a href="#how-each-folder-is-organised">Folder layout</a> ·
  <a href="#good-to-know">Good to know</a>
</p>

---


> **Please do not copy.** All rights reserved. This repository is one student's lab submission, published only for review. Copying it, or handing it in as your own work, is not allowed. See [LICENSE](LICENSE).

## Quick start

> Every day is a **standalone project**. Open a folder, read its `README.md`, copy the commands. Nothing depends on another folder except the Capstone (which has its own guide).

```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice
```

| I want to... | Go to |
|---|---|
| See the finished product | [Capstone-Project](Capstone-Project) - login, roles, Kafka notifications, React |
| Learn Spring Boot from scratch | [Day 01](Day-01-Spring-REST) |
| Run a React day | any of [Day 14](Day-14-React-Intro-and-Setup) to [Day 22](Day-22-React-Backend-Integration): `npm install` then `npm run dev` |
| Run an Angular day | any of [Day 25](Day-25-Angular-CLI) to [Day 33](Day-33-Angular-Material-Mini-Project): `npm install` then `npm start` |
| Prepare for the evaluation | [Day 13](Day-13-GenAI-and-Backend-Evaluation) (backend) and [Day 23](Day-23-React-Evaluation-Preparation) (React) |

## The learning path

```
 Spring REST ─► JPA + MySQL ─► Validation + Tests ─► Swagger
      │
      ▼
 Monolith ─► 3 microservices ─► Eureka + Feign ─► Gateway ─► Circuit breaker ─► Kafka
      │
      ▼
 React (components, state, forms, router, context) ─► talks to the Spring API
      │
      ▼
 TypeScript ─► Angular (components, services, routing, forms, Material)
      │
      ▼
 CAPSTONE: microservices + JWT roles + Kafka + React, all together
```

## All projects

Click a phase to open it.

<details open>
<summary><b>Spring Boot and MySQL</b> &nbsp;·&nbsp; Days 01-06</summary>

| Day | Project | What it covers |
|:--:|---|---|
| 01 | [Day-01-Spring-REST](Day-01-Spring-REST) | Spring REST API fundamentals |
| 02 | [Day-02-Spring-Data-JPA](Day-02-Spring-Data-JPA) | JPA and MySQL |
| 03 | [Day-03-JPA-Advanced](Day-03-JPA-Advanced) | Pagination, relationships, JPQL |
| 04 | [Day-04-Exception-Handling](Day-04-Exception-Handling) | Exceptions and validation |
| 05 | [Day-05-Spring-Testing](Day-05-Spring-Testing) | JUnit, Mockito, MockMvc |
| 06 | [Day-06-OpenAPI](Day-06-OpenAPI) | Swagger documentation |

</details>

<details>
<summary><b>Microservices</b> &nbsp;·&nbsp; Days 07-13</summary>

| Day | Project | What it covers |
|:--:|---|---|
| 07 | [Day-07-Intro-to-Microservices](Day-07-Intro-to-Microservices) | Monolith, dependencies, architecture |
| 08 | [Day-08-Convert-Monolith-to-Microservices](Day-08-Convert-Monolith-to-Microservices) | Three independent services |
| 09 | [Day-09-Eureka-and-Feign](Day-09-Eureka-and-Feign) | Eureka, OpenFeign, LoadBalancer |
| 10 | [Day-10-Spring-Cloud-Gateway](Day-10-Spring-Cloud-Gateway) | API Gateway |
| 11 | [Day-11-Resilience4J-Circuit-Breaker](Day-11-Resilience4J-Circuit-Breaker) | Circuit breaker |
| 12 | [Day-12-Kafka-Event-Driven](Day-12-Kafka-Event-Driven) | Kafka |
| 13 | [Day-13-GenAI-and-Backend-Evaluation](Day-13-GenAI-and-Backend-Evaluation) | GenAI and backend mini-project |

</details>

<details>
<summary><b>React</b> &nbsp;·&nbsp; Days 14-23</summary>

| Day | Project | What it covers |
|:--:|---|---|
| 14 | [Day-14-React-Intro-and-Setup](Day-14-React-Intro-and-Setup) | Node, Vite, file tour, Welcome component |
| 15 | [Day-15-React-Components](Day-15-React-Components) | Header, Footer, StudentList, StudentDetails, StudentCard |
| 16 | [Day-16-React-Props-and-State](Day-16-React-Props-and-State) | props, useState, counter, marks calculator, search |
| 17 | [Day-17-React-Events-Refs-Lifecycle](Day-17-React-Events-Refs-Lifecycle) | events, useRef, class lifecycle vs useEffect |
| 18 | [Day-18-React-Forms](Day-18-React-Forms) | controlled/uncontrolled forms, validation |
| 19 | [Day-19-HOC-and-Render-Props](Day-19-HOC-and-Render-Props) | withLogger HOC, render props |
| 20 | [Day-20-Context-API-and-Router](Day-20-Context-API-and-Router) | Router, Context, auth, protected route |
| 21 | [Day-21-Routing-Transitions-and-NodeJS](Day-21-Routing-Transitions-and-NodeJS) | nested/dynamic routes, Node.js |
| 22 | [Day-22-React-Backend-Integration](Day-22-React-Backend-Integration) | Spring Boot integration, mini-project |
| 23 | [Day-23-React-Evaluation-Preparation](Day-23-React-Evaluation-Preparation) | Revision, demo script, question bank |

</details>

<details>
<summary><b>TypeScript and Angular</b> &nbsp;·&nbsp; Days 24-33</summary>

| Day | Project | What it covers |
|:--:|---|---|
| 24 | [Day-24-TypeScript](Day-24-TypeScript) | TypeScript fundamentals |
| 25 | [Day-25-Angular-CLI](Day-25-Angular-CLI) | Angular CLI, first components |
| 26 | [Day-26-Angular-Components-Data-Binding](Day-26-Angular-Components-Data-Binding) | Data binding |
| 27 | [Day-27-Angular-Directives-and-Pipes](Day-27-Angular-Directives-and-Pipes) | Directives and pipes |
| 28 | [Day-28-Angular-Component-Communication](Day-28-Angular-Component-Communication) | @Input and @Output |
| 29 | [Day-29-Angular-Lifecycle](Day-29-Angular-Lifecycle) | Lifecycle hooks |
| 30 | [Day-30-Angular-Services-DI](Day-30-Angular-Services-DI) | Services and dependency injection |
| 31 | [Day-31-Angular-Routing-REST](Day-31-Angular-Routing-REST) | Routing and REST integration |
| 32 | [Day-32-Angular-Forms](Day-32-Angular-Forms) | Template-driven and reactive forms |
| 33 | [Day-33-Angular-Material-Mini-Project](Day-33-Angular-Material-Mini-Project) | Angular Material mini-project |

</details>

## Tools to install once

| Tool | Version | Used for |
|---|---|---|
| JDK | 17+ | All Spring Boot days |
| MySQL Server + Workbench | 8.x | Day 02 onwards (the data is always shown in MySQL) |
| Docker Desktop | recent | Kafka (Day 12 and the Capstone) |
| Postman | any | Testing the APIs |
| Node.js | 22.12+ | React and Angular days |
| Git | any | Getting the code |

Every Spring project includes the Maven wrapper (`mvnw`, `mvnw.cmd`), so Maven itself is not needed.

## How each folder is organised

```
Day-XX-Topic/
├── README.md        concepts, step-by-step run guide, real outputs, questions to expect
├── src/             the code
├── screenshots/     proof that it runs
└── (pom.xml or package.json, tests, Postman collection where relevant)
```

## Good to know

* **MySQL:** the default login in every `application.properties` is `root` / `root`. Change the password line if yours differs; the databases create themselves.
* **Ports:** Spring services use 8080-8083 and Eureka 8761; React uses 5173 and Angular 4200.
* **Tests:** run `./mvnw test` in a Spring project or `npm test` in a front-end project. They need no database or Kafka.
* **Screenshots:** Days 01-08 need Postman or Workbench screenshots that must be taken on your own machine while following the day's steps.
* **Honest note:** this repository was prepared with the help of an AI assistant, then compiled, tested and run. Follow your institute's rules for AI help in graded work, and make sure you can explain every part yourself.
