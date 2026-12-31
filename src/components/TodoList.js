import React from "react";

const TodoList = ({ todos = [], handleComplete }) => {
  return (
    <div className="todo-list-section">
      <h2>Child Component</h2>
      <ul>
        {todos.map((todo, index) => {
          const itemId = todo.id !== undefined ? todo.id : index;
          const label = todo.text !== undefined ? todo.text : todo.title;

          return (
            <li key={itemId}>
              {label}
              {!todo.completed && (
                <button
                  type="button"
                  className="complete-btn"
                  aria-label={`Complete ${label}`}
                  onClick={() => handleComplete && handleComplete(itemId)}
                >
                  Complete
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TodoList;
