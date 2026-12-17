// Pure functions: easy to test, used by both the controlled and the uncontrolled form.
export const DEPARTMENTS = ["CSE", "ECE", "IT", "MECH", "CIVIL"];

// Roll number: 2 digits (year) + 2-4 letters (branch) + 3 digits, for example 21CSE101
const ROLL_PATTERN = /^[0-9]{2}[A-Za-z]{2,4}[0-9]{3}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateStudent(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = "Student name is required";
  else if (values.name.trim().length < 3) errors.name = "Name must have at least 3 characters";

  if (!values.roll?.trim()) errors.roll = "Roll number is required";
  else if (!ROLL_PATTERN.test(values.roll.trim())) errors.roll = "Roll number looks like 21CSE101 (2 digits, 2-4 letters, 3 digits)";

  if (!values.email?.trim()) errors.email = "Email is required";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address";

  if (!values.department) errors.department = "Choose a department";
  if (!values.gender) errors.gender = "Choose a gender";
  return errors;
}
