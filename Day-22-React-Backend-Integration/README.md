<p align="center"><img src="docs/banner.svg" alt="Day 22 - ReactJS Evaluation and Backend Integration" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-neo%20classical-8C6D1F?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-9%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 22 · ReactJS Evaluation and Backend Integration

**The React application is connected to the real Spring Boot microservices from Days 10-12. Students can be registered, listed, updated, deleted and searched, with loading and error messages. This is the React Student Management mini-project.**

**Design style of this day: neo classical.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Connect React to the Spring Boot REST APIs with fetch | [`src/api/studentApi.js`](src/api/studentApi.js) |
| 2 | Student Registration, List, Update, Delete, Search | [`App.jsx`](src/App.jsx), [`StudentForm.jsx`](src/components/StudentForm.jsx), [`StudentTable.jsx`](src/components/StudentTable.jsx) |
| 3 | Display loading and error messages | `loading`, `error` and `message` state in [`App.jsx`](src/App.jsx) |
| 4 | Complete the React Student Management mini-project | This whole day. Submission: this repository, [screenshots](screenshots), source code and the demonstration steps below |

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
cd WTN-FullStack-Practice/Day-22-React-Backend-Integration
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
Expected: `Tests  9 passed (9)` and `built in ...ms`. (No backend is needed.)

## Start the backend first (important)

This application needs the Spring Boot system running. Follow the **Day 10** guide ([Day-10-Spring-Cloud-Gateway](../Day-10-Spring-Cloud-Gateway)): start MySQL, then run `./start-all.sh` (Mac/Linux) or the five windows (Windows). Wait until <http://localhost:8761> shows four services **UP** and wait a further 30 seconds. Then check in the browser that <http://localhost:8080/api/students> shows student data.

Then, in a **second terminal**, start this React application (`npm install` then `npm run dev`).

**If your gateway is not on port 8080** set the address before starting:
```bash
# Mac / Linux
VITE_API_TARGET=http://localhost:18080 npm run dev
# Windows Command Prompt
set VITE_API_TARGET=http://localhost:18080 && npm run dev
```
(The screenshots below were taken with the gateway on 18080 for exactly this reason.)

## What you will see

![Register success neo classical](screenshots/01-register-success-neo-classical.jpg)
*Register success neo classical*

![Server error duplicate email](screenshots/02-server-error-duplicate-email.jpg)
*Server error duplicate email*

![Update success](screenshots/03-update-success.jpg)
*Update success*

![Delete success](screenshots/04-delete-success.jpg)
*Delete success*

![Backend down error message](screenshots/05-backend-down-error-message.jpg)
*Backend down error message*

## How the connection works

```mermaid
sequenceDiagram
    participant B as Browser (React, port 5173)
    participant V as Vite dev server
    participant G as API Gateway (8080)
    participant S as student-service
    B->>V: fetch("/api/students")
    V->>G: forward /api/students (proxy)
    G->>S: /students (lb://student-service)
    S-->>B: JSON (through the same path back)
```
The browser only talks to its own server (`/api/...`). The Vite **proxy** in [`vite.config.js`](vite.config.js) forwards `/api` to the gateway. Because the browser sees only one origin, there are no CORS problems.

## The demonstration (real run against the live system)

| Step | What was done | Result |
|---|---|---|
| Student List | open the page | the three students from MySQL appear |
| Registration | Aisha Khan, IT, aisha.khan@example.com | green message *"Student Aisha Khan was registered with id 4"*, 4 rows |
| Server error | register another student with the email `ravi@example.com` | red message from the server: *"A student with email 'ravi@example.com' already exists"* (HTTP 409) |
| Update | edit student 4, change the name to "Aisha Khan Sheikh", save | green *"... was updated."* |
| Delete | delete student 4 | green *"... was deleted."* and 3 rows again |
| Backend down | stop the gateway and reload | red message *"Cannot reach the backend. Is the API gateway running on port 8080?"* and a **Try again** button |

Each step has a screenshot above. In MySQL Workbench you can show the same data: `SELECT * FROM studentdb.students;`.

> While testing, a real problem was found and fixed: POST requests were rejected with `403` when the dev server ran on a port the gateway did not list for CORS. The proxy now removes the `Origin` header, so it works on any port. A second fix replaced the bare message "Request failed (502)" with the friendly message above.

## Code walkthrough

* **`studentApi.js`**: the only file that knows URLs. `request()` wraps `fetch`, turns server errors (`{message, fieldErrors}`) into an `ApiError`, and reports "cannot reach the server" when `fetch` itself fails.
* **Loading:** `loading` is `true` while the list is fetched and a "Loading students..." box is shown.
* **Error:** any failure sets `error`, which is shown in a red box with `role="alert"`.
* **Registration and update share one form:** `StudentForm` receives `initial` (the student being edited) or nothing.
* **Validation twice:** the browser checks name, department and email first; the server validates again and its messages are shown too.
* **Search:** the backend has **no search endpoint**, so the list is **filtered in the browser** by name, department or email. This is fine for a small list; a large system would add a server-side search.
* **Tests:** `App.test.jsx` has 9 tests with a **fake `fetch`**: loading, error, 502, search, register (checks the JSON sent), browser validation, duplicate email, update, delete.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **REST API** | A server that answers `GET`, `POST`, `PUT`, `DELETE` on addresses like `/students`. |
| **`fetch`** | The browser function to call an API. It returns a Promise. |
| **`async` / `await`** | A readable way to wait for a Promise. |
| **CORS** | A browser rule that blocks a page from calling a different origin unless the server allows it. |
| **Proxy** | A middleman. Here Vite forwards `/api` calls to the gateway. |
| **Loading, error, success state** | The three states every data screen should handle. |
| **Mocking `fetch`** | In tests we replace the network with a fake so tests run without a backend. |

## Questions your teacher may ask

**How does React talk to Spring Boot?** With HTTP requests (`fetch`) to the REST endpoints. React sends JSON and receives JSON.

**What is CORS and how did you avoid it?** The browser blocks calls to another origin unless the server allows it. We use the Vite dev-server proxy, so the browser only calls its own origin and Vite forwards to the gateway.

**Why a separate `studentApi.js` file?** So components do not contain URLs. If an endpoint changes we edit one file.

**How do you show loading and errors?** Three pieces of state: `loading`, `error` and `message`. The JSX shows a box for each when it is set.

**Why is the search done in the browser?** The backend has no search endpoint. For a small list filtering the loaded data is simple and instant.

**What happens if the backend is down?** `fetch` or the proxy fails; the app shows a friendly message and a Try again button instead of crashing.

**How did you test without a backend?** Vitest tests replace `fetch` with a fake function that returns prepared answers.
