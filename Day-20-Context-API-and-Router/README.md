<p align="center"><img src="docs/banner.svg" alt="Day 20 - Context API and React Router" width="100%"></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square" alt="Vite">
  <img src="https://img.shields.io/badge/Node-22.12%2B-339933?style=flat-square" alt="Node">
  <img src="https://img.shields.io/badge/Design-claymorphism-B980F0?style=flat-square" alt="Design style">
  <img src="https://img.shields.io/badge/Tests-4%20passing-brightgreen?style=flat-square" alt="Tests">
</p>

# Day 20 · Context API and React Router

**A multi-page application with React Router, shared data through the Context API, a login context and a protected Student Dashboard.**

**Design style of this day: claymorphism.** Each day of the React part uses a different visual style and colour palette. Only the file `src/styles.css` changes between days; the React code is what matters for the lab.

## Lab exercises covered

| Exercise | Requirement | Where in the code |
|---|---|---|
| 1 | Application with Home, Student, Courses and About | [`src/pages/`](src/pages) |
| 2 | Navigation using React Router | [`App.jsx`](src/App.jsx), [`Layout.jsx`](src/components/Layout.jsx) |
| 3 | Context API | [`StudentContext.jsx`](src/context/StudentContext.jsx) |
| 4 | User authentication context | [`AuthContext.jsx`](src/context/AuthContext.jsx) |
| 5 | Protected route for the Student Dashboard | [`ProtectedRoute.jsx`](src/components/ProtectedRoute.jsx) |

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
cd WTN-FullStack-Practice/Day-20-Context-API-and-Router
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
Expected: `Tests  4 passed (4)` and `built in ...ms`. (No backend is needed.)

## Try the protected route

1. Open the application and click **Dashboard** without logging in: you are sent to **Login** and a blue message says *"Please login to open /dashboard"*.
2. Enter the practice user **`rajiya`** / **`rajiya123`** (or `admin` / `admin123`) and press **Login**.
3. You are taken **back to the dashboard** you wanted, which shows the user name, role and three statistics.
4. Press **Logout**. The session is removed and you return to the login page.

These two users are **fake and only for practice**; they live in the code. A real application checks the password on a server and uses a token. The Capstone project does this with Spring Security and JWT.

## What you will see

![Protected route login claymorphism](screenshots/01-protected-route-login-claymorphism.jpg)
*Protected route login claymorphism*

## Code walkthrough

### Routes (`App.jsx`)
```jsx
<Routes>
  <Route element={<Layout />}>                       {/* shared header and menu, pages appear at <Outlet /> */}
    <Route index element={<Home />} />               {/* /            */}
    <Route path="students" element={<Student />} />  {/* /students    */}
    <Route path="courses"  element={<Courses />} />
    <Route path="about"    element={<About />} />
    <Route path="login"    element={<Login />} />
    <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  </Route>
</Routes>
```
`NavLink` makes the menu links; the active page gets the class `active` automatically. `BrowserRouter` in `main.jsx` makes routing work.

### Context API
Without context, data needed deep in the tree must be passed through every parent as props (**prop drilling**). With context:
```jsx
const StudentContext = createContext(null);
<StudentContext.Provider value={{ students, courses }}>...</StudentContext.Provider>   // top of the tree
const { students } = useContext(StudentContext);                                       // anywhere below
```
The project has **two contexts**: `StudentContext` (the data) and `AuthContext` (who is logged in, `login()`, `logout()`).

### Protected route
`ProtectedRoute` checks `useAuth()`. If there is no user it returns `<Navigate to="/login" state={{ from: location.pathname }} />`. After a successful login, `Login` reads `location.state.from` and navigates back to it. The user is kept in `localStorage` so a page refresh does not log out. The password is **never stored**, only name, user name and role.

## Concepts explained simply

| Term | Meaning in plain words |
|---|---|
| **React Router** | The library that shows a different component for each URL without reloading the page. |
| **`<Outlet />`** | The place in a layout where the child route is drawn. |
| **Context API** | A way to share data with many components without passing props through every level. |
| **Provider / `useContext`** | The Provider supplies the value; `useContext` reads it. |
| **Protected route** | A route that only logged-in users may open. |
| **`useNavigate`, `<Navigate>`** | Change the page from code / from JSX. |
| **`localStorage`** | Small storage in the browser that survives a refresh. |

## Questions your teacher may ask

**What is the Context API and why use it?** A built-in React feature to share data (like the logged-in user or theme) with many components without passing props through every level (prop drilling).

**How does a protected route work?** A wrapper component checks whether the user is logged in. If not it redirects to the login page, otherwise it renders the page.

**Is this login secure?** No. It is a practice login with fake users in the front end. Real security must be done on the server (JWT and Spring Security in the Capstone).

**What does `<Outlet />` do?** It marks where the matched child route is rendered inside a parent layout.

**Difference between `<Link>` and `<a>`?** `<Link>` changes the URL without reloading the whole page. A normal `<a>` reloads the page.

**Why keep the user in `localStorage`?** So the login survives a browser refresh. We store only non-sensitive data, never the password.
