import React, { useState, useEffect } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // all | completed | pending

  // Load from localStorage when app starts
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) setTodos(savedTodos);
  }, []);

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add task
  const addTodo = () => {
    if (task.trim() === "") return;
    const newTodo = { id: Date.now(), text: task, completed: false };
    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Toggle complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Filtered todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true; // "all"
  });

  // Progress bar values
  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  return (
    <div style={styles.container}>
      <h1>React To-Do List ✅</h1>

      {/* Input section */}
      <div style={styles.inputContainer}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task..."
          style={styles.input}
        />
        <button onClick={addTodo} style={styles.addBtn}>
          Add
        </button>
      </div>

      {/* Filter buttons */}
      <div style={styles.filterContainer}>
        <button
          onClick={() => setFilter("all")}
          style={filter === "all" ? styles.activeFilterBtn : styles.filterBtn}
        >
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={filter === "completed" ? styles.activeFilterBtn : styles.filterBtn}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("pending")}
          style={filter === "pending" ? styles.activeFilterBtn : styles.filterBtn}
        >
          Pending
        </button>
      </div>

      {/* Progress bar */}
      <div style={styles.progressContainer}>
        <div style={{ ...styles.progressBar, width: `${progress}%` }}></div>
      </div>
      <p>
        {completedCount} of {totalCount} tasks completed
      </p>

      {/* To-Do List */}
      <ul style={styles.list}>
        {filteredTodos.map((todo) => (
          <li key={todo.id} style={styles.item}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                flexGrow: 1,
                marginLeft: "10px",
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "gray" : "black",
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} style={styles.deleteBtn}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  inputContainer: {
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginRight: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "10px 15px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
  filterContainer: {
    marginBottom: "20px",
  },
  filterBtn: {
    padding: "8px 12px",
    margin: "0 5px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
    backgroundColor: "#f0f0f0",
  },
  activeFilterBtn: {
    padding: "8px 12px",
    margin: "0 5px",
    borderRadius: "5px",
    border: "1px solid #4CAF50",
    cursor: "pointer",
    backgroundColor: "#4CAF50",
    color: "white",
  },
  progressContainer: {
    width: "300px",
    height: "10px",
    backgroundColor: "#ddd",
    margin: "10px auto",
    borderRadius: "5px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4CAF50",
    transition: "width 0.3s ease-in-out",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "300px",
    margin: "10px auto",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  deleteBtn: {
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },
};

export default TodoApp;

