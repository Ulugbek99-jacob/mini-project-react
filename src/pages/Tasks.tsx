import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

type Task = {
  _id: string;
  title: string;
  description: string;
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getTasks();
  }, []);

  const getTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const createTask = async () => {
    if (!title) return toast.error("Title required");
  
    await API.post("/tasks", { title, description });
  
    toast.success("Task added");
  
    setTitle("");
    setDescription("");
    getTasks();
  };

  const deleteTask = async (id: string) => {
    await API.delete(`/tasks/${id}`);
    toast.success("Task deleted");
    getTasks();
  };

  const updateTask = async (id: string) => {
    await API.put(`/tasks/${id}`, {
      title: editTitle,
      description: editDesc,
    });

    setEditingId(null);
    setEditTitle("");
    setEditDesc("");
    getTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      
      {/* HEADER */}
      <div className="max-w-3xl mx-auto flex justify-between items-center mb-8 text-white">
        <h1 className="text-3xl font-bold">My Tasks</h1>
        <button
          onClick={logout}
          className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200"
        >
          Logout
        </button>
      </div>

      {/* CARD */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-xl">
        
        {/* CREATE */}
        <div className="mb-6">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 mb-2 border rounded-lg text-black bg-gray-50"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 mb-2 border rounded-lg text-black bg-gray-50"
          />

          <button
            onClick={createTask}
            className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
          >
            + Add Task
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="p-4 bg-gray-50 rounded-xl flex justify-between items-center"
            >
              <div className="w-full">

                {editingId === task._id ? (
                  <>
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full p-2 mb-2 border rounded-lg"
                    />
                    <input
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="w-full p-2 border rounded-lg"
                    />
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-gray-800">
                      {task.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {task.description}
                    </p>
                  </>
                )}

              </div>

              <div className="flex gap-2 ml-3">
                {editingId === task._id ? (
                  <button
                    onClick={() => updateTask(task._id)}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(task._id);
                      setEditTitle(task.title);
                      setEditDesc(task.description);
                    }}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}