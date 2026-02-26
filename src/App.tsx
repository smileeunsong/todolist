import { useState } from 'react';
import type { Todo } from './types/todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>('');

  return (
    <div>
      <h1>Todo App</h1>
      <input
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      ></input>
      <button
        onClick={() => {
          if (!inputText.trim()) return;

          setTodos([
            ...todos,
            { id: crypto.randomUUID(), text: inputText, completed: false },
          ]);
          setInputText('');
        }}
      >
        Add
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => {
                setTodos(
                  todos.map((t) =>
                    t.id === todo.id ? { ...t, completed: !t.completed } : t,
                  ),
                );
              }}
            ></input>
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'gray' : 'inherit',
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => {
                setTodos(todos.filter((t) => t.id !== todo.id));
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
