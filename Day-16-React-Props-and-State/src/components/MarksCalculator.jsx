import { useState } from "react";

const SUBJECTS = ["Java", "Database", "Spring Boot", "React", "Networks"];
const PASS_MARK = 35; // a student passes only if EVERY subject is at least 35

function MarksCalculator() {
  const [marks, setMarks] = useState(SUBJECTS.map(() => ""));

  const setOne = (index, value) => {
    const next = [...marks];
    next[index] = value;
    setMarks(next);
  };

  const numbers = marks.map((m) => (m === "" ? 0 : Number(m)));
  const allEntered = marks.every((m) => m !== "");
  const total = numbers.reduce((sum, n) => sum + n, 0);
  const average = total / SUBJECTS.length;
  const passed = allEntered && numbers.every((n) => n >= PASS_MARK);

  return (
    <section className="card">
      <h2>Marks calculator</h2>
      <div className="grid">
        {SUBJECTS.map((subject, i) => (
          <div key={subject}>
            <label htmlFor={`m-${i}`}>{subject} (0-100)</label>
            <input id={`m-${i}`} type="number" min="0" max="100" value={marks[i]}
                   onChange={(e) => setOne(i, e.target.value)} />
          </div>
        ))}
      </div>
      <p>Total: <strong data-testid="total">{total}</strong> / {SUBJECTS.length * 100}</p>
      <p>Average: <strong data-testid="average">{average.toFixed(2)}</strong></p>
      <p>
        Result:{" "}
        {allEntered
          ? <span data-testid="result" className={`badge ${passed ? "pass" : "fail"}`}>{passed ? "Pass" : "Fail"}</span>
          : <span className="muted">enter all five marks</span>}
      </p>
      <button className="secondary" onClick={() => setMarks(SUBJECTS.map(() => ""))}>Clear</button>
    </section>
  );
}
export default MarksCalculator;
