import { useState } from "react";

// Exercise 3: RENDER PROPS. DataFilter owns the search logic and the state,
// but it does NOT decide how the result looks. The parent passes a function (the "render prop")
// and DataFilter calls it with the filtered data.
function DataFilter({ items, fields, render }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = items.filter((item) => fields.some((f) => String(item[f]).toLowerCase().includes(q)));
  return (
    <div>
      <input placeholder="Filter..." aria-label="Filter" value={query} onChange={(e) => setQuery(e.target.value)} />
      <p className="muted">{filtered.length} of {items.length} shown</p>
      {render(filtered)}
    </div>
  );
}
export default DataFilter;
