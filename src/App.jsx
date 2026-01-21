import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

const App = () => {
  return (
    <div className="app-container">
      <h2>STRANGER TASKS</h2>
      <TaskInput />
      <TaskList />
    </div>
  );
};

export default App;
