// Small date utilities used across the app. Kept dependency-free on purpose.

export function todayISO() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString().slice(0, 10)
}

export function parseISO(iso) {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function dayLabel(iso) {
  const d = parseISO(iso)
  if (!d) return { day: '--', month: '---' }
  return {
    day: String(d.getDate()).padStart(2, '0'),
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase()
  }
}

export function relativeStatus(iso) {
  if (!iso) return 'none'
  const today = parseISO(todayISO())
  const due = parseISO(iso)
  const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24))
  if (diffDays < 0) return 'overdue'
  if (diffDays === 0) return 'today'
  if (diffDays <= 2) return 'soon'
  return 'later'
}

export function relativeText(iso) {
  if (!iso) return 'No due date'
  const today = parseISO(todayISO())
  const due = parseISO(iso)
  const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Due today'
  if (diffDays === 1) return 'Due tomorrow'
  if (diffDays === -1) return '1 day overdue'
  if (diffDays < -1) return `${Math.abs(diffDays)} days overdue`
  if (diffDays > 1) return `Due in ${diffDays} days`
  return ''
}
