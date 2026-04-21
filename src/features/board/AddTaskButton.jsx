import { PlusIcon } from '@heroicons/react/24/outline';

export default function AddTaskButton({ onClick }) {
  return (
    <button onClick={onClick} className="add-task-btn">
      <PlusIcon style={{ width: 12, height: 12 }} /> add task
    </button>
  );
}
