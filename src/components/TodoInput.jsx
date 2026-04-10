import React, { useState } from "react";

const TodoInput = ({ addTodo }) => {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = () => {
    if (!text || !date) return;
    addTodo(text, date);
    setText("");
    setDate("");
  };

  return (
    <div className="input-row">
      <input
        type="text"
        placeholder="Add ToDo here"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="add-btn" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
};

export default TodoInput;