<p align="center"><img src="docs/banner.svg" alt="Day 23 - React Evaluation Preparation" width="100%"></p>

# Day 23 · React Evaluation Preparation

This day has **no new code**. It is the preparation day before the React evaluation: a map of everything built, a demonstration script and a question bank. The lab says the evaluation uses the *same Student Management System* so that front-end ideas connect to the backend REST APIs.

## What was built

| Day | Folder | Design style | Topic |
|---|---|---|---|
| 14 | [Day-14-React-Intro-and-Setup](../Day-14-React-Intro-and-Setup) | minimalism | Node, Vite, file tour, Welcome component |
| 15 | [Day-15-React-Components](../Day-15-React-Components) | Swiss | Header, Footer, StudentList, StudentDetails, StudentCard |
| 16 | [Day-16-React-Props-and-State](../Day-16-React-Props-and-State) | brutalism | props, useState, counter, marks calculator, search |
| 17 | [Day-17-React-Events-Refs-Lifecycle](../Day-17-React-Events-Refs-Lifecycle) | neo-brutalism | events, useRef, class lifecycle vs useEffect |
| 18 | [Day-18-React-Forms](../Day-18-React-Forms) | neumorphism | controlled/uncontrolled forms, validation |
| 19 | [Day-19-HOC-and-Render-Props](../Day-19-HOC-and-Render-Props) | glassmorphism | withLogger HOC, render props |
| 20 | [Day-20-Context-API-and-Router](../Day-20-Context-API-and-Router) | claymorphism | Router, Context, auth, protected route |
| 21 | [Day-21-Routing-Transitions-and-NodeJS](../Day-21-Routing-Transitions-and-NodeJS) | bento grid | nested/dynamic routes, Node.js |
| 22 | [Day-22-React-Backend-Integration](../Day-22-React-Backend-Integration) | neo-classical | Spring Boot integration, mini-project |

Every project can be started with `npm install` and `npm run dev`, and checked with `npm test` and `npm run build` (Node.js 22.12 or newer). Day 22 also needs the Spring Boot backend from Day 10.

## Demonstration script (about 8 minutes)

1. **Show the repository** on GitHub and open Day 22's README with the screenshots.
2. **Start MySQL and the backend** (Day 10 guide) and show four services UP at <http://localhost:8761>.
3. **Start the React app** (`npm run dev` in Day 22). Show the loading message and the student list.
4. **Register** a student. Show the green message, then in **MySQL Workbench** run `SELECT * FROM studentdb.students;` and show the new row.
5. **Try a duplicate email** and show the server's error message.
6. **Update** and **delete** a student, and **search** by department.
7. **Stop the gateway**, reload, and show the friendly error and the *Try again* button.
8. Run `npm test` and show the passing tests.
9. Open two earlier days (for example Day 18 forms and Day 20 protected route) and explain one concept each.

## Question bank (answer in your own words)

**Basics**
1. What is React and what problem does it solve? *(Reusable components, fast updates through the virtual DOM.)*
2. What is JSX? *(HTML-like syntax in JavaScript, converted by the build tool.)*
3. What is the virtual DOM? *(A light in-memory copy of the page; React compares it with the previous one and changes only what differs.)*
4. Why Vite instead of Create React App? *(CRA is deprecated; Vite is faster.)*

**Components, props, state**
5. Props vs state? *(Props come from the parent and are read-only; state belongs to the component.)*
6. Why is a `key` needed in lists? *(To identify items between renders.)*
7. What is lifting state up? *(The parent owns shared state; children get it as props.)*
8. What is a controlled component? *(The input value lives in React state.)*

**Hooks and lifecycle**
9. What does `useState` return? *(The value and a setter.)*
10. Explain `useEffect` and its dependency array. *(Runs after render; `[]` once, `[x]` when x changes, none after every render.)*
11. Class lifecycle methods and their hook equivalents? *(See Day 17 table.)*
12. Why does a component mount twice in development? *(StrictMode checks cleanup; not in production.)*
13. What is `useRef` for? *(DOM access and values that must not trigger a re-render.)*

**Patterns, context and routing**
14. HOC vs render props vs custom hooks? *(See Day 19 comparison table.)*
15. What problem does Context solve? *(Prop drilling.)*
16. How does a protected route work? *(Wrapper checks auth and redirects to login.)*
17. Nested vs dynamic routes? *(Child routes drawn in `<Outlet />`; `:id` variable read with `useParams`.)*

**Integration**
18. How does React call Spring Boot? *(`fetch` to REST endpoints; JSON.)*
19. What is CORS and how did you handle it? *(Browser rule; we used the Vite proxy.)*
20. How do you handle loading and errors? *(State for loading, error and success messages.)*
21. How did you test without a backend? *(A fake `fetch` in Vitest.)*
22. How would you secure this app? *(JWT and Spring Security; see the Capstone.)*

## Evaluation checklist (10 marks per day)

| Criterion | Marks | Where to look |
|---|---|---|
| Implementation | 4 | each day's `src/` |
| Execution | 2 | run it live (`npm run dev`) |
| Screenshots | 1 | each day's `screenshots/` (add your own after running the apps) |
| Understanding and explanation | 2 | the "Questions your teacher may ask" sections |
| GitHub | 1 | commits and README |
