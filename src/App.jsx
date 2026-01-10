import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Todo from "./components/Todo";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-800 text-white p-4 flex gap-6">
        <Link to="/">Add Task</Link>
        <Link to="/tasks">View Tasks</Link>
      </div>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/tasks" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
