import { useEffect, useState } from "react";
import TaskList from "./Tasklist";

function App() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data.tasks || data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/tasks/${id}`, {
      method: "DELETE",
    }).then(() => {
      setTasks((prev) => prev.filter((task) => task._id !== id));
    });
  };

  const handleSave = (id) => {
    fetch(`http://localhost:3000/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTasks((prev) =>
          prev.map((task) => (task._id === id ? updatedTask : task))
        );

        setEditingId(null);
        setEditTitle("");
      });
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        fontFamily: "sans-serif",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Task Manager
      </h1>

      {/* Add Task Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();

          fetch("http://localhost:3000/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title }),
          })
            .then((res) => res.json())
            .then((newTask) => {
              setTasks((prev) => [...prev, newTask]);
              setTitle("");
            });
        }}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            flex: 1,
            padding: "8px",
            fontSize: "14px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </form>

      {loading && (
        <p style={{ textAlign: "center", color: "#666" }}>Loading tasks...</p>
      )}

      {!loading && (
        <TaskList
          tasks={tasks}
          editingId={editingId}
          editTitle={editTitle}
          onEdit={(task) => {
            setEditingId(task._id);
            setEditTitle(task.title);
          }}
          onEditTitleChange={setEditTitle}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
