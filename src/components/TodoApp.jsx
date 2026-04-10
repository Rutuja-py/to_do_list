import React, { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

const TodoApp = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (text, date) => {
    setTodos([...todos, { text, date }]);
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="todo-container">
      
      {/* CSS INSIDE COMPONENT */}
      <style>{`
        .todo-container {
          text-align: center;
          margin-top: 40px;
        }

        .todo-title {
          font-size: 28px;
          margin-bottom: 20px;
          font-weight: bold;
        }

        .input-row {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .input-row input {
          padding: 8px;
          width: 180px;
        }

        .add-btn {
          padding: 8px 15px;
          background-color: green;
          color: white;
          border: none;
          cursor: pointer;
        }

        .todo-row {
          display: grid;
          grid-template-columns: 1fr 1fr auto;
          align-items: center;
          margin: 10px auto;
          width: 60%;
        }

        .del-btn {
          background-color: red;
          color: white;
          border: none;
          padding: 6px 10px;
          cursor: pointer;
        }
      `}</style>

      <h1 className="todo-title">Todo App</h1>

      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
};

export default TodoApp;