import { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const { data } = await axios.get(API);
      setTodos(data);
      setError("");
    } catch {
      setError("Server se connect nahi ho pa raha. Backend chal raha hai?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const { data } = await axios.post(API, { title });
      setTodos([data, ...todos]);
      setTitle("");
    } catch {
      setError("Todo add nahi hua. Dobara try karo.");
    }
  };

  const toggleTodo = async (todo) => {
    const { data } = await axios.put(`${API}/${todo._id}`, {
      completed: !todo.completed,
    });
    setTodos(todos.map((t) => (t._id === data._id ? data : t)));
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;
    const { data } = await axios.put(`${API}/${id}`, { title: editText });
    setTodos(todos.map((t) => (t._id === id ? data : t)));
    setEditingId(null);
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const visible = todos.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.completed : !t.completed
  );
  const pending = todos.filter((t) => !t.completed).length;

  return (
    <main className="page">
      <header className="head">
        <h1>Kaam baaki hai</h1>
        <p className="sub">
          {todos.length === 0
            ? "Abhi koi kaam nahi"
            : `${pending} baaki, ${todos.length - pending} ho gaye`}
        </p>
      </header>

      <form className="add" onSubmit={addTodo}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Naya kaam likho"
          aria-label="Naya kaam"
        />
        <button type="submit">Add karo</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      <div className="filters" role="tablist">
        {[
          ["all", "Sab"],
          ["pending", "Baaki"],
          ["done", "Ho gaye"],
        ].map(([key, label]) => (
          <button
            key={key}
            className={filter === key ? "on" : ""}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="empty">Load ho raha hai…</p>
      ) : visible.length === 0 ? (
        <p className="empty">Yahan dikhane ke liye kuch nahi hai. Upar se kaam add karo.</p>
      ) : (
        <ul className="list">
          {visible.map((t) => (
            <li key={t._id} className={t.completed ? "done" : ""}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTodo(t)}
                aria-label={`${t.title} complete karo`}
              />
              {editingId === t._id ? (
                <input
                  className="edit"
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(t._id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                />
              ) : (
                <span className="text">{t.title}</span>
              )}
              <div className="actions">
                {editingId === t._id ? (
                  <button onClick={() => saveEdit(t._id)}>Save</button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(t._id);
                      setEditText(t.title);
                    }}
                  >
                    Edit
                  </button>
                )}
                <button className="del" onClick={() => deleteTodo(t._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
