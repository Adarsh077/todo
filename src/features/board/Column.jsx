import { memo, useEffect, useRef, useState } from 'react';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction, extractInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import TaskCard from './TaskCard';
import AddTaskButton from './AddTaskButton';

const Column = memo(function Column({ col, tasks, onAddTask, onEdit }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const inputRef = useRef(null);
  const rootRef = useRef(null);
  const headerRef = useRef(null);
  const bodyRef = useRef(null);

  const [dragState, setDragState] = useState('idle');
  const [columnInstruction, setColumnInstruction] = useState(null);
  const [isCardOver, setIsCardOver] = useState(false);

  useEffect(() => { if (adding) inputRef.current?.focus(); }, [adding]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const headerEl = headerRef.current;
    const bodyEl = bodyRef.current;
    if (!rootEl || !headerEl || !bodyEl) return;

    return combine(
      draggable({
        element: rootEl,
        dragHandle: headerEl,
        getInitialData: () => ({ type: 'column', colId: col.id }),
        onDragStart: () => setDragState('dragging'),
        onDrop: () => setDragState('idle'),
      }),
      dropTargetForElements({
        element: rootEl,
        canDrop: ({ source }) => source.data.type === 'column' && source.data.colId !== col.id,
        getData: ({ input, element }) =>
          attachInstruction(
            { type: 'column', colId: col.id },
            {
              input,
              element,
              operations: { 'reorder-before': 'available', 'reorder-after': 'available' },
              axis: 'horizontal',
            },
          ),
        getIsSticky: () => true,
        onDrag: ({ self, source }) => {
          if (source.data.colId === col.id) {
            setColumnInstruction(null);
            return;
          }
          setColumnInstruction(extractInstruction(self.data));
        },
        onDragLeave: () => setColumnInstruction(null),
        onDrop: () => setColumnInstruction(null),
      }),
      dropTargetForElements({
        element: bodyEl,
        canDrop: ({ source }) => source.data.type === 'card',
        getData: () => ({ type: 'column-body', colId: col.id }),
        getIsSticky: () => true,
        onDragEnter: () => setIsCardOver(true),
        onDragLeave: () => setIsCardOver(false),
        onDrop: () => setIsCardOver(false),
      }),
    );
  }, [col.id]);

  function commit() {
    const title = draft.trim();
    if (title) onAddTask(col.id, title);
    setDraft('');
    setAdding(false);
  }

  function cancel() { setDraft(''); setAdding(false); }

  const showLeftLine = columnInstruction?.operation === 'reorder-before';
  const showRightLine = columnInstruction?.operation === 'reorder-after';

  return (
    <div style={{ position: 'relative', display: 'flex', flexShrink: 0 }}>
      {showLeftLine && <ColumnDropLine position="left" />}
      <div
        ref={rootRef}
        style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 6,
          width: 260,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: 'calc(100vh - 120px)',
          opacity: dragState === 'dragging' ? 0.4 : 1,
        }}
      >
        <div
          ref={headerRef}
          style={{
            padding: '12px 14px 10px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
            cursor: 'grab',
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: col.color, flexShrink: 0 }} />
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.8px', flex: 1 }}>
            {col.name}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-dimmer)', background: 'var(--bg3)', padding: '1px 6px', borderRadius: 3 }}>
            {tasks.length}
          </div>
        </div>

        <div
          ref={bodyRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            background: isCardOver && tasks.length === 0 ? 'var(--bg3)' : undefined,
            minHeight: 40,
          }}
        >
          {tasks.map(t => (
            <TaskCard key={t.id} task={t} onEdit={onEdit} />
          ))}
          {adding && (
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--accent)', borderRadius: 5, padding: '9px 10px' }}>
              <input
                ref={inputRef}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') cancel(); }}
                onBlur={cancel}
                placeholder="task title..."
                style={{ width: '100%', background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontFamily: 'var(--font)', fontSize: 12 }}
              />
            </div>
          )}
        </div>

        {!adding && <AddTaskButton onClick={() => setAdding(true)} />}
      </div>
      {showRightLine && <ColumnDropLine position="right" />}
    </div>
  );
});

function ColumnDropLine({ position }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        [position]: -7,
        width: 2,
        background: 'var(--accent)',
        borderRadius: 2,
        pointerEvents: 'none',
      }}
    />
  );
}

export default Column;
