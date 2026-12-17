import { validateStudent } from "./validation.js";

const good = { name: "Rajiya Patan", roll: "21CSE101", email: "rajiya@example.com", department: "CSE", gender: "Female" };

test("a correct student has no errors", () => {
  expect(validateStudent(good)).toEqual({});
});
test("required fields", () => {
  const errors = validateStudent({});
  expect(Object.keys(errors).sort()).toEqual(["department", "email", "gender", "name", "roll"]);
});
test("email must be valid", () => {
  expect(validateStudent({ ...good, email: "rajiya@" }).email).toMatch(/valid email/i);
  expect(validateStudent({ ...good, email: "no-at-sign.com" }).email).toBeDefined();
});
test("roll number pattern", () => {
  expect(validateStudent({ ...good, roll: "101" }).roll).toBeDefined();
  expect(validateStudent({ ...good, roll: "21CSE1" }).roll).toBeDefined();
  expect(validateStudent({ ...good, roll: "21ECE205" }).roll).toBeUndefined();
});
