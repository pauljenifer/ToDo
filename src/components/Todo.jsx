import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/todos";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return;
    await axios.post(API, { title });
    setTitle("");
    fetchTodos();
  };

  const updateTodo = async (id, completed) => {
    await axios.put(`${API}/${id}`, { completed: !completed });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  return (
    <div className="bg-white p-6 rounded shadow-md w-96">
      <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>

      <div className="flex mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Add todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 ml-2"
        >
          Add
        </button>
      </div>

      {todos.map((todo) => (
        <div
          key={todo._id}
          className="flex justify-between items-center mb-2"
        >
          <span
            onClick={() => updateTodo(todo._id, todo.completed)}
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-500" : ""
            }`}
          >
            {todo.title}
          </span>
          <button
            onClick={() => deleteTodo(todo._id)}
            className="text-red-500"
          >
            X
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;
