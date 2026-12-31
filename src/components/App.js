
import React, { useState } from "react";
import TodoList from "./TodoList";
import "./../styles/App.css";

const initialTodos = [
  { id: 1, text: "Learn React", completed: false },
  { id: 2, text: "Build a React app", completed: false },
  { id: 3, text: "Deploy the React app", completed: false },
];

const App = () => {
  const [todos, setTodos] = useState(initialTodos);

  const handleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: true } : todo
      )
    );
  };

  return (
    <div>
      {/* Do not remove the main div */}
      <main>
        <h1>Parent Component</h1>
        <TodoList todos={todos} handleComplete={handleComplete} />
      </main>
    </div>
  );
};

export default App;
