<p align="center"><img src="docs/banner.svg" alt="Day 33 - Angular Material and the Angular Mini-Project" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-minimalism-2F5FD0?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-9%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 33 · Angular Material and the Angular Mini-Project

**The Angular mini-project: a Student Management Dashboard built with Angular Material (toolbar, sidenav, table, paginator, sort, form fields, buttons and dialog) with full CRUD against the Spring Boot REST API.**

**Design style of this day: minimalism.** Every Angular day uses a different visual style and colour palette. Only the CSS changes between days; the Angular code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Install Angular Material | `ng add @angular/material`, here pinned in [`package.json`](package.json) and [`material-theme.scss`](src/material-theme.scss) |
| 2 | MatToolbar, MatSidenav, MatTable, MatPaginator, MatSort, MatFormField, MatInput, MatButton, MatDialog | [`app.html`](src/app/app.html), [`students.html`](src/app/students/students.html), [`student-dialog`](src/app/student-dialog) |
| 3 | Student Management Dashboard | [`dashboard`](src/app/dashboard) |
| 4 | All CRUD REST APIs | [`student-api.service.ts`](src/app/student-api.service.ts), [`students-store.ts`](src/app/students-store.ts) |
| 5 | Complete the mini-project | this folder |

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
cd WTN-FullStack-Practice/Day-33-Angular-Material-Mini-Project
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

![Dashboard toolbar sidenav cards](screenshots/01-dashboard-toolbar-sidenav-cards.jpg)
*Dashboard toolbar sidenav cards*

![Students table paginator sort search](screenshots/02-students-table-paginator-sort-search.jpg)
*Students table paginator sort search*

![Add student dialog validation](screenshots/03-add-student-dialog-validation.jpg)
*Add student dialog validation*

## Material components used

| Component | Where | What it does |
|---|---|---|
| `mat-toolbar` | top bar | title bar in the primary colour |
| `mat-sidenav` | left | menu with Dashboard and Students |
| `mat-card`, `mat-progress-bar` | dashboard | statistic cards and bars per department |
| `mat-table` + `MatTableDataSource` | students | the data table |
| `mat-paginator` | under the table | 5, 10 or 25 rows per page |
| `matSort` / `mat-sort-header` | table headers | click a header to sort |
| `mat-form-field` + `matInput` | search box, dialog | styled input fields |
| `mat-select`, `mat-error` | dialog | department list and validation messages |
| `mat-button`, `mat-flat-button` | everywhere | buttons |
| `MatDialog` | Add and Edit | pop-up form |

## CRUD

| Operation | Button | HTTP call |
|---|---|---|
| Create | Add student, Save | `POST /api/students` |
| Read | page opens | `GET /api/students` |
| Update | Edit, Save | `PUT /api/students/{id}` |
| Delete | Delete | `DELETE /api/students/{id}` |

All screens share one [`StudentsStore`](src/app/students-store.ts) (a service with signals), so the Dashboard numbers and the table never disagree. After each change the list is loaded again from the server, so what you see is what MySQL holds.

## Installing Material (Exercise 1)
In a new project the lab command is `ng add @angular/material`. Here the same result is written into the project: `@angular/material` and `@angular/cdk` in `package.json` (version 21.2.14, same as Angular) and a theme file:
```scss
@use '@angular/material' as mat;
html { @include mat.theme((color: (theme-type: light, primary: mat.$azure-palette), density: 0)); }
```
> The first page load is larger than a plain Angular app (about 800 kB before compression), so the build budget in `angular.json` was raised from 500 kB to 1 MB.

## Real test against the running backend

Checked in the browser against the Day 10 microservices and MySQL:

| Action | Result seen |
|---|---|
| Open Dashboard | 5 students, 4 departments, bars per department |
| Open Students | table with paginator `1 – 5 of 5`, sort headers, search box |
| Add student with empty form | *Name is required*, *Choose a department*, *Email is required* in the dialog |

> **Fixed while testing:** the first version showed the text "m" instead of a menu icon (the icon font is not installed offline), the toolbar had no colour, and the shared theme CSS clashed with Material inputs and buttons. The icon is now a plain character, the toolbar colour comes from the theme, and this day uses its own small stylesheet.

## Questions your teacher may ask

**What is Angular Material?** The official Material Design component library for Angular: ready-made, accessible components.

**How do you add it?** `ng add @angular/material`; it installs the packages and a theme.

**What do `MatTableDataSource`, `MatPaginator` and `MatSort` do together?** The data source holds the rows; connecting the paginator and the sort gives paging and sorting without extra code. Its `filter` property does the search.

**What is MatDialog?** A service that opens a component in a pop-up and returns the result with `afterClosed()`. We use it for Add and Edit.

**Why a shared store?** Dashboard and table read one list, so they are always consistent and the list is requested once.

**Which HTTP method for which CRUD operation?** POST create, GET read, PUT update, DELETE delete.

**How would you secure this application?** Add login and send a JWT with every request; that is what the Capstone does with Spring Security.
