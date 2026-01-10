import { useState } from "react";
import { createTodo } from "../services/todoApi";

function Login() {
  const [task, setTask] = useState("");

  const handleAddTask = async () => {
    if (!task) return alert("Enter task");
    await createTodo({ title: task });
    setTask("");
    alert("Task added successfully");
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-white p-6 shadow w-96">
        <h2 className="text-xl font-bold mb-4">Add Task</h2>

        <input
          type="text"
          placeholder="Enter task"
          className="border p-2 w-full mb-4"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white w-full py-2"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}

export default Login;
