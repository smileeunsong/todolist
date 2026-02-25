import { useState } from 'react';
import type { Todo } from './types/todo';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  return (
    <div>
      <h1>Todo App</h1>
      <p>{todos.length}</p>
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
