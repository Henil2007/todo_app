import React, { useState } from "react";
import "../assets/css/home.css";

export const Home = () => {
  const loggedInUser = localStorage.getItem("currentUser");

  const loggedInUserObj = loggedInUser ? JSON.parse(loggedInUser) : null;

  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState([]);
  const [isDisplay, setIsDisplay] = useState(false);

  const addTask = (event) => {
    event.preventDefault();

    if (!loggedInUserObj || loggedInUserObj.id == null) {
      alert("Please login first!");
      return;
    }

    var userTask = JSON.parse(localStorage.getItem("userTask")) || {};

    const userId = loggedInUserObj.id;

    if (userTask[userId] == null) {
      userTask[userId] = [];
    }

    const taskObj = {
      id: crypto.randomUUID(),
      task: input,
      priority: priority,
    };

    userTask[userId].push(taskObj);

    localStorage.setItem("userTask", JSON.stringify(userTask));

    alert("Task added successfully!");

    setInput("");
    setPriority("Medium");
  };

  const displayTask = () => {
    if (!loggedInUserObj) {
      return;
    }

    var userTask = JSON.parse(localStorage.getItem("userTask")) || {};

    const userId = loggedInUserObj.id;

    setTasks(userTask[userId] || []);

    setIsDisplay(true);
  };

  return (
    <div className="body">
      <h1>Welcome Back {loggedInUserObj?.name}</h1>

      <h1 className="todo-title">Todo App</h1>

      <p className="todo-subtitle">Organize your tasks and stay productive.</p>

      <div className="card todo-card">
        <div className="card-body">
          <form onSubmit={addTask}>
            <div className="row g-3">
              <div className="col-md-8">
                <label htmlFor="task" className="form-label">
                  Enter your task
                </label>

                <input
                  type="text"
                  className="form-control"
                  id="task"
                  placeholder="What do you need to do?"
                  required
                  onChange={(event) => {
                    setInput(event.target.value);
                  }}
                />
              </div>

              <div className="col-md-4">
                <label htmlFor="priority" className="form-label">
                  Priority
                </label>

                <select
                  className="form-select"
                  id="priority"
                  defaultValue="Medium"
                  required
                  onChange={(event) => {
                    setPriority(event.target.value);
                  }}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>
            <div className="row g-3 mt-2">
              <div className="col-6">
                <button type="submit" className="btn btn-primary w-100">
                  + Add Task
                </button>
              </div>

              <div className="col-6">
                <button
                  type="button"
                  className="btn btn-outline-primary w-100"
                  onClick={displayTask}
                >
                  Display Tasks
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {
    isDisplay && (
        <div className="card todo-card mt-4">
            <div className="card-body">

                <h3 className="text-center mb-3">
                    Your Tasks
                </h3>

                <table className="table table-bordered table-hover text-center">

                    <thead className="table-dark">
                        <tr>
                            <th>Task</th>
                            <th>Priority</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            tasks.map((task) => (
                                <tr key={task.id}>
                                    <td>{task.task}</td>

                                    <td>
                                        <span className={
                                            task.priority === "High"
                                                ? "badge bg-danger"
                                                : task.priority === "Medium"
                                                ? "badge bg-warning text-dark"
                                                : "badge bg-success"
                                        }>
                                            {task.priority}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        }

                        {
                            tasks.length === 0 && (
                                <tr>
                                    <td colSpan={2}>
                                        No tasks found
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>

                </table>
            </div>
        </div>
    )
}
    </div>
  );
};
