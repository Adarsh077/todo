import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Field from '../../components/ui/Field';
import DatePicker from '../../components/ui/DatePicker';

export default function TaskModal({ task, columns, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(
    task ? { ...task } : { title: '', priority: 'med', assignee: '', due: '', col: columns[0]?.id }
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div
      className="modal-backdrop"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        <div className="modal-header">
          <span className="modal-title">{task ? 'edit task' : 'new task'}</span>
          <button className="modal-close" onClick={onClose}><XMarkIcon style={{ width: 16, height: 16 }} /></button>
        </div>

        <div className="modal-body">
          {/* Task info group */}
          <Field label="Title">
            <input
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="Task description..."
              autoFocus
              className="input"
              style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13 }}
            />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Column">
              <select value={form.col} onChange={e => set('col', e.target.value)} className="input">
                {columns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Priority">
              <select value={form.priority} onChange={e => set('priority', e.target.value)} className="input">
                <option value="low">Low</option>
                <option value="med">Medium</option>
                <option value="high">High</option>
              </select>
            </Field>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid var(--border)', margin: '2px 0' }} />

          {/* Assignment group */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Assignee">
              <input value={form.assignee} onChange={e => set('assignee', e.target.value)} placeholder="initials" className="input" />
            </Field>
            <Field label="Due date">
              <DatePicker
                value={form.due}
                onChange={v => set('due', v)}
                placeholder="Apr 30"
              />
            </Field>
          </div>
        </div>

        <div className="modal-footer">
          {task && (
            <button
              onClick={() => onDelete(task.id)}
              className="btn btn-danger"
              style={{ marginRight: 'auto' }}
            >
              delete
            </button>
          )}
          <button onClick={onClose} className="btn btn-ghost">cancel</button>
          <button onClick={() => onSave(form)} className="btn btn-primary">save</button>
        </div>
      </div>
    </div>
  );
}
