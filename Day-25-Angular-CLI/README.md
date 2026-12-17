<p align="center"><img src="docs/banner.svg" alt="Day 25 - Angular Overview and the Angular CLI" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-maximalism-FF4F9A?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-3%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 25 · Angular Overview and the Angular CLI

**What Angular is, how the Angular CLI creates a project, what every file and folder is for, and the first four components: Header, Footer, Home and Student.** The application is the start of the Student Management System that grows every day until the Angular mini-project.

**Design style of this day: maximalism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Install Node.js and the Angular CLI | [run guide](#how-to-run-it-step-by-step) |
| 2 | Create an Angular application (`ng new`, `ng serve`) | [How this project was created](#how-this-project-was-created) |
| 3 | Understand `src`, `app`, `assets`, `angular.json`, `package.json`, `main.ts` | [Project tour](#project-tour-exercise-3) |
| 4 | Create Header, Footer, Home and Student components | [`src/app/header`](src/app/header), [`footer`](src/app/footer), [`home`](src/app/home), [`student`](src/app/student) |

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
cd WTN-FullStack-Practice/Day-25-Angular-CLI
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
Expected: `Tests  3 passed (3)` and `Application bundle generation complete`. (No backend is needed.)

## What you will see

![Students route maximalism](screenshots/01-students-route-maximalism.jpg)
*Students route maximalism*

## How this project was created

The lab uses these commands:
```bash
npm install -g @angular/cli
ng new student-angular-app
cd student-angular-app
ng serve -o
```
This folder was made with the same CLI (version 21), with the questions answered up front so no prompt appears:
```bash
npx @angular/cli@21 new student-angular-app --skip-git --defaults --ssr=false --style=css
```
* `--skip-git`: do not create a second Git repository inside the course repository.
* `--defaults`: accept the standard answers (routing on, CSS styles).
* `--ssr=false`: no server-side rendering (not needed for this course).

The four components were generated with the CLI's generator and then filled in:
```bash
ng generate component header
ng generate component footer
ng generate component home
ng generate component student
```
> In Angular 21 a generated component has the files `header.ts`, `header.html`, `header.css` and `header.spec.ts` (older versions called them `header.component.ts` and so on). Components are **standalone**: each one lists what it needs in its own `imports: [...]`, so no `NgModule` is required.

## Project tour (Exercise 3)

```text
Day-25-Angular-CLI/
├── angular.json        build, serve and test settings (the "control panel" of the CLI)
├── package.json        project name, scripts (start, build, test) and libraries
├── tsconfig*.json      TypeScript compiler settings (strict mode is on)
├── public/             files copied as they are (favicon.ico). Older versions called this folder assets/
└── src/
    ├── index.html      the ONE web page. It only contains <app-root></app-root>
    ├── main.ts         the entry point: starts (bootstraps) the application with the root component
    ├── styles.css      global styles for the whole application
    └── app/
        ├── app.ts          the root component class (selector "app-root")
        ├── app.html        its template: header, router outlet, footer
        ├── app.config.ts   application settings and providers (router is registered here)
        ├── app.routes.ts   which address shows which component
        ├── header/ footer/ home/ student/    one folder per component
```

| File | What it does |
|---|---|
| `main.ts` | Calls `bootstrapApplication(App, appConfig)`. This is the first TypeScript code that runs. |
| `index.html` | The browser loads this page; Angular replaces `<app-root>` with our application. |
| `app.ts` | `@Component({ selector: 'app-root', imports: [...], templateUrl: ... })`. |
| `app.routes.ts` | A list such as `{ path: 'students', component: Student }`. |
| `angular.json` | Says where the source is, which file is the entry point, which styles to include, budgets for the build. |
| `package.json` | `npm start` = `ng serve`, `npm test` = `ng test`, `npm run build` = `ng build`. |

## The four components

```text
<app-root>
 ├── <app-header />          title and menu (RouterLink)
 ├── <router-outlet />       shows Home at "/" or Student at "/students"
 └── <app-footer />          year and course name
```
* **Header**: the title, and two links built with `routerLink`. `routerLinkActive="active"` marks the page you are on.
* **Footer**: shows the current year with interpolation `{{ year }}`.
* **Home**: a welcome text with a link to the students page.
* **Student**: a list of five students shown with the new `@for` block:
```html
@for (s of students; track s.id) {
  <article class="card student-card">
    <h3>{{ s.name }}</h3>
    ...
  </article>
}
```

## Useful CLI commands

| Command | Meaning |
|---|---|
| `ng new name` | create a project |
| `ng serve` (or `npm start`) | run the development server with live reload on port 4200 |
| `ng serve -o` | the same, and open the browser |
| `ng generate component name` (`ng g c name`) | create a component |
| `ng test` | run the unit tests |
| `ng build` | create the production files in `dist/` |
| `ng version` | show the CLI and Angular versions |

## Questions your teacher may ask

**What is Angular?** A framework by Google to build single-page applications with TypeScript. It brings routing, forms, HTTP, dependency injection and testing in one package.

**What is the Angular CLI?** A command-line tool that creates projects, generates components, runs the dev server, tests and builds. Without it we would have to configure the build ourselves.

**What is a component?** A building block of the screen: a TypeScript class (logic), an HTML template (view) and CSS (style), tied together by the `@Component` decorator.

**What does `main.ts` do?** It starts the application with `bootstrapApplication(App, appConfig)`.

**What is `<app-root>`?** The selector of the root component. `index.html` contains it and Angular fills it with our application.

**What does `angular.json` contain?** The CLI configuration: entry file, styles, assets folder, build options and budgets, and the serve and test settings.

**What is a standalone component?** A component that lists its own dependencies in `imports`, so it does not need an `NgModule`. It is the default since Angular 17.

**What is the difference between Angular and React?** Angular is a full framework with TypeScript, a template language and built-in tools. React is a library for the view only; routing, forms and HTTP come from other libraries.

**What does `ng serve` do?** Builds the application in memory, serves it on <http://localhost:4200> and reloads the browser when a file is saved.
