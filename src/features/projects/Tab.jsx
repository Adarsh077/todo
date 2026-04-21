import { useRef, useEffect, useState, useCallback } from 'react';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import TabClose from './TabClose';
import TabContextMenu from './TabContextMenu';

export default function Tab({
  project, isActive, isRenaming, canClose,
  onSelect, onDoubleClick, onClose, onRename, onRenameEnd,
  onDuplicate, onDragDrop,
}) {
  const renameRef = useRef(null);
  const mirrorRef = useRef(null);
  const tabRef = useRef(null);
  const [dropSide, setDropSide] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  useEffect(() => {
    if (isRenaming) {
      renameRef.current?.focus();
      renameRef.current?.select();
    }
  }, [isRenaming]);

  // sync input width to mirror span
  const syncWidth = useCallback(() => {
    if (mirrorRef.current && renameRef.current) {
      const w = mirrorRef.current.offsetWidth;
      renameRef.current.style.width = Math.max(40, Math.min(w + 4, 180)) + 'px';
    }
  }, []);

  useEffect(() => {
    if (isRenaming) syncWidth();
  }, [isRenaming, syncWidth]);

  // drag-and-drop
  useEffect(() => {
    const el = tabRef.current;
    if (!el) return;
    return combine(
      draggable({
        element: el,
        getInitialData: () => ({ type: 'tab', tabId: project.id }),
        onDragStart: () => setIsDragging(true),
        onDragEnd: () => setIsDragging(false),
      }),
      dropTargetForElements({
        element: el,
        canDrop: ({ source }) => source.data.type === 'tab' && source.data.tabId !== project.id,
        getData: ({ input }) => {
          const rect = el.getBoundingClientRect();
          const side = input.clientX < rect.left + rect.width / 2 ? 'left' : 'right';
          return { type: 'tab', tabId: project.id, side };
        },
        onDrag: ({ self }) => setDropSide(self.data.side),
        onDragLeave: () => setDropSide(null),
        onDrop: ({ source, self }) => {
          setDropSide(null);
          onDragDrop?.(source.data.tabId, project.id, self.data.side);
        },
      }),
    );
  }, [project.id, onDragDrop]);

  const handleContextMenu = useCallback((e) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <>
      <div
        ref={tabRef}
        onClick={onSelect}
        onDoubleClick={onDoubleClick}
        onContextMenu={handleContextMenu}
        className={`tab${isActive ? ' tab--active' : ''}${isDragging ? ' tab--dragging' : ''}`}
        style={{
          marginBottom: isActive ? -1 : 0,
          position: 'relative',
        }}
      >
        {dropSide === 'left' && <span className="tab-drop-indicator tab-drop-indicator--left" />}
        {dropSide === 'right' && <span className="tab-drop-indicator tab-drop-indicator--right" />}

        <div style={{ width: 6, height: 6, borderRadius: '50%', background: project.color, flexShrink: 0 }} />

        {isRenaming ? (
          <span style={{ position: 'relative', display: 'inline-block' }}>
            {/* mirror span for dynamic width measurement */}
            <span
              ref={mirrorRef}
              aria-hidden
              style={{
                position: 'absolute',
                visibility: 'hidden',
                whiteSpace: 'pre',
                fontFamily: 'var(--font)',
                fontSize: 11,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                pointerEvents: 'none',
                top: 0, left: 0,
              }}
            >
              {renameRef.current?.value || project.name}
            </span>
            <input
              ref={renameRef}
              defaultValue={project.name}
              onInput={() => {
                if (mirrorRef.current) mirrorRef.current.textContent = renameRef.current.value || project.name;
                syncWidth();
              }}
              onBlur={e => onRename(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') onRename(e.target.value);
                if (e.key === 'Escape') onRenameEnd();
              }}
              onClick={e => e.stopPropagation()}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: '1px solid var(--border2)',
                outline: 'none',
                fontFamily: 'var(--font)',
                fontSize: 11,
                color: 'var(--text)',
                padding: '0 0 1px 0',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                width: 90,
                minWidth: 40,
                maxWidth: 180,
              }}
            />
          </span>
        ) : (
          <span style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis' }}>{project.name}</span>
        )}

      </div>

      {contextMenu && (
        <TabContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          isActive={isActive}
          canClose={canClose}
          onRename={() => { setContextMenu(null); onDoubleClick(); }}
          onDuplicate={() => { setContextMenu(null); onDuplicate?.(); }}
          onDelete={() => { setContextMenu(null); onClose(new Event('click')); }}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}
