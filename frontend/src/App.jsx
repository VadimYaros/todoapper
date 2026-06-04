import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const loadTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    await api.post("/todos", {
      title
    });

    setTitle("");
    loadTodos();
  };

  const toggleTodo = async (todo) => {
    await api.put(`/todos/${todo.id}`, {
      completed: !todo.completed
    });

    loadTodos();
  };

  const deleteTodo = async (id) => {
    await api.delete(`/todos/${id}`);
    loadTodos();
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        fontFamily: "Arial"
      }}
    >
      <h1>Todo App</h1>

      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая задача"
        />

        <button onClick={addTodo}>
          Добавить
        </button>
      </div>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            gap: 10,
            marginTop: 10
          }}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo)}
          />

          <span
            style={{
              textDecoration: todo.completed
                ? "line-through"
                : "none"
            }}
          >
            {todo.title}
          </span>

          <button
            onClick={() => deleteTodo(todo.id)}
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
