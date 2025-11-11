"use client";

import { useEffect, useState } from "react";
import { Delete } from "./iconFolders/delete";

type Todo = {
  todo: string;
  id: string;
};

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [todo, setTodo] = useState<Todo[]>([]);
  const createTodo = async () => {
    await fetch("/api/user", {
      method: "POST",
      body: JSON.stringify({
        todo: inputValue,
      }),
    });
    getTodo();
    setInputValue("");
  };

  const deleteTodo = async (id: string) => {
    await fetch("/api/user", {
      method: "DELETE",
      body: JSON.stringify({
        id: id,
      }),
    });
    setTodo((prev) => prev.filter((a) => a.id !== id));
  };
  const getTodo = async () => {
    const response = await fetch("/api/user", {
      method: "GET",
    });
    const data = await response.json();
    setTodo(data);
  };

  useEffect(() => {
    getTodo();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="bg-white/20 backdrop-blur-md rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">
          Todo List ✨
        </h1>
        <div className="flex justify-evenly rounded-lg border m-1">
          <div>All</div>
          <div>Active</div>
          <div>Completed</div>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <input
            value={inputValue}
            placeholder="Write something..."
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-white/80 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            onClick={createTodo}
            className="px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-600 active:scale-95 transition"
          >
            Create
          </button>
        </div>

        <div className="space-y-2 ">
          {todo.map((t, index) => (
            <div
              key={index}
              className="bg-white/30 backdrop-blur-sm p-3 rounded-lg text-white shadow-sm hover:bg-white/40 transition flex justify-between"
            >
              {t.todo}
              <div
                className="flex gap-8"
                onClick={() => {
                  deleteTodo(t.id);
                }}
              >
                <Delete />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
