## Creative To‑Do Web App

A lightweight, single‑page to‑do planner with task notes and optional reminders, built with plain HTML, CSS, and JavaScript.

### Features
- Add tasks with optional note and date/time
- Mark tasks as complete, edit in place, or delete
- Clean, responsive glassmorphism UI with Poppins font
- No build tools or dependencies

### Quick Start
1. Download or clone this folder.
2. Open `task4.html` in any modern browser (Chrome, Edge, Firefox, Safari).

No installation or server required.

### Usage
- Type a task in "Enter main task...".
- Optionally add details in the note field and pick a date/time.
- Click "Add Task".
- Use:
  - ✅ to toggle complete
  - ✏️ to edit task and note (via prompts)
  - 🗑️ to delete

### Project Structure
```
wd task4/
├─ task4.html   # App markup and script/style includes
├─ style.css    # Styles (glassmorphism theme, responsive layout)
├─ script.js    # Core logic: add, edit, complete, delete tasks
└─ README.md    # This documentation
```

### Technology
- HTML5 for structure
- CSS3 for styling (gradient background, blur, responsive layout)
- Vanilla JavaScript (DOM manipulation, `toLocaleString` for time)

### Accessibility & Notes
- Buttons include emoji labels; consider adding `aria-label` text if extending.
- Edit uses `prompt` dialogs for simplicity; replace with inline inputs for richer UX if needed.

### Ideas to Extend
- Persist tasks via `localStorage`
- Inline editing instead of prompts
- Task categories and filters (All / Active / Completed)
- Notifications before due time
- Drag‑and‑drop sorting

### License
MIT — free to use, modify, and distribute.

### Screenshot 
https://drive.google.com/file/d/1O8FQFUCDoFcxYIW5EGUhGNQK5vMdPNxI/view?usp=drivesdk


