# Ledger — Todo App

A task management app built with React, focused on due-date tracking and a distraction-free daily workflow.

## Features

- **Add / edit / delete tasks** with inline editing (no modals)
- **Due-date tracking** — each task shows a calendar-tab date marker and a plain-language status (`Due today`, `Due in 3 days`, `2 days overdue`)
- **Smart filters** — All, Active, Overdue, Completed, with live counts
- **Dark mode** — toggle persists across sessions
- **Responsive UI** — down to small mobile screens
- **Local persistence** — tasks and theme are saved to `localStorage`, so nothing is lost on refresh

## Tech Stack

- React 18 + Vite
- Plain CSS with custom properties (no CSS framework) for full control over theming
- No backend — state is persisted client-side via `localStorage`

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── TaskForm.jsx      # Add / edit form
│   ├── TaskItem.jsx      # Single task row (date rail, checkbox, actions)
│   ├── TaskList.jsx      # List + empty state
│   └── ThemeToggle.jsx   # Light / dark switch
├── utils/
│   └── dateHelpers.js    # Due-date parsing & status logic
├── App.jsx               # State, filters, persistence
└── index.css             # Design tokens + all styling
```

## Notes

This project was built as a portfolio piece to demonstrate component composition, derived state (filtering/sorting), controlled forms, and CSS custom-property-based theming in React — without relying on any UI library.
