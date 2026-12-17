<p align="center"><img src="docs/banner.svg" alt="Day 29 - Angular Lifecycle Methods" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-conceptual%20sketch-FFE08A?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-6%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 29 · Angular Lifecycle Methods

**Every lifecycle hook of an Angular component, written in one component that logs when each one runs.** The log is shown on the page and in the browser console, so you can watch the order live.

**Design style of this day: conceptual sketch.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Understand the eight lifecycle methods | [table below](#the-eight-hooks) |
| 2 | `ngOnInit()` loads student records | [`student-view.ts`](src/app/student-view/student-view.ts) |
| 3 | `ngOnChanges()` tracks input changes | [`student-view.ts`](src/app/student-view/student-view.ts) |
| 4 | `ngOnDestroy()` cleanup | [`student-view.ts`](src/app/student-view/student-view.ts) |
| 5 | Observe the order with `console.log()` | [`log.service.ts`](src/app/log.service.ts) |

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
cd WTN-FullStack-Practice/Day-29-Angular-Lifecycle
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
Expected: `Tests  6 passed (6)` and `Application bundle generation complete`. (No backend is needed.)

## What you will see

![Lifecycle log conceptual sketch](screenshots/01-lifecycle-log-conceptual-sketch.jpg)
*Lifecycle log conceptual sketch*

## The eight hooks

| Order | Hook | Runs when | Typical use |
|---|---|---|---|
| 1 | `ngOnChanges` | an `@Input` value changes (first, before `ngOnInit`) | react to new input |
| 2 | `ngOnInit` | once, after the first `ngOnChanges` | load data (Exercise 2) |
| 3 | `ngDoCheck` | on every change-detection run | custom checks (use rarely) |
| 4 | `ngAfterContentInit` | once, after projected `<ng-content>` is ready | work with passed-in content |
| 5 | `ngAfterContentChecked` | after each check of projected content | rarely used |
| 6 | `ngAfterViewInit` | once, after the component's own view is ready | access child views |
| 7 | `ngAfterViewChecked` | after each check of the view | rarely used |
| 8 | `ngOnDestroy` | just before the component is removed | stop timers, unsubscribe (Exercise 4) |

The **constructor** runs before all of them. It only creates the object; inputs are not set yet, so do not load data there.

## Real output (captured from the running application)

Open the page, press **Change the input**, then **Destroy the child**. The log shows exactly this:
```text
1. constructor: the object is created (inputs are NOT set yet)
2. ngOnChanges: "student" changed. marks before: (first value), now: 92
3. ngOnInit: loaded 3 student records
4. ngDoCheck: runs on EVERY change detection (only the first run is logged here)
5. ngAfterContentInit: projected content is ready
6. ngAfterContentChecked: projected content was checked
7. ngAfterViewInit: the view is ready (content hook ran: true)
8. ngAfterViewChecked: the view was checked
9. ngOnChanges: "student" changed. marks before: 92, now: 93
10. ngOnDestroy: the timer was stopped and the component is removed
```
How to read it: lines 1 to 8 are the creation. Line 9 appears when the parent passes a new student object (marks 92 to 93). Line 10 appears when the child is removed: its running timer is stopped there, otherwise it would keep running forever (a *memory leak*).

## Why the log numbers once

`ngDoCheck`, `ngAfterContentChecked` and `ngAfterViewChecked` run again and again, so only their first call is logged. Writing to the screen from inside these hooks would change the page while Angular is checking it.

> **A bug found by running it:** the first version printed `8.` on every line, because the number was read later, after the counter had grown. The number is now copied at the moment of the call, and a test (`numbers the log lines 1, 2, 3`) protects it.

## Code highlights
```ts
export class StudentView implements OnChanges, OnInit, DoCheck, AfterContentInit,
  AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  ngOnInit(): void {
    this.records = [ ... ];                              // load data
    this.timer = setInterval(() => (this.seconds += 1), 1000);
  }
  ngOnDestroy(): void {
    clearInterval(this.timer);                           // clean up
  }
}
```
`implements OnInit` and the other interfaces are optional but make the compiler check the method names.

## Questions your teacher may ask

**Name the lifecycle hooks in order.** constructor, ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit, ngAfterContentChecked, ngAfterViewInit, ngAfterViewChecked, ngOnDestroy.

**Difference between the constructor and `ngOnInit`?** The constructor creates the object and injects services. `ngOnInit` runs after the inputs are set, so it is the place to load data.

**When does `ngOnChanges` run?** Before `ngOnInit` and again every time an `@Input` receives a new value. It gives the old and the new value (`SimpleChanges`).

**Why is `ngOnDestroy` important?** To stop timers and unsubscribe from observables so they do not keep running after the component is gone.

**What is content projection (`<ng-content>`)?** The parent puts content between the child's tags and the child shows it where `<ng-content />` is. The content hooks relate to it.

**Why did the input change only after I pressed the button?** `ngOnChanges` runs when the **reference** changes. We pass a new object `{{ ...student, marks }}`; changing a field of the old object would not trigger it.
