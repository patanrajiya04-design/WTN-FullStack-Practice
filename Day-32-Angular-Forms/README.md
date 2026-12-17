<p align="center"><img src="docs/banner.svg" alt="Day 32 - Angular Forms" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-claymorphism-B980F0?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-6%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 32 · Angular Forms

**A student registration form built twice: with Template-Driven Forms (rules written in the HTML) and with Reactive Forms (rules written in TypeScript), with all required validators and clear messages, submitted to the Spring Boot API.**

**Design style of this day: claymorphism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Template-Driven registration form | [`template-form`](src/app/template-form) |
| 2 | Reactive Forms | [`reactive-form`](src/app/reactive-form) |
| 3 | Validators: Required, MinLength, Email, Pattern, Min and Max | [`reactive-form.ts`](src/app/reactive-form/reactive-form.ts) |
| 4 | Show validation messages | `@if` blocks in both templates |
| 5 | Submit to the Spring Boot REST API | [`student-api.service.ts`](src/app/student-api.service.ts) |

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
cd WTN-FullStack-Practice/Day-32-Angular-Forms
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

![Reactive form validation messages claymorphism](screenshots/01-reactive-form-validation-messages-claymorphism.jpg)
*Reactive form validation messages claymorphism*

![Valid form saved to mysql](screenshots/02-valid-form-saved-to-mysql.jpg)
*Valid form saved to mysql*

## Template-driven vs reactive

| | Template-driven | Reactive |
|---|---|---|
| Rules written in | HTML attributes: `required minlength="3" email` | TypeScript: `Validators.required, Validators.minLength(3)` |
| Needs | `FormsModule`, `[(ngModel)]` | `ReactiveFormsModule`, `formControlName` |
| Good for | small simple forms | bigger forms, testing, dynamic fields |

## Validators used

```ts
form = this.fb.nonNullable.group({
  studentName: ['', [Validators.required, Validators.minLength(3)]],
  email:       ['', [Validators.required, Validators.email]],
  phone:       ['', [Validators.required, Validators.pattern(/^[6-9][0-9]{9}$/)]],
  department:  ['', Validators.required],
  semester:    [1,  [Validators.required, Validators.min(1), Validators.max(8)]],
});
```
| Validator | Rule | Message shown |
|---|---|---|
| `required` | cannot be empty | *Name is required* |
| `minLength(3)` | at least 3 characters | *Name needs at least 3 letters (you typed 2)* |
| `email` | valid e-mail shape | *Enter a valid email address* |
| `pattern` | 10 digits starting with 6 to 9 | *Phone must be 10 digits and start with 6, 7, 8 or 9* |
| `min(1)` / `max(8)` | number range | *Semester cannot be more than 8* |

A message appears only after the field was **touched** or the form was submitted, so the form does not shout at an empty page. The page also shows `Form valid: true/false` from `form.valid`.

## Submitting
Only fields that the backend stores are sent: `studentName`, `department` and `email`. `phone` and `semester` exist to practise the Pattern and Min/Max validators. On success the form resets and shows *Saved Kiran Rao with id 5*; a server error such as a duplicate e-mail is shown as a red message.

## Real test against the running backend

Checked in the browser against the Day 10 microservices and MySQL:

| Action | Result seen |
|---|---|
| Name `Ra`, e-mail `not-an-email`, phone `12345` | one message under each field (screenshot above) |
| Valid Kiran Rao, MECH, phone 9876543210, semester 4 | *Saved Kiran Rao with id 5*, the form resets |
| `select * from studentdb.students` in MySQL | five rows, the last is Kiran Rao |

## Questions your teacher may ask

**Template-driven vs reactive forms?** Template-driven keeps the rules in the HTML and is quick for small forms. Reactive keeps them in TypeScript, which is easier to test and to build dynamically.

**What are the built-in validators?** `required`, `minLength`, `maxLength`, `email`, `pattern`, `min`, `max`.

**What do `touched`, `dirty` and `valid` mean?** touched: the field was focused and left. dirty: the value was changed. valid: all rules pass.

**Why `novalidate` on the form?** It switches off the browser's own messages so Angular's are used.

**What does `FormBuilder` do?** A shortcut to create `FormGroup` and `FormControl` objects.

**Is client-side validation enough?** No. Anyone can bypass the browser, so the Spring Boot backend validates again, as the duplicate e-mail test shows.
