
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";


const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async () => {
    await API.post("/tasks", form);
    setForm({ title: "", description: "" });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="bg-white border-b shadow-sm px-6 py-3 flex justify-between items-center">
        <h1
          className="text-xl font-semibold cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          Task Manager
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="max-w-3xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl font-bold mb-6 text-center">
            Task Dashboard
          </h1>

          {/* Form Card */}
          <div className="bg-white p-4 rounded-2xl shadow mb-6">
            <div className="flex flex-col gap-3">
              <input
                className="border p-2 rounded"
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />

              <input
                className="border p-2 rounded"
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
              />

              <button
                disabled={!form.title || !form.description}
                className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-90"
              >
                Add Task
              </button>
            </div>
          </div>

          {/* Tasks List */}
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">{task.title}</h3>
                  <p className="text-gray-500 text-sm">{task.description}</p>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                    {task.status}
                  </span>
                </div>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;