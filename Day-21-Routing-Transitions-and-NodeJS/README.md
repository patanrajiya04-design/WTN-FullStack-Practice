<p align="center"><img src="docs/banner.svg" alt="Day 21 - Routing Transitions and Node.js" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-bento%20grid-FF8A3D?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-5%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 21 · Routing Transitions and Node.js

**Part 1: nested and dynamic routes with navigation and a page transition in React. Part 2: Node.js basics and a small JSON server built with only the `http` module.**

**Design style of this day: bento grid.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Nested routing | [`StudentsLayout.jsx`](src/pages/StudentsLayout.jsx), routes in [`App.jsx`](src/App.jsx) |
| 2 | Dynamic routing using student ID | [`StudentProfile.jsx`](src/pages/StudentProfile.jsx) (`/students/:id`) |
| 3 | Navigation between pages | `NavLink`, `useNavigate` (Previous, Next, Go back) |
| 4 | Basic Node.js server with the http module | [`node/server.mjs`](node/server.mjs) |
| 5 | Node modules, npm, Buffers, Streams, File system | [`node/1-modules.mjs` ... `4-streams.mjs`](node) |
| 6 | Node.js server returning student information as JSON | [`node/server.mjs`](node/server.mjs) |

## How to run it (step by step)

### 1. Install the tools (one time)
1. **Node.js** (LTS, version **22.12 or newer**): download from <https://nodejs.org> and install with all defaults. This also installs **npm**.
2. **Git**: <https://git-scm.com/downloads> (only to download the project).
3. **VS Code** (optional editor): <https://code.visualstudio.com>.

Check the installation in a terminal (Command Prompt on Windows):
```bash
node -v
npm -v
```
`node -v` must show `v22.12` or higher (for example `v24.13.1`).

### 2. Get the code
```bash
git clone https://github.com/patanrajiya04-design/WTN-FullStack-Practice.git
cd WTN-FullStack-Practice/Day-21-Routing-Transitions-and-NodeJS
```

### 3. Install the packages and start the application
```bash
npm install
npm run dev
```
`npm install` downloads the libraries into a `node_modules` folder (the first time takes about a minute). `npm run dev` starts the development server. Open the address it prints, normally **<http://localhost:5173>**. Stop the server with `Ctrl + C`.

### 4. Run the tests and the production build
```bash
npm test
npm run build
```
Expected: `Tests  5 passed (5)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Nested dynamic routes bento grid](screenshots/01-nested-dynamic-routes-bento-grid.jpg)
*Nested dynamic routes bento grid*

# Part 1: React routing

## The route map

```mermaid
flowchart TD
    A["/"] --> Home
    B["/students  (StudentsLayout: list on the left, Outlet on the right)"] --> C["index: 'Pick a student'"]
    B --> D["/students/:id  (StudentProfile)"]
    D --> E["index: Info tab"]
    D --> F["/students/:id/marks  (Marks tab)"]
```

| Address | What opens |
|---|---|
| `/students` | the student list and the text "Pick a student" |
| `/students/3` | the profile of student 3, Info tab (**dynamic**: `:id` is a variable) |
| `/students/3/marks` | the Marks tab (**nested** inside the profile) |
| `/students/99` | a friendly "No student with id 99" message |

* **Nested routing:** a parent route draws its children at `<Outlet />`. The sidebar of `StudentsLayout` stays while the right side changes.
* **Dynamic routing:** `const { id } = useParams();` reads the `:id` part of the address.
* **Navigation:** `NavLink` for links, and `useNavigate()` for buttons: `navigate("/students/4")`, `navigate(-1)` (go back).
* **Transition:** `Layout.jsx` wraps the page in `<div key={location.pathname} className="fade">`. A new `key` makes React create a new element on every route change, so the CSS animation `fade` plays each time.

# Part 2: Node.js

All files are in the [`node/`](node) folder and use **no npm packages**, only what comes with Node.js. Run them from inside that folder:
```bash
cd node
node 1-modules.mjs
node 2-fs.mjs
node 3-buffers.mjs
node 4-streams.mjs
node server.mjs
```

## Modules, npm
Every file is a **module**. `export` shares a function and `import` uses it. Built-in modules use the `node:` prefix (`node:fs`, `node:path`). **npm** is the store of third-party modules (`npm install axios`), listed in `package.json`.

**Real output of `node 1-modules.mjs`:**
```text
total   : 248
average : 82.67
grade   : A
file name of this script: 1-modules.mjs
extension               : .mjs
operating system        : darwin
```
(On Windows the last line is `win32`.)

## File system
`2-fs.mjs` writes, appends, reads and deletes a file. **Real output:**
```text
--- content of report.txt ---
Student report
Rajiya Patan - 92
Ravi Kumar - 71

