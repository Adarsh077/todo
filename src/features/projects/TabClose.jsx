import { XMarkIcon } from '@heroicons/react/24/outline';

export default function TabClose({ onClick }) {
  return (
    <span onClick={onClick} className="tab-close-btn">
      <XMarkIcon style={{ width: 12, height: 12 }} />
    </span>
  );
}
