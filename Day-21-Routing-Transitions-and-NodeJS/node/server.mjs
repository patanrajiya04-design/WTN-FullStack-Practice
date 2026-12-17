// Exercise 4 and 6: a basic Node.js server using ONLY the built-in "http" module (no npm packages).
// Start it:   node server.mjs        Then open:  http://localhost:3001/students
import http from "node:http";
import { readFile } from "node:fs/promises";

const PORT = process.env.PORT || 3001;
const students = JSON.parse(await readFile(new URL("./students.json", import.meta.url), "utf8"));

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",          // lets a React app on another port read the answer
  });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method !== "GET") return send(res, 405, { error: "Only GET is supported" });

  if (url.pathname === "/") {
    return send(res, 200, { message: "Student API built with the Node.js http module", try: ["/students", "/students/1"] });
  }
  if (url.pathname === "/students") {
    const dept = url.searchParams.get("department");               // /students?department=CSE
    return send(res, 200, dept ? students.filter((s) => s.department === dept) : students);
  }
  const match = url.pathname.match(/^\/students\/(\d+)$/);
  if (match) {
    const student = students.find((s) => s.id === Number(match[1]));
    return student ? send(res, 200, student) : send(res, 404, { error: `Student ${match[1]} not found` });
  }
  send(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => console.log(`Student server running at http://localhost:${PORT}`));
