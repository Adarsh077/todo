import { useState } from 'react';
import Field from '../../components/ui/Field';
import { inputStyle, btnGhost, btnPrimary, btnDanger } from '../../styles/shared';

export default function TaskModal({ task, columns, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(
    task ? { ...task } : { title: '', priority: 'med', assignee: '', due: '', col: columns[0]?.id }
  );
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
      }}
    >
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border2)',
        borderRadius: 8, width: 440, maxHeight: '80vh', overflowY: 'auto',
      }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>{task ? '// edit_task' : '// new_task'}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-dimmer)', cursor: 'pointer', fontSize: 18, fontFamily: 'var(--font)', lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Title">
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Task description..." autoFocus style={inputStyle} />
          </Field>
          <Field label="Column">
            <select value={form.col} onChange={e => set('col', e.target.value)} style={inputStyle}>
              {columns.map(c => <option key={c.id} value={c.id} style={{ background: 'var(--bg3)' }}>{c.name}</option>)}
            </select>
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Priority">
              <select value={form.priority} onChange={e => set('priority', e.target.value)} style={inputStyle}>
                <option value="low" style={{ background: 'var(--bg3)' }}>low</option>
                <option value="med" style={{ background: 'var(--bg3)' }}>medium</option>
                <option value="high" style={{ background: 'var(--bg3)' }}>high</option>
              </select>
            </Field>
            <div />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Assignee">
              <input value={form.assignee} onChange={e => set('assignee', e.target.value)} placeholder="initials" style={inputStyle} />
            </Field>
            <Field label="Due date">
              <input value={form.due} onChange={e => set('due', e.target.value)} placeholder="Apr 30" style={inputStyle} />
            </Field>
          </div>
        </div>
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          {task && <button onClick={() => onDelete(task.id)} style={btnDanger}>delete</button>}
          <button onClick={onClose} style={btnGhost}>cancel</button>
          <button onClick={() => onSave(form)} style={btnPrimary}>save</button>
        </div>
      </div>
    </div>
  );
}
