import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = input;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: input, completed: false }]);
    }

    setInput("");
  };

  const deleteTodo = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  const editTodo = (index) => {
    setInput(todos[index].text);
    setEditIndex(index);
  };

  const toggleDone = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  return (
    
    <div className="container">
      
      <h1>Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTodo}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">

            <span className={todo.completed ? "completed" : ""}>
              {todo.text}
            </span>

            <div className="buttons">

              <button
                className="done"
                onClick={() => toggleDone(index)}
              >
                {todo.completed ? "Undo" : "Done"}
              </button>

              <button
                className="edit"
                onClick={() => editTodo(index)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteTodo(index)}
              >
                Delete
              </button>

            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;