const express = require('express');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new sqlite3.Database(path.join(DATA_DIR, 'odo.sqlite'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const run = (sql, params = []) => new Promise((resolve, reject) => db.run(sql, params, function(err) { err ? reject(err) : resolve({ id: this.lastID, changes: this.changes }); }));
const get = (sql, params = []) => new Promise((resolve, reject) => db.get(sql, params, (err, row) => err ? reject(err) : resolve(row)));
const all = (sql, params = []) => new Promise((resolve, reject) => db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows)));
const today = () => new Date().toISOString().slice(0, 10);

async function initialize() {
  await run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    task_date TEXT NOT NULL,
    start_time TEXT DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Personal',
    priority TEXT NOT NULL DEFAULT 'medium' CHECK(priority IN ('low','medium','high')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','in_progress','completed')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
  const count = await get('SELECT COUNT(*) AS count FROM tasks');
  if (count.count === 0) {
    const d = today();
    const samples = [
      ['Review marketing lecture notes','Summarize key concepts from this week.','09:00','Study','high','completed'],
      ['Prepare project outline','Draft the structure for the group project.','10:30','Study','high','in_progress'],
      ['Reply to internship emails','Follow up on pending messages.','13:00','Work','medium','pending'],
      ['Practice English speaking','15 minutes of speaking practice.','16:00','Personal','medium','pending'],
      ['Plan tomorrow','Write down the top three priorities.','20:00','Personal','low','pending'],
      ['Read 10 pages','Continue reading before bed.','21:00','Personal','low','completed']
    ];
    for (const s of samples) await run('INSERT INTO tasks(title,description,task_date,start_time,category,priority,status) VALUES(?,?,?,?,?,?,?)', [s[0],s[1],d,s[2],s[3],s[4],s[5]]);
  }
}

app.get('/api/tasks', async (req, res) => {
  try {
    const { date, search = '', status = '', priority = '', category = '' } = req.query;
    let sql = 'SELECT * FROM tasks WHERE 1=1'; const p = [];
    if (date) { sql += ' AND task_date = ?'; p.push(date); }
    if (search.trim()) { sql += ' AND (title LIKE ? OR description LIKE ?)'; p.push(`%${search.trim()}%`, `%${search.trim()}%`); }
    if (status) { sql += ' AND status = ?'; p.push(status); }
    if (priority) { sql += ' AND priority = ?'; p.push(priority); }
    if (category) { sql += ' AND category = ?'; p.push(category); }
    sql += " ORDER BY CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END, start_time ASC, id DESC";
    res.json(await all(sql, p));
  } catch (e) { res.status(500).json({ error: 'Could not load tasks.' }); }
});

app.post('/api/tasks', async (req, res) => {
  const t = req.body || {};
  if (!String(t.title || '').trim() || !t.task_date) {
    if (!String(t.title || '').trim()) return res.status(400).json({ error: 'Task title is required.' });
    if (!t.task_date) return res.status(400).json({ error: 'Task date is required.' });
  }
  try {
    const result = await run('INSERT INTO tasks(title,description,task_date,start_time,category,priority,status) VALUES(?,?,?,?,?,?,?)', [String(t.title).trim(), t.description || '', t.task_date, t.start_time || '', t.category || 'Personal', ['low','medium','high'].includes(t.priority) ? t.priority : 'medium', ['pending','in_progress','completed'].includes(t.status) ? t.status : 'pending']);
    res.status(201).json(await get('SELECT * FROM tasks WHERE id=?', [result.id]));
  } catch (e) { res.status(500).json({ error: 'Could not create task.' }); }
});

app.put('/api/tasks/:id', async (req, res) => {
  const t = req.body || {}; const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid task ID.' });
  if (t.title !== undefined && !String(t.title).trim()) return res.status(400).json({ error: 'Task title cannot be empty.' });
  try {
    const existing = await get('SELECT * FROM tasks WHERE id=?', [id]);
    if (!existing) return res.status(404).json({ error: 'Task not found.' });
    const merged = { ...existing, ...t };
    await run(`UPDATE tasks SET title=?,description=?,task_date=?,start_time=?,category=?,priority=?,status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`, [String(merged.title).trim(), merged.description || '', merged.task_date, merged.start_time || '', merged.category || 'Personal', ['low','medium','high'].includes(merged.priority) ? merged.priority : 'medium', ['pending','in_progress','completed'].includes(merged.status) ? merged.status : 'pending', id]);
    res.json(await get('SELECT * FROM tasks WHERE id=?', [id]));
  } catch (e) { res.status(500).json({ error: 'Could not update task.' }); }
});

app.patch('/api/tasks/:id/status', async (req, res) => {
  const status = req.body.status;
  if (!['pending','in_progress','completed'].includes(status)) return res.status(400).json({ error: 'Invalid status.' });
  try { const r = await run('UPDATE tasks SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?', [status, Number(req.params.id)]); if (!r.changes) return res.status(404).json({error:'Task not found.'}); res.json(await get('SELECT * FROM tasks WHERE id=?',[Number(req.params.id)])); }
  catch(e) { res.status(500).json({error:'Could not update task status.'}); }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try { const r = await run('DELETE FROM tasks WHERE id=?', [Number(req.params.id)]); if (!r.changes) return res.status(404).json({ error: 'Task not found.' }); res.json({ success: true }); }
  catch (e) { res.status(500).json({ error: 'Could not delete task.' }); }
});

app.get('/api/stats', async (req, res) => {
  try {
    const d = today();
    const totals = await get(`SELECT COUNT(*) total, SUM(status='completed') completed, SUM(status='pending') pending, SUM(status='in_progress') in_progress FROM tasks`);
    const todayStats = await get(`SELECT COUNT(*) total, SUM(status='completed') completed FROM tasks WHERE task_date=?`, [d]);
    const categories = await all('SELECT category, COUNT(*) count FROM tasks GROUP BY category ORDER BY count DESC');
    const week = await all(`SELECT task_date date, COUNT(*) total, SUM(status='completed') completed FROM tasks WHERE task_date >= date('now','-6 days') AND task_date <= date('now') GROUP BY task_date ORDER BY task_date`);
    res.json({ totals: { total: totals.total || 0, completed: totals.completed || 0, pending: totals.pending || 0, in_progress: totals.in_progress || 0 }, today: { total: todayStats.total || 0, completed: todayStats.completed || 0 }, categories, week });
  } catch(e) { res.status(500).json({error:'Could not load statistics.'}); }
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
initialize().then(() => app.listen(PORT, () => console.log(`ODO is running at http://localhost:${PORT}`))).catch(err => { console.error(err); process.exit(1); });
