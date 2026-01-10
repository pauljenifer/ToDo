import { useEffect, useState } from "react";
import { getTodos, updateTodo, deleteTodo } from "../services/todoApi";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const fetchTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);


  const toggleComplete = async (id, completed) => {
    await updateTodo(id, { completed: !completed });
    fetchTodos();
  };


  const removeTodo = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  // 🔹 START EDIT
  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditText(todo.title);
  };

  // 🔹 SAVE EDIT
  const saveEdit = async (id) => {
    if (!editText.trim()) return;
    await updateTodo(id, { title: editText });
    setEditId(null)
    
    setEditText("");
    fetchTodos();
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-white p-6 shadow w-96">
        <h2 className="text-xl font-bold mb-4">Task List</h2>

        <div className="py-6">
          {todos.map((todo) => (
            <div
              key={todo._id}
              className="flex justify-between items-center mb-3"
            >
              {/* LEFT SIDE: TEXT / INPUT */}
              {editId === todo._id ? (
                <input
                  className="border p-1 flex-1 mr-2"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  onClick={() =>
                    toggleComplete(todo._id, todo.completed)
                  }
                  className={`cursor-pointer flex-1 ${
                    todo.completed
                      ? "line-through text-gray-500"
                      : ""
                  }`}
                >
                  {todo.title}
                </span>
              )}

              {/* RIGHT SIDE: BUTTONS */}
              <div className="flex space-x-3">
                <button
                  onClick={() => removeTodo(todo._id)}
                  className="text-red-600"
                >
                  Delete
                </button>

                {editId === todo._id ? (
                  <button
                    onClick={() => saveEdit(todo._id)}
                    className="text-green-600"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Todo;
