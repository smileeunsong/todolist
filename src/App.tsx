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
      <p>{inputText}</p>
      <button
        onClick={() => {
          setTodos([...todos, { id: '1', text: 'test', completed: false }]);
        }}
      >
        Test
      </button>
    </div>
  );
}

export default App;
