export default function Notice({ error, message }) {
  if (error) return <div className="notice error" role="alert">{error}</div>;
  if (message) return <div className="notice ok" role="status">{message}</div>;
  return null;
}
