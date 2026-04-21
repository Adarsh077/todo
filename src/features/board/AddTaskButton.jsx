export default function AddTaskButton({ onClick }) {
  return (
    <button onClick={onClick} className="add-task-btn">
      + add task
    </button>
  );
}
