const express = require('express');
const cors = require('cors');
const db = require('./db'); // Підключаємо нашу БД

const app = express();
const PORT = process.env.PORT || 5000;

// Мідлвари
app.use(cors()); 
app.use(express.json());

app.get('/api/workouts', (req, res) => {
  try {
    const workouts = db.prepare('SELECT * FROM workouts').all();
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/workouts', (req, res) => {
  const { title, description, category, duration_minutes } = req.body;
  try {
    const insert = db.prepare(
      'INSERT INTO workouts (title, description, category, duration_minutes) VALUES (?, ?, ?, ?)'
    );
    const info = insert.run(title, description, category, duration_minutes);
    res.json({ id: info.lastInsertRowid, title, description, category, duration_minutes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/workouts/:id', (req, res) => {
  const { id } = req.params;
  try {
    db.prepare('DELETE FROM progress_logs WHERE workout_id = ?').run(id);
    
    const del = db.prepare('DELETE FROM workouts WHERE id = ?');
    del.run(id);
    
    res.json({ message: 'Тренування успішно видалено' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/workouts/:id', (req, res) => {
  try {
    const workout = db.prepare('SELECT * FROM workouts WHERE id = ?').get(req.params.id);
    if (!workout) return res.status(404).json({ error: 'Тренування не знайдено' });
    res.json(workout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/progress', (req, res) => {
  try {
    const query = `
      SELECT p.id as log_id, p.completed_at, w.title, w.category, w.duration_minutes
      FROM progress_logs p
      JOIN workouts w ON p.workout_id = w.id
      ORDER BY p.completed_at DESC
    `;
    const logs = db.prepare(query).all();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/progress', (req, res) => {
  const { workout_id } = req.body;
  try {
    const insert = db.prepare('INSERT INTO progress_logs (workout_id) VALUES (?)');
    const info = insert.run(workout_id);
    res.json({ id: info.lastInsertRowid, workout_id, message: 'Тренування успішно завершено!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/progress/:id', (req, res) => {
  const { id } = req.params;
  try {
    const del = db.prepare('DELETE FROM progress_logs WHERE id = ?');
    del.run(id);
    res.json({ message: 'Запис успішно видалено' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});