<p align="center"><img src="docs/banner.svg" alt="Day 30 - Services and Dependency Injection" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-neo%20brutalism-FFD23F?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-10%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 30 · Services and Dependency Injection

**The student data and logic move from the component into a `StudentService`, which Angular injects wherever it is needed.** Two different components use the same service, so a change in one shows in the other.

**Design style of this day: neo brutalism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Create StudentService | [`student.service.ts`](src/app/student.service.ts) |
| 2 | Move student data from the component to the service | [`student.service.ts`](src/app/student.service.ts) |
| 3 | Inject the service into the component | [`student-list.ts`](src/app/student-list/student-list.ts) |
| 4 | `getStudents`, `getStudentById`, `addStudent`, `updateStudent`, `deleteStudent` | [`student.service.ts`](src/app/student.service.ts) |
| 5 | Understand dependency injection | [explanation below](#dependency-injection-explained) |

## How to run it (step by step)

### 1. Install the tools (one time)
1. **Node.js** (LTS, version **22.12 or newer**): download from <https://nodejs.org> and install with all defaults. This also installs **npm**.
2. **Git**: <https://git-scm.com/downloads> (only to download the project).
3. **VS Code** (optional editor): <https://code.visualstudio.com>.

The Angular CLI does **not** have to be installed globally: it is part of the project and runs through `npm start` / `npx ng ...`. (If you want the `ng` command everywhere, as in the lab text, run `npm install -g @angular/cli`.)

Check the installation in a terminal (Command Prompt on Windows):
```bash
node -v
npm -v
```
`node -v` must show `v22.12` or higher (for example `v24.13.1`).

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-30-Angular-Services-DI
```

### 3. Install the packages and start the application
```bash
npm install
npm start
```
`npm install` downloads the libraries into a `node_modules` folder (the first time takes about a minute). `npm start` runs `ng serve`, the Angular development server. Open **<http://localhost:4200>**. Stop it with `Ctrl + C`.

### 4. Run the tests and the production build
```bash
npm test
npm run build
```
Expected: `Tests  10 passed (10)` and `Application bundle generation complete`. (No backend is needed.)

## What you will see

![Shared service neo brutalism](screenshots/01-shared-service-neo-brutalism.jpg)
*Shared service neo brutalism*

## Dependency injection explained

Without DI a component creates what it needs: `service = new StudentService()`. Then every component has its own copy and testing is hard. With DI the component only **asks** for the service and Angular supplies it:
```ts
@Injectable({ providedIn: 'root' })        // one shared instance for the whole application
export class StudentService { ... }

export class StudentList {
  private service = inject(StudentService);       // Angular gives us the instance
}
```
The older constructor form means the same: `constructor(private service: StudentService) {}`.

```text
 StudentService  (ONE instance, created by Angular)
     ▲                     ▲
 StudentList            StudentSummary      both read and change the same list
```

## The service

```ts
getStudents(): StudentRecord[]                          // a copy of the list
getStudentById(id: number): StudentRecord | undefined
addStudent(s: Omit<StudentRecord, 'id'>): StudentRecord // gives a new id, rejects an empty name
updateStudent(id, changes): StudentRecord               // changes only the fields given
deleteStudent(id): void                                 // throws if the id does not exist
```
Errors are thrown as `Error` and the components show them (for example *Name is required*). The service can be tested **without any component**: see [`student.service.spec.ts`](src/app/student.service.spec.ts).

## What to try
1. Press **+5 marks** or **Delete**: the table changes **and** the *Summary component* below it (student count, average, topper) changes too. They are two components sharing one service.
2. Press **Add student** with an empty name: the service refuses and the red message appears.

Next step (Day 31): the same five methods will call the Spring Boot API with `HttpClient` instead of a local list.

## Questions your teacher may ask

**What is a service?** A class that holds logic or data shared by several components, for example data access.

**What is dependency injection?** A design where a class receives the objects it needs from outside (here from Angular) instead of creating them.

**What does `providedIn: 'root'` mean?** Angular creates one instance for the whole application and shares it.

**Why not put the data in the component?** Another component could not use it, and the component would mix screen code with data code. A service keeps one source of truth.

**`inject()` or the constructor?** Both work. `inject()` is the modern style; constructor parameters are the classic style.

**How do you test a service?** Create it with `TestBed.inject(StudentService)` and call its methods; no component is needed.
