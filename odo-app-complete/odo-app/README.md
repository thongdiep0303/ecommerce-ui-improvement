# ODO — Personal Task Management App

ODO is a full-stack personal task manager built with **Node.js, Express, SQLite, HTML, CSS and JavaScript**. It helps users organize daily tasks, prioritize work and understand their productivity.

## Features

- Today dashboard with today's task list and completion progress
- Create, edit, delete and complete tasks
- Search task title and description
- Filter by status, priority and category
- All tasks view
- Statistics dashboard: total/completed/in-progress tasks, completion rate, weekly activity and category distribution
- Persistent SQLite database (no external database server required)
- Sample tasks automatically inserted on the first run
- Responsive layout for desktop and mobile

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Start the app
npm start
```

Open **http://localhost:3000**. SQLite database is automatically created at `data/odo.sqlite` on startup. Sample tasks are inserted only when the tasks table is empty.

For development with automatic server restart:

```bash
npm install
npm run dev
```

## Project structure

```text
odo-app/
├── server.js              # Express server, REST API, database initialization
├── package.json           # Project metadata and dependencies
├── data/                  # SQLite database generated at runtime
├── public/
│   ├── index.html         # App layout and views
│   ├── styles.css         # Responsive visual design
│   └── app.js             # Frontend state, rendering and API calls
├── .gitignore
└── README.md
```

## System architecture

```text
User (Browser)
    │ HTML / CSS / JavaScript
    ▼
Frontend (public/app.js)
    │ HTTP REST / JSON
    ▼
Node.js + Express (server.js)
    │ SQL queries
    ▼
SQLite Database (data/odo.sqlite)
```

### Database design

**Table: `tasks`**

| Field | Type | Description |
|---|---|---|
| id | INTEGER, PK | Unique task ID, auto-increment |
| title | TEXT, NOT NULL | Task name |
| description | TEXT | Task details |
| task_date | TEXT, NOT NULL | Task date (`YYYY-MM-DD`) |
| start_time | TEXT | Planned time (`HH:mm`) |
| category | TEXT | Personal, Study, Work, Health, etc. |
| priority | TEXT | low, medium or high |
| status | TEXT | pending, in_progress or completed |
| created_at | TEXT | Creation timestamp |
| updated_at | TEXT | Last update timestamp |

The table uses `CHECK` constraints for the priority and status fields to keep data valid.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; optional query parameters: `date`, `search`, `status`, `priority`, `category` |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id/status` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/stats` | Retrieve task statistics and weekly/category data |

### Example: create task

```json
{
  "title": "Review lecture notes",
  "description": "Review chapter 3",
  "task_date": "2026-11-25",
  "start_time": "14:00",
  "category": "Study",
  "priority": "high",
  "status": "pending"
}
```

## GitHub submission

1. Create a new repository on GitHub, for example `odo-personal-task-manager`.
2. Extract this project folder.
3. In the project directory, run:

```bash
git init
git add .
git commit -m "Initial commit: ODO task manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/odo-personal-task-manager.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Do **not** commit `node_modules` or the local database file; `.gitignore` already excludes them.

## Notes

- Chart.js is loaded from a CDN for the statistics charts, so an internet connection is needed to display charts.
- The app is a single-user personal task manager. Authentication and multi-user accounts are outside the current project scope.
