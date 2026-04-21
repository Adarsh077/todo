import { useState, useRef, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function AddColumnModal({ onConfirm, onClose }) {
  const [name, setName] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const submit = () => {
    if (name.trim()) onConfirm(name.trim());
  };

  return (
    <div
      className="modal-backdrop"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box" style={{ width: 340 }}>
        <div className="modal-header">
          <span className="modal-title">new column</span>
          <button className="modal-close" onClick={onClose}><XMarkIcon style={{ width: 16, height: 16 }} /></button>
        </div>
        <div className="modal-body">
          <input
            ref={inputRef}
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') submit();
              if (e.key === 'Escape') onClose();
            }}
            placeholder="Column name"
            className="input"
          />
        </div>
        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-ghost">cancel</button>
          <button
            onClick={submit}
            disabled={!name.trim()}
            className="btn btn-primary"
            style={{ opacity: name.trim() ? 1 : 0.35, cursor: name.trim() ? 'pointer' : 'not-allowed' }}
          >
            add column
          </button>
        </div>
      </div>
    </div>
  );
}
