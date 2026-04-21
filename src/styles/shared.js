export const inputStyle = {
  width: '100%',
  background: 'var(--bg3)',
  border: '1px solid var(--border)',
  borderRadius: 4,
  padding: '8px 10px',
  color: 'var(--text)',
  fontFamily: 'var(--font)',
  fontSize: 12,
  outline: 'none',
};

const btnBase = {
  padding: '7px 14px',
  borderRadius: 4,
  fontFamily: 'var(--font)',
  fontSize: 12,
  cursor: 'pointer',
  border: '1px solid',
  transition: 'all 0.1s',
};

export const btnGhost = { ...btnBase, background: 'none', borderColor: 'var(--border)', color: 'var(--text-dim)' };
export const btnPrimary = { ...btnBase, background: 'var(--accent-dim)', borderColor: 'var(--accent)', color: 'var(--accent)' };
export const btnDanger = { ...btnBase, background: 'rgba(224,108,117,0.1)', borderColor: 'var(--red)', color: 'var(--red)' };
