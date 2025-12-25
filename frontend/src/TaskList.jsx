function TaskList({ tasks }) {
  return (
    <div>
      {tasks.map(task => (
        <div
          key={task._id}
          style={{
            padding: "10px",
            border: "1px solid gray",
            marginBottom: "8px"
          }}
        >
          <h4>{task.title}</h4>
          {task.desc && <p>{task.desc}</p>}
        </div>
      ))}
    </div>
  );
}

export default TaskList;
