import { useTasks } from "../context/TaskContext";

const TaskItem = ({ task }) => {
  const { deleteTask } = useTasks();

  return (
    <li>
      {task.text}
      <button onClick={() => deleteTask(task.id)}>❌</button>
    </li>
  );
};

export default TaskItem;
