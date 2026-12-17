<p align="center"><img src="docs/banner.svg" alt="Day 31 - Routing and REST API Integration" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-glassmorphism-7C5CFF?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-7%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 31 · Routing and REST API Integration

**Four routes with `RouterLink` and `RouterOutlet`, a dynamic route `/students/:id`, and `HttpClient` talking to the Spring Boot API gateway. The student records come from MySQL, with loading and error handling.**

**Design style of this day: glassmorphism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Routes `/home`, `/students`, `/students/:id`, `/add-student` | [`app.routes.ts`](src/app/app.routes.ts) |
| 2 | `RouterLink` and `RouterOutlet` | [`app.html`](src/app/app.html) |
| 3 | Dynamic routing | [`student-detail.ts`](src/app/pages/student-detail/student-detail.ts) |
| 4 | `HttpClient` with Spring Boot | [`student-api.service.ts`](src/app/student-api.service.ts) |
| 5 | Show MySQL records through the API | [`students.ts`](src/app/pages/students/students.ts) |
| 6 | Loading and error handling | `loading` and `error` signals, [`describeError`](src/app/student-api.service.ts) |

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
cd WTN-FullStack-Practice/Day-31-Angular-Routing-REST
```

### 3. Start the backend first (this day reads and writes MySQL)
This day needs the Spring Boot microservices from **Day 10**, which store the data in **MySQL**.
1. Install MySQL Server 8 and MySQL Workbench if you have not (see [`docs/MYSQL-SETUP.md`](../docs/MYSQL-SETUP.md)).
2. Start the backend exactly as the [Day 10 guide](../Day-10-Spring-Cloud-Gateway/README.md) describes (in short: `cd ../Day-10-Spring-Cloud-Gateway`, then `./start-all.sh`, or `start-all.bat` on Windows).
3. Open <http://localhost:8761> and wait until **STUDENT-SERVICE, COURSE-SERVICE, MARKS-SERVICE and API-GATEWAY** are all listed (about a minute).
4. Check the gateway: open <http://localhost:8080/api/students> in the browser. You should see a JSON list.

### 4. Install the packages and start the Angular application
```bash
npm install
npm start
```
Open **<http://localhost:4200>**. The Angular development server forwards every address that starts with `/api` to the gateway on port 8080 (settings in [`proxy.conf.js`](proxy.conf.js)), so the browser only talks to one address and no CORS problems appear. If your gateway runs on another port, start with `API_TARGET=http://localhost:18080 npm start` (Windows PowerShell: `$env:API_TARGET="http://localhost:18080"; npm start`).

### 5. Run the tests and the production build
```bash
npm test
npm run build
```
The tests do **not** need the backend: a fake HTTP controller plays the server.

## What you will see

![Students from mysql glassmorphism](screenshots/01-students-from-mysql-glassmorphism.jpg)
*Students from mysql glassmorphism*

![Duplicate email server message](screenshots/02-duplicate-email-server-message.jpg)
*Duplicate email server message*

## Routing

```ts
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: Home },
  { path: 'students', component: StudentsPage },
  { path: 'students/:id', component: StudentDetail },   // :id is a route parameter
  { path: 'add-student', component: AddStudent },
  { path: '**', redirectTo: 'home' },                   // unknown address
];
```
* `routerLink="/students"` builds a link without reloading the page; `[routerLink]="['/students', s.studentId]"` builds `/students/2`.
* `<router-outlet />` is the place where the chosen page is drawn.
* The detail page reads the number with `route.snapshot.paramMap.get('id')`.

## HttpClient and the backend

```ts
getStudents(): Observable<Student[]> { return this.http.get<Student[]>('/api/students'); }
addStudent(s: NewStudent) { return this.http.post<Student>('/api/students', s); }
```
`HttpClient` returns an **Observable**: nothing is sent until you `subscribe`. `provideHttpClient()` in `app.config.ts` turns it on.

```ts
this.api.getStudents().subscribe({
  next: (list) => { this.students.set(list); this.loading.set(false); },
  error: (e) => { this.error.set(describeError(e)); this.loading.set(false); },
});
```
The screen state uses **signals** (`signal(...)`, `.set(...)`, `students()` in the template). Angular 21 redraws only what a signal changed.

### Loading and error handling (Exercise 6)
| Situation | What the user sees |
|---|---|
| waiting for the server | "Loading students..." |
| server says 409 / 404 | the server's own message, for example *A student with email 'rajiya@example.com' already exists* |
| gateway not running (502) | *Cannot reach the backend. Is the API gateway running on port 8080?* and a **Try again** button |
| empty table | "No students yet" with a link to add one |

The tests use `HttpTestingController` so every case above is checked without a backend.

## Real test against the running backend

Checked in the browser against the Day 10 microservices and MySQL:

| Action | Result seen |
|---|---|
| Open `/students` | 3 students from MySQL (Rajiya, Ravi, Sneha) |
| Open `/students/2` | detail page for Ravi Kumar |
| Add a student with an existing e-mail | red message from the server (HTTP 409) |
| Add Aisha Khan, IT, aisha@example.com | redirected to the list, now 4 rows, id 4 |

> **Found while testing live:** the API names the key `studentId` (not `id`), and the gateway answers 403 to browsers that send an `Origin` header from another port. The dev proxy in [`proxy.conf.js`](proxy.conf.js) therefore removes that header; production would configure CORS on the gateway.

## Questions your teacher may ask

**What is routing?** Showing different components for different addresses without reloading the page (a single-page application).

**`RouterLink` vs `href`?** `href` reloads the whole page. `routerLink` changes the route inside the running application.

**What does `RouterOutlet` do?** It marks where the component of the active route is displayed.

**How do you read `:id` from the address?** Inject `ActivatedRoute` and read `snapshot.paramMap.get('id')`.

**What is an Observable? Why `subscribe`?** A stream of values over time. An HTTP call is lazy: it is sent only when something subscribes.

**Why do we use a proxy in development?** The browser calls `/api` on the Angular server, which forwards it to port 8080. That avoids CORS problems.

**How are loading and errors handled?** Signals `loading` and `error` are set in `subscribe`, and the template shows the matching message.
