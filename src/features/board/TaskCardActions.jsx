import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarPopup } from '../../components/ui/DatePicker';

export default function TaskCardActions({ task, cardRef, onOpenCard, onUpdate, onMarkDone, onArchive, onClose }) {
  const panelRef = useRef(null);
  const dueBtnRef = useRef(null);
  const assigneeBtnRef = useRef(null);
  const subPanelRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const [subPanel, setSubPanel] = useState(null); // 'assignee' | 'date' | null

  useEffect(() => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setPos({ top: rect.top, left: rect.right + 8 });
    }
  }, [cardRef]);

  useEffect(() => {
    function handleMouseDown(e) {
      if (
        panelRef.current && !panelRef.current.contains(e.target) &&
        cardRef.current && !cardRef.current.contains(e.target) &&
        (!subPanelRef.current || !subPanelRef.current.contains(e.target))
      ) {
        onClose();
      }
    }
    function handleKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, cardRef]);

  return createPortal(
    <div
      ref={panelRef}
      className="task-card-actions-panel"
      style={{ position: 'fixed', top: pos.top, left: pos.left }}
    >
      <ActionBtn label="Open card" onClick={() => { onOpenCard(); onClose(); }} />
      <div className="task-card-actions-divider" />

      <ActionBtn
        ref={assigneeBtnRef}
        label={task.assignee ? `Assignee · ${task.assignee}` : 'Assignee'}
        onClick={() => setSubPanel(p => p === 'assignee' ? null : 'assignee')}
        active={subPanel === 'assignee'}
      />

      <ActionBtn
        ref={dueBtnRef}
        label={task.due ? `Due date · ${task.due}` : 'Due date'}
        onClick={() => setSubPanel(p => p === 'date' ? null : 'date')}
        active={subPanel === 'date'}
      />

      <div className="task-card-actions-divider" />
      <ActionBtn
        label={task.done ? 'Unmark as done' : 'Mark as done'}
        onClick={() => onMarkDone(task.id)}
      />
      <ActionBtn
        label={task.archived ? 'Unarchive' : 'Archive'}
        onClick={() => { onArchive(task.id); onClose(); }}
        danger
      />

      {subPanel === 'assignee' && (
        <AssigneePopup
          anchorRef={assigneeBtnRef}
          popupRef={subPanelRef}
          value={task.assignee || ''}
          onCommit={val => { onUpdate({ assignee: val }); setSubPanel(null); }}
          onClose={() => setSubPanel(null)}
        />
      )}

      {subPanel === 'date' && (
        <CalendarPopup
          anchorRef={dueBtnRef}
          popupRef={subPanelRef}
          value={task.due || ''}
          onChange={val => { onUpdate({ due: val }); setSubPanel(null); }}
          onClose={() => setSubPanel(null)}
        />
      )}
    </div>,
    document.body
  );
}

function AssigneePopup({ anchorRef, popupRef, value, onCommit, onClose }) {
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 4, left: rect.left });
    }
    inputRef.current?.focus();
  }, [anchorRef]);

  return createPortal(
    <div
      ref={popupRef}
      className="dp-popup"
      style={{ position: 'fixed', top: pos.top, left: pos.left, minWidth: 180, padding: 10 }}
    >
      <input
        ref={inputRef}
        className="task-card-actions-input"
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onBlur={() => onCommit(draft.trim())}
        onKeyDown={e => {
          if (e.key === 'Enter') onCommit(draft.trim());
          if (e.key === 'Escape') onClose();
        }}
        placeholder="assignee initials"
      />
    </div>,
    document.body
  );
}

import { forwardRef } from 'react';
const ActionBtn = forwardRef(function ActionBtn({ label, onClick, danger, active }, ref) {
  return (
    <button
      ref={ref}
      className={`task-card-actions-btn${danger ? ' task-card-actions-btn--danger' : ''}${active ? ' task-card-actions-btn--active' : ''}`}
      onClick={onClick}
      onMouseEnter={e => {
        if (!active) e.currentTarget.style.background = 'var(--bg4)';
        e.currentTarget.style.color = danger ? 'var(--red)' : 'var(--text)';
      }}
      onMouseLeave={e => {
        if (!active) e.currentTarget.style.background = active ? 'var(--bg4)' : 'none';
        e.currentTarget.style.color = danger ? 'var(--red)' : active ? 'var(--text)' : 'var(--text-dim)';
      }}
    >
      {label}
    </button>
  );
});
