export default function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 10, color: 'var(--text-dimmer)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 6 }}>
        {label}
      </label>
      {children}
    </div>
  );
}
