import { useEffect, useRef } from 'react';

export default function ColumnMenu({ anchorRef, onRename, onDelete, onClose }) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target) &&
          anchorRef.current && !anchorRef.current.contains(e.target)) {
        onClose();
      }
    };
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, anchorRef]);

  return (
    <div ref={menuRef} className="column-menu">
      <MenuItem label="Rename" onClick={onRename} />
      <div className="column-menu-divider" />
      <MenuItem label="Delete" onClick={onDelete} danger />
    </div>
  );
}

function MenuItem({ label, onClick, danger }) {
  return (
    <button
      className={`column-menu-item${danger ? ' column-menu-item--danger' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
