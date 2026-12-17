<p align="center"><img src="docs/banner.svg" alt="Day 18 - Composable Components and Form Handling" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-neumorphism-6C7AE0?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-7%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 18 · Composable Components and Form Handling

**A reusable student registration form built twice: once as a controlled component and once as an uncontrolled component, with validation and a display of the submitted details.**

**Design style of this day: neumorphism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Reusable Student Registration Form (name, roll number, email, department, gender) | [`ControlledForm.jsx`](src/components/ControlledForm.jsx), [`FormField.jsx`](src/components/FormField.jsx) |
| 2 | Controlled components | [`ControlledForm.jsx`](src/components/ControlledForm.jsx) |
| 3 | Uncontrolled components | [`UncontrolledForm.jsx`](src/components/UncontrolledForm.jsx) |
| 4 | Validation: required fields, valid email, roll number | [`src/validation.js`](src/validation.js) |
| 5 | Display the submitted student details | [`SubmittedDetails.jsx`](src/components/SubmittedDetails.jsx) |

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
cd WTN-FullStack-Practice/Day-18-React-Forms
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
Expected: `Tests  7 passed (7)` and `built in ...ms`. (No backend is needed.)

## What you will see

![Controlled form neumorphism](screenshots/01-controlled-form-neumorphism.jpg)
*Controlled form neumorphism*

## Controlled versus uncontrolled

| | **Controlled** | **Uncontrolled** |
|---|---|---|
| Who holds the value? | **React state** | **The DOM** |
| How do we get it? | It is already in state | Read it at submit time (`new FormData(form)`) |
| Input code | `value={values.name} onChange={handleChange}` | `defaultValue="" name="name"` |
| Good for | Live validation, live preview, disabling buttons | Simple forms, fewer re-renders |
| Re-renders on each key? | Yes | No |

The controlled form even prints its live state under the fields: `Live state: {"name":"R", ...}` changes with every key.

## Validation rules (`src/validation.js`)

| Field | Rule | Example of a message |
|---|---|---|
| Student name | required, at least 3 letters | "Student name is required" |
| Roll number | required and shaped like **21CSE101** (2 digits, 2 to 4 letters, 3 digits) | "Roll number looks like 21CSE101..." |
| Email | required and a valid address | "Enter a valid email address" |
| Department | must be chosen | "Choose a department" |
| Gender | must be chosen | "Choose a gender" |

The validation is a **plain function** that returns an object of errors. Both forms use the same function, and it has its own unit tests (`validation.test.js`).

Try it: click **Register student** with an empty form and five red messages appear. Enter a roll number like `101` to see the roll number message.

The roll number format is our own rule for this exercise. A real college would use its own format.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **Controlled component** | A form field whose value is stored in React state and changed through `onChange`. |
| **Uncontrolled component** | A form field that keeps its own value in the DOM; we read it only when needed. |
| **`name` attribute** | Lets one handler serve all fields: `setValues({ ...values, [e.target.name]: e.target.value })`. |
| **`FormData`** | A browser object that collects all fields of a form. |
| **Composable component** | A small component (`FormField`) reused inside bigger ones. |
| **Regular expression** | A pattern used to check text, like the roll number or email format. |

## Questions your teacher may ask

**What is a controlled component?** A form element whose value is controlled by React state. Each change updates the state and the state is shown back in the input.

**What is an uncontrolled component?** A form element that manages its own value in the DOM. We read it with a ref or `FormData` when the form is submitted.

**When would you choose uncontrolled?** For simple forms where we only need the values on submit, or when integrating non-React code.

**How does `[e.target.name]` help?** It is a computed key. One `handleChange` function can update any field using the input `name`.

**Where is validation done and why in a separate function?** In `validation.js`. A pure function is easy to test and can be reused by both forms.

**Does front-end validation replace server validation?** No. A user can bypass the browser, so the server must validate again (Day 22 shows server errors).
