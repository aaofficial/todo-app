"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const getTasks = async () => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get("http://127.0.0.1:8000/api/tasks/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access");
      await axios.post(
        "http://127.0.0.1:8000/api/tasks/",
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      getTasks();
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Tasks</h1>

      <form onSubmit={addTask} className="flex mb-4">
        <input
          type="text"
          placeholder="New Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-grow border p-2 rounded-l"
        />
        <button className="bg-green-500 text-white px-4 rounded-r hover:bg-green-600">
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center justify-between border p-2 rounded">
            <span>{task.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
