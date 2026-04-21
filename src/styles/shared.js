export const inputStyle = {
  width: '100%',
  background: 'var(--bg3)',
  border: '1px solid var(--border)',
  borderRadius: 2,
  padding: '9px 11px',
  color: 'var(--text)',
  fontFamily: 'var(--font-mono)',
  fontSize: 12,
  outline: 'none',
  transition: 'border-color 0.15s',
};

const btnBase = {
  padding: '8px 16px',
  borderRadius: 2,
  fontFamily: 'var(--font-mono)',
  fontSize: 10,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  cursor: 'pointer',
  border: '1px solid',
  transition: 'all 0.15s',
};

export const btnGhost   = { ...btnBase, background: 'none', borderColor: 'var(--border)', color: 'var(--text-dim)' };
export const btnPrimary = { ...btnBase, background: 'var(--accent-dim)', borderColor: 'var(--accent)', color: 'var(--accent)' };
export const btnDanger  = { ...btnBase, background: 'rgba(217,79,61,0.08)', borderColor: 'var(--red)', color: 'var(--red)' };
