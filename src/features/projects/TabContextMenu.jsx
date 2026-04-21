import { useEffect, useRef } from 'react';

export default function TabContextMenu({ x, y, canClose, onRename, onDuplicate, onDelete, onClose }) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) onClose();
    };
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  // adjust position so menu doesn't overflow viewport
  const menuStyle = {
    position: 'fixed',
    top: y,
    left: x,
    zIndex: 9999,
    background: 'var(--bg2)',
    border: '1px solid var(--border2)',
    borderRadius: 3,
    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
    minWidth: 148,
    padding: '4px 0',
    animation: 'fadeIn 0.1s ease-out',
  };

  return (
    <div ref={menuRef} style={menuStyle}>
      <ContextItem label="Rename" onClick={onRename} />
      <ContextItem label="Duplicate" onClick={onDuplicate} />
      {canClose && (
        <>
          <div style={{ margin: '4px 0', borderTop: '1px solid var(--border)' }} />
          <ContextItem label="Delete" onClick={onDelete} danger />
        </>
      )}
    </div>
  );
}

function ContextItem({ label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'block',
        width: '100%',
        padding: '7px 14px',
        background: 'none',
        border: 'none',
        textAlign: 'left',
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: danger ? 'var(--red)' : 'var(--text-dim)',
        cursor: 'pointer',
        transition: 'background 0.1s, color 0.1s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'var(--bg4)';
        e.currentTarget.style.color = danger ? 'var(--red)' : 'var(--text)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'none';
        e.currentTarget.style.color = danger ? 'var(--red)' : 'var(--text-dim)';
      }}
    >
      {label}
    </button>
  );
}
