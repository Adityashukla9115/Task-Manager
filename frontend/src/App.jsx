import { useEffect, useState } from "react";
import TaskList from "./Tasklist";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data.tasks || data);
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
