import React, { useState } from "react";
import styles from "./App.module.css";

const App = () => {
  const [todoValue, setTodoValue] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (todoValue.length < 3) {
      alert("Invalid Value");
      return;
    }
    setTodos([...todos, todoValue]);
    setTodoValue("");
  };

  const deleteTodo = (indexNumber) => {
    todos.splice(indexNumber, 1);
    setTodos([...todos]);
  };

  const editTodo = (indexNumber) => {
    const editValue = prompt("Enter Edit Value", todos[indexNumber]);
    if (editValue) {
      todos.splice(indexNumber, 1, editValue);
      setTodos([...todos]);
    }
  };

  const deleteAll = () => {
      setTodos([]);
  };

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Todo App</h1>

      <div className={styles.inputSection}>
        <input
          type="text"
          placeholder="Add a todo..."
          className={styles.input}
          onChange={(e) => setTodoValue(e.target.value)}
          value={todoValue}
        />
        <button className={`${styles.button} ${styles.addBtn}`} onClick={addTodo}>
          Add
        </button>
        <button
          className={`${styles.button} ${styles.deleteAllBtn}`}
          onClick={deleteAll}
        >
          Delete All
        </button>
      </div>

      <ul className={styles.todoList}>
        {todos.map((value, index) => (
          <li key={index} className={styles.todoItem}>
            <span className={styles.todoText}>{value}</span>
            <div className={styles.actionButtons}>
              <button
                className={`${styles.button} ${styles.editBtn}`}
                onClick={() => editTodo(index)}
              >
                Edit
              </button>
              <button
                className={`${styles.button} ${styles.deleteBtn}`}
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
};

export default App;
