function TaskList({
  tasks,
  editingId,
  editTitle,
  onEdit,
  onSave,
  onDelete,
  onEditTitleChange
}) {
  return (
    <div>
      {tasks.map((task) => (
        <div
          key={task._id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "6px"
          }}
        >
          {task._id === editingId ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => onEditTitleChange(e.target.value)}
                style={{
                  flex: 1,
                  padding: "6px",
                  marginRight: "8px"
                }}
              />
              <button onClick={() => onSave(task._id)}>Save</button>
            </>
          ) : (
            <>
              <span style={{ flex: 1 }}>{task.title}</span>

              <div>
                <button
                  onClick={() => onEdit(task)}
                  style={{ marginRight: "6px" }}
                >
                  Edit
                </button>
                <button onClick={() => onDelete(task._id)}>Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;


