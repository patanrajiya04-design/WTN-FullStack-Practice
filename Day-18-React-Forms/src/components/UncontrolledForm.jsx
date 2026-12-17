import { useRef, useState } from "react";
import FormField from "./FormField.jsx";
import { DEPARTMENTS, validateStudent } from "../validation.js";

// UNCONTROLLED: the DOM keeps the values. We only READ them when the form is submitted.
function UncontrolledForm({ onSubmit }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(formRef.current));   // read everything at once
    const found = validateStudent(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit(values, "uncontrolled");
      formRef.current.reset();
    }
  };

  return (
    <form className="card" ref={formRef} onSubmit={handleSubmit} noValidate>
      <h2>Uncontrolled form</h2>
      <FormField id="u-name" label="Student name" error={errors.name}>
        <input id="u-name" name="name" defaultValue="" />
      </FormField>
      <FormField id="u-roll" label="Roll number" error={errors.roll}>
        <input id="u-roll" name="roll" defaultValue="" placeholder="21CSE101" />
      </FormField>
      <FormField id="u-email" label="Email" error={errors.email}>
        <input id="u-email" name="email" defaultValue="" />
      </FormField>
      <FormField id="u-dept" label="Department" error={errors.department}>
        <select id="u-dept" name="department" defaultValue="">
          <option value="">-- choose --</option>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </FormField>
      <FormField id="u-gender" label="Gender" error={errors.gender}>
        <div className="row">
          {["Female", "Male", "Other"].map((g) => (
            <label key={g} style={{ margin: 0, fontWeight: 400 }}>
              <input type="radio" name="gender" value={g} style={{ width: "auto" }} /> {g}
            </label>
          ))}
        </div>
      </FormField>
      <button type="submit">Register student</button>
    </form>
  );
}
export default UncontrolledForm;
