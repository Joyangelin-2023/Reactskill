import { useState } from "react";
import "./App.css";

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { text: "Buy milk", completed: false },
    { text: "Study React", completed: false },
    { text: "Exercise", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");

  // Add new task
  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { text: newTask.trim(), completed: false }]);
    setNewTask("");
  };

  // Toggle completed
  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  // Remove task
  const handleRemoveTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className="app-background">
      <div className="todo-container">
        <h2 className="todo-title">My Tasks</h2>

        {/* Input and button */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={handleAddTask}>Add</button>
        </div>

        {/* Task list */}
        {tasks.length === 0 ? (
          <p className="empty">No tasks for today 🎉</p>
        ) : (
          <ul className="todo-list">
            {tasks.map((task, index) => (
              <li
                key={index}
                className={`todo-item fade-in ${
                  task.completed ? "completed" : ""
                }`}
                onClick={() => toggleTask(index)}
              >
                <span>{task.text}</span>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent toggle when clicking delete
                    handleRemoveTask(index);
                  }}
                >
                  ✖
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
