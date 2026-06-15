import { useState, useEffect } from "react";
import { todoAPI } from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const response = await todoAPI.get("/tasks");
    setTasks(response.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await todoAPI.post("/tasks", {
      title
    });

    setTitle("");
    fetchTasks();
  };

  const updateTask = async () => {
    await todoAPI.put(`/tasks/${editingId}`, {
      title
    });

    setTitle("");
    setEditingId(null);

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await todoAPI.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const startEdit = (task) => {
    setTitle(task.title);
    setEditingId(task._id);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <button onClick={logout}>
        Logout
      </button>

      <hr />

      <input
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      {editingId ? (
        <button onClick={updateTask}>
          Update Task
        </button>
      ) : (
        <button onClick={addTask}>
          Add Task
        </button>
      )}

      <hr />

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}

            <button
              onClick={() =>
                startEdit(task)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteTask(task._id)
              }
            >
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default Dashboard;