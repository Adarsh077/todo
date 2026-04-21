import { useState } from 'react';
import Field from '../../components/ui/Field';
import { inputStyle, btnGhost, btnDanger } from '../../styles/shared';

export default function ConfirmDeleteModal({ projectName, onConfirm, onClose }) {
  const [input, setInput] = useState('');

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
      }}
    >
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 8, width: 440 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>// delete_project</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-dimmer)', cursor: 'pointer', fontSize: 18, fontFamily: 'var(--font)', lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ color: 'var(--red)', fontSize: 11, lineHeight: 1.6 }}>
            This will permanently delete <strong style={{ color: 'var(--text)' }}>{projectName}</strong> and all its tasks. This action cannot be undone.
          </div>
          <Field label={<>Type <strong style={{ color: 'var(--text)' }}>{projectName}</strong> to confirm</>}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={projectName}
              autoFocus
              onKeyDown={e => e.key === 'Enter' && input === projectName && onConfirm()}
              style={inputStyle}
            />
          </Field>
        </div>
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={btnGhost}>cancel</button>
          <button
            disabled={input !== projectName}
            onClick={onConfirm}
            style={{ ...btnDanger, opacity: input === projectName ? 1 : 0.4, cursor: input === projectName ? 'pointer' : 'not-allowed' }}
          >
            delete project
          </button>
        </div>
      </div>
    </div>
  );
}
