import { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";

export default function Project() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await API.get(`/tasks/${id}`);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [id]);

  const createTask = async () => {
    if (!title.trim()) return;

    await API.post("/tasks", { title, projectId: id });
    setTitle("");
    fetchTasks();
  };

  const markDone = async (taskId) => {
    await API.put(`/tasks/${taskId}`, { status: "done" });
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      {/* Back Button */}
      <button
        onClick={() => (window.location.href = "/dashboard")}
        className="mb-4 bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
      >
        Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Project Tasks</h1>

      {/* Add Task */}
      <div className="bg-white p-4 rounded shadow mb-4 flex gap-2">
        <input
          value={title}
          className="border p-2 rounded w-full"
          placeholder="Task title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={createTask}
          disabled={!title.trim()}
          className="bg-green-500 text-white px-4 rounded disabled:opacity-50"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{t.title}</p>

              <span
                className={`text-xs px-2 py-1 rounded ${
                  t.status === "done"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {t.status}
              </span>
            </div>

            <button
              onClick={() => markDone(t._id)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Done
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}