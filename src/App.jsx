import { useState, useEffect, useMemo } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import ThemeToggle from './components/ThemeToggle'
import { relativeStatus } from './utils/dateHelpers'

const STORAGE_KEY = 'ledger.tasks'
const THEME_KEY = 'ledger.theme'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [theme, setTheme] = useState(loadTheme)
  const [filter, setFilter] = useState('all')
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  function addOrUpdateTask({ title, dueDate }) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id ? { ...t, title, dueDate } : t
        )
      )
      setEditingTask(null)
    } else {
      setTasks((prev) => [
        { id: crypto.randomUUID(), title, dueDate, completed: false, createdAt: Date.now() },
        ...prev
      ])
    }
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    if (editingTask?.id === id) setEditingTask(null)
  }

  const visibleTasks = useMemo(() => {
    let list = tasks
    if (filter === 'active') list = tasks.filter((t) => !t.completed)
    if (filter === 'completed') list = tasks.filter((t) => t.completed)
    if (filter === 'overdue') {
      list = tasks.filter((t) => !t.completed && relativeStatus(t.dueDate) === 'overdue')
    }
    return [...list].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1
      if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return a.dueDate.localeCompare(b.dueDate)
    })
  }, [tasks, filter])

  const counts = useMemo(() => {
    const active = tasks.filter((t) => !t.completed).length
    const overdue = tasks.filter(
      (t) => !t.completed && relativeStatus(t.dueDate) === 'overdue'
    ).length
    return { total: tasks.length, active, overdue }
  }, [tasks])

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Task Ledger</p>
          <h1 className="app__title">Keep today honest.</h1>
        </div>
        <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      </header>

      <TaskForm
        onSubmit={addOrUpdateTask}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
      />

      <nav className="filters" role="tablist" aria-label="Task filters">
        {[
          { key: 'all', label: 'All', count: counts.total },
          { key: 'active', label: 'Active', count: counts.active },
          { key: 'overdue', label: 'Overdue', count: counts.overdue },
          { key: 'completed', label: 'Completed', count: counts.total - counts.active }
        ].map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`filters__tab ${filter === f.key ? 'filters__tab--active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className="filters__count">{f.count}</span>
          </button>
        ))}
      </nav>

      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onEdit={setEditingTask}
        onDelete={deleteTask}
        filter={filter}
      />

      <footer className="app__footer">
        <p>Built with React · {counts.active} task{counts.active === 1 ? '' : 's'} left</p>
      </footer>
    </div>
  )
}
