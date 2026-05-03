import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    API.get("/projects").then((res) => setProjects(res.data));
  }, []);

  const createProject = async () => {
    await API.post("/projects", { name, members: [] });
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-6">Dashboard 🚀</h1>

      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-2">
        <input
          className="border p-2 rounded w-full"
          placeholder="Project Name"
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={createProject}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Create
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div
            key={p._id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <a
              href={`/project/${p._id}`}
              className="text-blue-500 mt-2 inline-block"
            >
              Open →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}