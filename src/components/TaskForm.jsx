import { useState, useEffect, useRef } from 'react'
import { todayISO } from '../utils/dateHelpers'

export default function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDueDate(editingTask.dueDate || '')
      inputRef.current?.focus()
    }
  }, [editingTask])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onSubmit({ title: trimmed, dueDate: dueDate || null })
    setTitle('')
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          ref={inputRef}
          className="task-form__input"
          type="text"
          placeholder={editingTask ? 'Edit task…' : 'Add a task…'}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="Task title"
        />
        <input
          className="task-form__date"
          type="date"
          value={dueDate}
          min={todayISO()}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
        />
        <button type="submit" className="task-form__submit">
          {editingTask ? 'Save' : 'Add'}
        </button>
        {editingTask && (
          <button
            type="button"
            className="task-form__cancel"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
