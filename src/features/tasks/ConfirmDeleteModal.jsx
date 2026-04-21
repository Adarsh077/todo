import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Field from '../../components/ui/Field';

export default function ConfirmDeleteModal({ projectName, onConfirm, onClose }) {
  const [input, setInput] = useState('');

  return (
    <div
      className="modal-backdrop"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        <div className="modal-header">
          <span className="modal-title">delete project</span>
          <button className="modal-close" onClick={onClose}><XMarkIcon style={{ width: 16, height: 16 }} /></button>
        </div>
        <div className="modal-body">
          <div style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 13,
            color: 'var(--text-dim)',
            lineHeight: 1.7,
            borderLeft: '3px solid var(--red)',
            paddingLeft: 14,
          }}>
            This will permanently delete{' '}
            <strong style={{ color: 'var(--text)', fontStyle: 'normal' }}>{projectName}</strong>
            {' '}and all its tasks. This action cannot be undone.
          </div>
          <Field label={<>Type <strong style={{ color: 'var(--text)', fontWeight: 400 }}>{projectName}</strong> to confirm</>}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={projectName}
              autoFocus
              onKeyDown={e => e.key === 'Enter' && input === projectName && onConfirm()}
              className="input"
            />
          </Field>
        </div>
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-ghost">cancel</button>
          <button
            disabled={input !== projectName}
            onClick={onConfirm}
            className="btn btn-danger"
            style={{ opacity: input === projectName ? 1 : 0.35, cursor: input === projectName ? 'pointer' : 'not-allowed' }}
          >
            delete project
          </button>
        </div>
      </div>
    </div>
  );
}
