import { PlusIcon } from '@heroicons/react/24/outline';

export default function NewTabButton({ onClick }) {
  return (
    <button onClick={onClick} title="New project" className="new-tab-btn">
      <PlusIcon style={{ width: 14, height: 14 }} />
    </button>
  );
}
