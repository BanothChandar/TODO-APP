import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onEdit, onDelete, filter }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__mark" aria-hidden="true">·</div>
        <p className="empty-state__title">
          {filter === 'all' ? 'Nothing on the ledger yet' : `No ${filter} tasks`}
        </p>
        <p className="empty-state__hint">
          {filter === 'all'
            ? 'Add your first task above to start tracking it.'
            : 'Switch views or add a new task to fill this in.'}
        </p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
