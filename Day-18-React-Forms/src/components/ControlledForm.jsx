import { useState } from "react";
import FormField from "./FormField.jsx";
import { DEPARTMENTS, validateStudent } from "../validation.js";

const EMPTY = { name: "", roll: "", email: "", department: "", gender: "" };

// CONTROLLED: React state is the single source of truth. Every key press goes through onChange.
function ControlledForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateStudent(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit(values, "controlled");
      setValues(EMPTY);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>Controlled form</h2>
      <FormField id="c-name" label="Student name" error={errors.name}>
        <input id="c-name" name="name" value={values.name} onChange={handleChange} />
      </FormField>
      <FormField id="c-roll" label="Roll number" error={errors.roll}>
        <input id="c-roll" name="roll" value={values.roll} onChange={handleChange} placeholder="21CSE101" />
      </FormField>
      <FormField id="c-email" label="Email" error={errors.email}>
        <input id="c-email" name="email" value={values.email} onChange={handleChange} />
      </FormField>
      <FormField id="c-dept" label="Department" error={errors.department}>
        <select id="c-dept" name="department" value={values.department} onChange={handleChange}>
          <option value="">-- choose --</option>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </FormField>
      <FormField id="c-gender" label="Gender" error={errors.gender}>
        <div className="row">
          {["Female", "Male", "Other"].map((g) => (
            <label key={g} style={{ margin: 0, fontWeight: 400 }}>
              <input type="radio" name="gender" value={g} checked={values.gender === g}
                     onChange={handleChange} style={{ width: "auto" }} /> {g}
            </label>
          ))}
        </div>
      </FormField>
      <p className="muted">Live state: {JSON.stringify(values)}</p>
      <button type="submit">Register student</button>
    </form>
  );
}
export default ControlledForm;
