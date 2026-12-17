// A small reusable piece: label + control + error message.
function FormField({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <div className="error" role="alert">{error}</div>}
    </div>
  );
}
export default FormField;
