import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleInputChange(e) {
    setText(e.target.value);
  }

  function addTask() {
    if (text.trim() !== "") {
      setTasks((t) => [...t, text]);
      setText("");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function editTask(index) {
    const currentTask = tasks[index];
    deleteTask(index);
    setText(currentTask);
  }

  return (
    <div className="app">
      {" "}
      <div className="container">
        <h1 className="header">TODO LIST</h1>

        <div className="input-field">
          <input
            type="text"
            placeholder="add item"
            value={text}
            onChange={handleInputChange}
          />
        </div>
        <button className="add-btn" onClick={addTask}>
          Add
        </button>

        <div className="tasks-box">
          <ul>
            {tasks.map((task, index) => (
              <Task
                key={index}
                task={task}
                handleDelete={() => deleteTask(index)}
                handleEdit={() => editTask(index)}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Task({ task, handleDelete, handleEdit }) {
  return (
    <li>
      <div className="task-content">
        <input type="checkbox" className="task-checkbox" />
        <span className="task-text">{task}</span>
      </div>
      <div className="task-actions">
        <button className="edit-btn" onClick={handleEdit}>
          Edit
        </button>
        <button className="delete-btn" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}

