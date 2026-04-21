export default function Field({ label, children }) {
  return (
    <div>
      <label className="field-label" style={{ display: 'block' }}>
        {label}
      </label>
      {children}
    </div>
  );
}
