import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/todos").then((res) => setTodos(res.data));
  }, []);

  const addTodo = () => {
    if (!title.trim()) return;
    axios
      .post("http://127.0.0.1:8000/todos", { title })
      .then((res) => setTodos([...todos, res.data]));
    setTitle("");
  };

  return (
    <div className="container">
      <h1>AIVOA Todo App</h1>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a new task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
