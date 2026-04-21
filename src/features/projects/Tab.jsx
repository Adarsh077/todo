import { useRef, useEffect } from 'react';
import TabClose from './TabClose';

export default function Tab({ project, isActive, isRenaming, canClose, onSelect, onDoubleClick, onClose, onRename, onRenameEnd }) {
  const renameRef = useRef(null);

  useEffect(() => {
    if (isRenaming) {
      renameRef.current?.focus();
      renameRef.current?.select();
    }
  }, [isRenaming]);

  return (
    <div
      onClick={onSelect}
      onDoubleClick={onDoubleClick}
      className={`tab${isActive ? ' tab--active' : ''}`}
      style={{ marginBottom: isActive ? -1 : 0 }}
    >
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: project.color, flexShrink: 0 }} />

      {isRenaming ? (
        <input
          ref={renameRef}
          defaultValue={project.name}
          onBlur={e => onRename(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') onRename(e.target.value);
            if (e.key === 'Escape') onRenameEnd();
          }}
          onClick={e => e.stopPropagation()}
          style={{
            background: 'none', border: 'none', outline: 'none',
            fontFamily: 'var(--font)', fontSize: 11, color: 'var(--text)',
            width: 90, padding: 0,
          }}
        />
      ) : (
        <span style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis' }}>{project.name}</span>
      )}

      {canClose && <TabClose onClick={onClose} />}
    </div>
  );
}