number of lines: 3
report.txt deleted
```

## Buffers
A **Buffer** is a block of raw bytes in memory. **Real output of `3-buffers.mjs`:**
```text
buffer      : <Buffer 52 61 6a 69 79 61>
as text     : Rajiya
length      : 6 bytes
first byte  : 82 (the code of the letter R)
as hex      : 52616a697961
as base64   : UmFqaXlh
joined      : Hello Node
```

## Streams
A **stream** processes data piece by piece (a big file never has to fit in memory). `4-streams.mjs` reads `students.json`, turns every chunk to capital letters and writes a new file. **Real output:**
```text
first 3 lines of the transformed file:
[
  { "ID": 1, "NAME": "RAJIYA PATAN", "DEPARTMENT": "CSE", "MARKS": 92 },
  { "ID": 2, "NAME": "RAVI KUMAR", "DEPARTMENT": "ECE", "MARKS": 71 },
```

## The JSON server (Exercises 4 and 6)
```bash
node server.mjs
```
prints `Student server running at http://localhost:3001`. Open these addresses in the browser (port 3001 was chosen because the Spring Boot services use 8080-8088). **Real responses:**

| Address | Response |
|---|---|
| `/` | `{"message": "Student API built with the Node.js http module", "try": ["/students", "/students/1"]}` |
| `/students/2` | `{"id": 2, "name": "Ravi Kumar", "department": "ECE", "marks": 71}` |
| `/students?department=CSE` | an array with Rajiya Patan and Sneha Reddy |
| `/students/99` | `404` with `{"error": "Student 99 not found"}` |
| any `POST` | `405` with `{"error": "Only GET is supported"}` |

How it works: `http.createServer((req, res) => { ... })` is called for every request. We read `req.url`, choose the data, set the status and headers with `res.writeHead(...)` and send the JSON with `res.end(...)`. Stop the server with `Ctrl + C`.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Nested route** | A route inside another route; the parent stays on screen. |
| **Dynamic route** | A route with a variable part like `:id`. |
| **`useParams`** | Reads the variable parts of the URL. |
| **Node.js** | JavaScript that runs on a computer (not in the browser). |
| **Module / npm** | A file of code you can import / the library store of Node. |
| **Buffer / Stream** | Raw bytes in memory / data processed piece by piece. |
| **`http` module** | The built-in tool to create a web server. |

## Questions your teacher may ask

**What is nested routing?** Routes placed inside other routes. The parent component stays and the child is drawn in its `<Outlet />`.

**What is a dynamic route and how do you read the value?** A path with a variable such as `/students/:id`. `useParams()` returns `{ id: "3" }`. Note that it is a string, so we convert it with `Number(id)`.

**How can you move to another page from code?** `const navigate = useNavigate(); navigate("/students/4")`, or `navigate(-1)` to go back.

**How did you make the page transition?** A `key` equal to the URL path on a wrapper element. When the URL changes the element is rebuilt and a CSS animation runs.

**What is the difference between Node.js and a browser's JavaScript?** Node has no page (no `document` or `window`), but it can read files, open network ports and run servers.

**What is a Buffer? What is a Stream?** A Buffer is a fixed block of bytes. A Stream sends data in small pieces so large files do not need to fit in memory.

**Why does your server send `Access-Control-Allow-Origin`?** So a React app running on another port may read the answer in the browser (CORS).
