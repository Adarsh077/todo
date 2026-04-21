import { memo, useEffect, useRef, useState } from 'react';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction, extractInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { CheckCircleIcon as CheckCircleOutlineIcon } from '@heroicons/react/24/outline';
import { getCardLeftColor } from '../../utils';
import TaskCardActions from './TaskCardActions';

const TaskCard = memo(function TaskCard({ task, onEdit, onInlineRename, onMarkDone, onArchive, onUpdate }) {
  const ref = useRef(null);
  const inputRef = useRef(null);
  const leftColor = getCardLeftColor(task);
  const [dragState, setDragState] = useState('idle');
  const [instruction, setInstruction] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return combine(
      draggable({
        element: el,
        getInitialData: () => ({ type: 'card', taskId: task.id, colId: task.col }),
        onDragStart: () => setDragState('dragging'),
        onDrop: () => setDragState('idle'),
      }),
      dropTargetForElements({
        element: el,
        canDrop: ({ source }) => source.data.type === 'card' && source.data.taskId !== task.id,
        getData: ({ input, element }) =>
          attachInstruction(
            { type: 'card', taskId: task.id, colId: task.col },
            {
              input,
              element,
              operations: { 'reorder-before': 'available', 'reorder-after': 'available' },
              axis: 'vertical',
            },
          ),
        getIsSticky: () => true,
        onDrag: ({ self, source }) => {
          if (source.data.taskId === task.id) { setInstruction(null); return; }
          setInstruction(extractInstruction(self.data));
        },
        onDragLeave: () => setInstruction(null),
        onDrop: () => setInstruction(null),
      }),
    );
  }, [task.id, task.col]);

  useEffect(() => {
    if (editMode && inputRef.current) {
      const el = inputRef.current;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [editMode]);

  function enterEditMode(e) {
    e.preventDefault();
    e.stopPropagation();
    setDraft(task.title);
    setEditMode(true);
  }

  function commitEdit() {
    const title = draft.trim();
    if (title && title !== task.title) onInlineRename?.(task.id, title);
    setEditMode(false);
  }

  function cancelEdit() {
    setEditMode(false);
  }

  const showTopLine    = instruction?.operation === 'reorder-before';
  const showBottomLine = instruction?.operation === 'reorder-after';

  return (
    <div style={{ position: 'relative' }}>
      {showTopLine && <div className="drop-line-horizontal" style={{ top: -4 }} />}
      <div
        ref={ref}
        onClick={editMode ? undefined : () => onEdit(task)}
        onContextMenu={enterEditMode}
        className={[
          'task-card',
          dragState === 'dragging' ? 'task-card--dragging' : '',
          task.done ? 'task-card--done' : '',
          editMode ? 'task-card--editing' : '',
        ].filter(Boolean).join(' ')}
      >
        <div className="task-card-priority-bar" style={{ background: leftColor }} />

        <div className="task-card-title-row">
          {/* Done checkbox */}
          <button
            className={`task-card-done-btn${task.done ? ' task-card-done-btn--checked' : ''}`}
            onClick={e => { e.stopPropagation(); onMarkDone?.(task.id); }}
            title={task.done ? 'Unmark as done' : 'Mark as done'}
          >
            {task.done
              ? <CheckCircleIcon style={{ width: 18, height: 18 }} />
              : <CheckCircleOutlineIcon style={{ width: 18, height: 18 }} />
            }
          </button>

          {editMode ? (
            <input
              ref={inputRef}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') { e.preventDefault(); commitEdit(); }
                if (e.key === 'Escape') cancelEdit();
              }}
              onClick={e => e.stopPropagation()}
              className="task-card-title-input"
            />
          ) : (
            <div className="task-card-title">{task.title}</div>
          )}
        </div>

      </div>

      {editMode && (
        <TaskCardActions
          task={task}
          cardRef={ref}
          onOpenCard={() => onEdit(task)}
          onUpdate={fields => onUpdate?.(task.id, fields)}
          onMarkDone={onMarkDone}
          onArchive={onArchive}
          onClose={cancelEdit}
        />
      )}

      {showBottomLine && <div className="drop-line-horizontal" style={{ bottom: -4 }} />}
    </div>
  );
});

export default TaskCard;
