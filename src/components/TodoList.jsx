import React from "react";

const TodoList = ({ todos, deleteTodo }) => {
  return (
    <div>
      {todos.map((todo, index) => (
        <div key={index} className="todo-row">
          <span>{todo.text}</span>
          <span>{todo.date}</span>

          <button
            className="del-btn"
            onClick={() => deleteTodo(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;