import { memo, useEffect, useRef, useState, useCallback } from 'react';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction, extractInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { EllipsisVerticalIcon } from '@heroicons/react/24/outline';
import TaskCard from './TaskCard';
import AddTaskButton from './AddTaskButton';
import ColumnMenu from './ColumnMenu';

const Column = memo(function Column({ col, tasks, onAddTask, onEdit, onRenameCol, onDeleteCol, onInlineRenameTask, onMarkDone, onArchive, onUpdateTask }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const [renamingCol, setRenamingCol] = useState(false);
  const [renameDraft, setRenameDraft] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const textareaRef = useRef(null);
  const renameRef = useRef(null);
  const rootRef = useRef(null);
  const headerRef = useRef(null);
  const bodyRef = useRef(null);
  const menuBtnRef = useRef(null);

  const [dragState, setDragState] = useState('idle');
  const [columnInstruction, setColumnInstruction] = useState(null);
  const [isCardOver, setIsCardOver] = useState(false);
  const [entering, setEntering] = useState(true);

  useEffect(() => {
    if (adding && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [adding]);

  useEffect(() => {
    if (renamingCol) { renameRef.current?.focus(); renameRef.current?.select(); }
  }, [renamingCol]);

  useEffect(() => {
    const id = setTimeout(() => setEntering(false), 200);
    return () => clearTimeout(id);
  }, []);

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
          if (source.data.colId === col.id) { setColumnInstruction(null); return; }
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

  function commitRename() {
    const name = renameDraft.trim();
    if (name) onRenameCol?.(col.id, name);
    setRenamingCol(false);
  }
  function startRename() {
    setRenameDraft(col.name);
    setRenamingCol(true);
    setMenuOpen(false);
  }

  const handleMenuRename = useCallback(() => startRename(), [col.name]);
  const handleMenuDelete = useCallback(() => { setMenuOpen(false); onDeleteCol?.(col.id); }, [col.id, onDeleteCol]);

  const showLeftLine  = columnInstruction?.operation === 'reorder-before';
  const showRightLine = columnInstruction?.operation === 'reorder-after';

  return (
    <div style={{ position: 'relative', display: 'flex', flexShrink: 0 }}>
      {showLeftLine && <div className="drop-line-vertical" style={{ left: -7 }} />}
      <div
        ref={rootRef}
        className={`column-root${dragState === 'dragging' ? ' column-root--dragging' : ''}${entering ? ' column-root--entering' : ''}`}
      >
        <div ref={headerRef} className="column-header" onDoubleClick={startRename}>
          {renamingCol ? (
            <input
              ref={renameRef}
              value={renameDraft}
              onChange={e => setRenameDraft(e.target.value)}
              onBlur={commitRename}
              onKeyDown={e => {
                if (e.key === 'Enter') commitRename();
                if (e.key === 'Escape') setRenamingCol(false);
              }}
              onClick={e => e.stopPropagation()}
              className="column-title-input"
            />
          ) : (
            <div className="column-title">{col.name}</div>
          )}
          <button
            ref={menuBtnRef}
            className="column-menu-btn"
            onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); }}
            title="Column options"
          >
            <EllipsisVerticalIcon style={{ width: 16, height: 16 }} />
          </button>
          {menuOpen && (
            <ColumnMenu
              anchorRef={menuBtnRef}
              onRename={handleMenuRename}
              onDelete={handleMenuDelete}
              onClose={() => setMenuOpen(false)}
            />
          )}
        </div>

        <div
          ref={bodyRef}
          className={`column-body${isCardOver && tasks.filter(t => !t.archived).length === 0 ? ' column-body--card-over' : ''}`}
        >
          {tasks.filter(t => !t.archived).map(t => (
            <TaskCard
              key={t.id}
              task={t}
              onEdit={onEdit}
              onInlineRename={onInlineRenameTask}
              onMarkDone={onMarkDone}
              onArchive={onArchive}
              onUpdate={onUpdateTask}
            />
          ))}
          {adding && (
            <div className="inline-add-input">
              <input
                ref={textareaRef}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Escape') cancel();
                  if (e.key === 'Enter') { e.preventDefault(); commit(); }
                }}
                onBlur={cancel}
                placeholder="task title..."
              />
            </div>
          )}
        </div>

        {!adding && <AddTaskButton onClick={() => setAdding(true)} />}
      </div>
      {showRightLine && <div className="drop-line-vertical" style={{ right: -7 }} />}
    </div>
  );
});

export default Column;
