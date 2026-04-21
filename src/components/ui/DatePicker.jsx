import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { XMarkIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['Su','Mo','Tu','We','Th','Fr','Sa'];

function parseValue(str) {
  if (!str) return null;
  const parts = str.trim().split(' ');
  if (parts.length < 2) return null;
  const m = MONTHS.indexOf(parts[0]);
  const d = parseInt(parts[1], 10);
  if (m === -1 || isNaN(d)) return null;
  const y = parts[2] ? parseInt(parts[2], 10) : new Date().getFullYear();
  return { year: y, month: m, day: d };
}

function formatValue(year, month, day) {
  return `${MONTHS[month]} ${day}`;
}

export function CalendarPopup({ anchorRef, popupRef: externalRef, value, onChange, onClose }) {
  const parsed = parseValue(value);
  const today  = new Date();
  const [year, setYear]   = useState(parsed?.year  ?? today.getFullYear());
  const [month, setMonth] = useState(parsed?.month ?? today.getMonth());
  const [pos, setPos]     = useState({ top: 0, left: 0 });
  const internalRef = useRef(null);
  const popupRef = externalRef || internalRef;

  useEffect(() => {
    if (anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 4, left: rect.left });
    }
  }, [anchorRef]);

  useEffect(() => {
    function handler(e) {
      if (popupRef.current && !popupRef.current.contains(e.target) &&
          anchorRef.current && !anchorRef.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose, anchorRef]);

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  function selectDay(day) {
    onChange(formatValue(year, month, day));
    onClose();
  }

  const firstDow    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(0);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const selectedDay = parsed && parsed.year === year && parsed.month === month ? parsed.day : -1;
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return createPortal(
    <div ref={popupRef} className="dp-popup" style={{ position: 'fixed', top: pos.top, left: pos.left }}>
      <div className="dp-nav">
        <button type="button" className="dp-nav-btn" onClick={prevMonth}><ChevronLeftIcon style={{ width: 14, height: 14 }} /></button>
        <span className="dp-nav-label">{MONTHS[month]} {year}</span>
        <button type="button" className="dp-nav-btn" onClick={nextMonth}><ChevronRightIcon style={{ width: 14, height: 14 }} /></button>
      </div>
      <div className="dp-grid">
        {DAYS.map(d => <div key={d} className="dp-dow">{d}</div>)}
        {cells.map((d, i) => (
          <button
            key={i}
            type="button"
            className={['dp-day', d === 0 ? 'dp-day--empty' : '', d > 0 && isToday(d) ? 'dp-day--today' : '', d > 0 && d === selectedDay ? 'dp-day--selected' : ''].join(' ')}
            onClick={() => d > 0 && selectDay(d)}
            disabled={d === 0}
          >
            {d > 0 ? d : ''}
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}

export default function DatePicker({ value, onChange, placeholder }) {
  const parsed = parseValue(value);
  const today  = new Date();

  const [open, setOpen]     = useState(false);
  const [year, setYear]     = useState(parsed?.year  ?? today.getFullYear());
  const [month, setMonth]   = useState(parsed?.month ?? today.getMonth());
  const [popupPos, setPopupPos] = useState({ top: 0, left: 0, width: 0 });

  const triggerRef = useRef(null);
  const popupRef   = useRef(null);

  // position popup relative to trigger using viewport coords
  function openPicker() {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPopupPos({ top: rect.bottom + 4, left: rect.left, width: rect.width });
    // sync calendar to current value when opening
    const p = parseValue(value);
    setYear(p?.year   ?? today.getFullYear());
    setMonth(p?.month ?? today.getMonth());
    setOpen(true);
  }

  // close on outside click
  useEffect(() => {
    if (!open) return;
    function handler(e) {
      if (
        triggerRef.current && triggerRef.current.contains(e.target) ||
        popupRef.current   && popupRef.current.contains(e.target)
      ) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // reposition on scroll/resize while open
  useEffect(() => {
    if (!open) return;
    function reposition() {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      setPopupPos({ top: rect.bottom + 4, left: rect.left, width: rect.width });
    }
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    return () => {
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
    };
  }, [open]);

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  }

  function selectDay(day) {
    onChange(formatValue(year, month, day));
    setOpen(false);
  }

  function clear(e) {
    e.stopPropagation();
    onChange('');
  }

  // build calendar grid
  const firstDow    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(0); // 0 = empty slot (not null, avoids false match)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const selectedDay = parsed && parsed.year === year && parsed.month === month ? parsed.day : -1;
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="dp-root">
      <button
        ref={triggerRef}
        type="button"
        className={`dp-trigger input${open ? ' dp-trigger--open' : ''}`}
        onClick={openPicker}
      >
        <span className={value ? 'dp-trigger-value' : 'dp-trigger-placeholder'}>
          {value || placeholder || 'Pick a date'}
        </span>
        {value
          ? <span className="dp-clear" onClick={clear}><XMarkIcon style={{ width: 12, height: 12 }} /></span>
          : <span className="dp-icon"><ChevronDownIcon style={{ width: 12, height: 12 }} /></span>
        }
      </button>

      {open && createPortal(
        <div
          ref={popupRef}
          className="dp-popup"
          style={{ top: popupPos.top, left: popupPos.left, minWidth: popupPos.width }}
        >
          <div className="dp-nav">
            <button type="button" className="dp-nav-btn" onClick={prevMonth}><ChevronLeftIcon style={{ width: 14, height: 14 }} /></button>
            <span className="dp-nav-label">{MONTHS[month]} {year}</span>
            <button type="button" className="dp-nav-btn" onClick={nextMonth}><ChevronRightIcon style={{ width: 14, height: 14 }} /></button>
          </div>

          <div className="dp-grid">
            {DAYS.map(d => (
              <div key={d} className="dp-dow">{d}</div>
            ))}
            {cells.map((d, i) => (
              <button
                key={i}
                type="button"
                className={[
                  'dp-day',
                  d === 0           ? 'dp-day--empty'    : '',
                  d > 0 && isToday(d)   ? 'dp-day--today'    : '',
                  d > 0 && d === selectedDay ? 'dp-day--selected' : '',
                ].join(' ')}
                onClick={() => d > 0 && selectDay(d)}
                disabled={d === 0}
              >
                {d > 0 ? d : ''}
              </button>
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
