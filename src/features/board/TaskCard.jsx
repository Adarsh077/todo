import { memo, useEffect, useRef, useState } from 'react';
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { attachInstruction, extractInstruction } from '@atlaskit/pragmatic-drag-and-drop-hitbox/list-item';
import { getCardLeftColor } from '../../utils';

const TaskCard = memo(function TaskCard({ task, onEdit }) {
  const ref = useRef(null);
  const leftColor = getCardLeftColor(task);
  const [dragState, setDragState] = useState('idle'); // idle | dragging | over
  const [instruction, setInstruction] = useState(null);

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
          if (source.data.taskId === task.id) {
            setInstruction(null);
            return;
          }
          setInstruction(extractInstruction(self.data));
        },
        onDragLeave: () => setInstruction(null),
        onDrop: () => setInstruction(null),
      }),
    );
  }, [task.id, task.col]);

  const showTopLine = instruction?.operation === 'reorder-before';
  const showBottomLine = instruction?.operation === 'reorder-after';

  return (
    <div style={{ position: 'relative' }}>
      {showTopLine && <DropLine position="top" />}
      <div
        ref={ref}
        onClick={() => onEdit(task)}
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          borderLeft: `3px solid ${leftColor}`,
          borderRadius: 5,
          padding: '11px 12px',
          cursor: 'grab',
          position: 'relative',
          opacity: dragState === 'dragging' ? 0.4 : 1,
        }}
      >
        <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.5, marginBottom: 8 }}>
          {task.title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text-dimmer)' }}>{task.assignee}</span>
          <span style={{ fontSize: 10, color: 'var(--text-dimmer)' }}>{task.due}</span>
        </div>
      </div>
      {showBottomLine && <DropLine position="bottom" />}
    </div>
  );
});

function DropLine({ position }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [position]: -5,
        height: 2,
        background: 'var(--accent)',
        borderRadius: 2,
        pointerEvents: 'none',
      }}
    />
  );
}

export default TaskCard;
