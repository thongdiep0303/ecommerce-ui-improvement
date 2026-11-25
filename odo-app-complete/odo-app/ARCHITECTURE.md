# ODO — Architecture Notes

## Layers

1. **Presentation layer** (`public/`): responsive views, form validation, event handling and chart rendering.
2. **Application/API layer** (`server.js`): Express routes, input validation, status codes and task business logic.
3. **Data layer** (`sqlite3`): parameterized SQL statements and persistent local SQLite storage.

## Data flow

A user action triggers a frontend event. The frontend sends a JSON request to an Express endpoint. The endpoint validates the input, executes a parameterized SQL query, and returns JSON. The frontend refreshes the relevant view and statistics.

## Design decisions

- SQLite is appropriate for a lightweight student project: it is persistent, portable and does not require configuring a separate database server.
- The database is initialized automatically at startup; seed data is added only to an empty table.
- Query parameters compose search and filters without changing the stored data.
- Statistics are calculated from SQL aggregate queries, not hard-coded mock values.
- The REST API separates data operations from the frontend interface, making future frontend or database changes easier.
