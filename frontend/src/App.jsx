import { useState, useEffect } from 'react'

export default function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  const fetchTodos = async () => {
    const res = await fetch('/api/todos')
    const data = await res.json()
    setTodos(data)
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async () => {
    if (!title.trim()) return
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    setTitle('')
    fetchTodos()
  }

  const toggleTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: 'PATCH' })
    fetchTodos()
  }

  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    fetchTodos()
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      <h1>Todo App</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Add a todo..."
          style={{ flex: 1, padding: '8px 12px', fontSize: '16px', borderRadius: '6px', border: '1px solid #ddd' }}
        />
        <button
          onClick={addTodo}
          style={{ padding: '8px 16px', fontSize: '16px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      {todos.map(todo => (
        <div
          key={todo.id}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', marginBottom: '8px', borderRadius: '8px', border: '1px solid #eee', background: '#fafafa' }}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#aaa' : '#000' }}>
            {todo.title}
          </span>
          <button
            onClick={() => deleteTodo(todo.id)}
            style={{ padding: '4px 10px', borderRadius: '6px', background: '#fee2e2', color: '#dc2626', border: 'none', cursor: 'pointer' }}
          >
            Delete
          </button>
        </div>
      ))}

      {todos.length === 0 && (
        <p style={{ color: '#aaa', textAlign: 'center' }}>No todos yet. Add one above.</p>
      )}
    </div>
  )
}