import { dayLabel, relativeStatus, relativeText } from '../utils/dateHelpers'

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const { day, month } = dayLabel(task.dueDate)
  const status = task.completed ? 'done' : relativeStatus(task.dueDate)

  return (
    <li className={`task-item task-item--${status} ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__rail" aria-hidden="true">
        <span className="task-item__month">{month}</span>
        <span className="task-item__day">{day}</span>
      </div>

      <button
        className="task-item__check"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark as not done' : 'Mark as done'}
        aria-pressed={task.completed}
      >
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path
            d="M4 12.5L9.5 18L20 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="task-item__body">
        <p className="task-item__title">{task.title}</p>
        <span className={`task-item__status task-item__status--${status}`}>
          {task.completed ? 'Completed' : relativeText(task.dueDate)}
        </span>
      </div>

      <div className="task-item__actions">
        <button
          className="task-item__icon-btn"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
        >
          <svg viewBox="0 0 24 24" width="15" height="15">
            <path
              d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 15.5V20Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="task-item__icon-btn task-item__icon-btn--danger"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <svg viewBox="0 0 24 24" width="15" height="15">
            <path
              d="M5 7h14M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m1 0-.6 12.2a1.6 1.6 0 0 1-1.6 1.5H9.2a1.6 1.6 0 0 1-1.6-1.5L7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </li>
  )
}
