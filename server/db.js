const Database = require('better-sqlite3');
const path = require('path');

// Ініціалізація БД (файл створиться автоматично в папці server)
const dbPath = path.resolve(__dirname, 'fitness.db');
const db = new Database(dbPath, { verbose: console.log });

// Створення таблиць
db.exec(`
  CREATE TABLE IF NOT EXISTS workouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    duration_minutes INTEGER
  );

  CREATE TABLE IF NOT EXISTS progress_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workout_id INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workout_id) REFERENCES workouts(id)
  );
`);

// Seed скрипт: перевіряємо, чи є вже дані
const stmt = db.prepare('SELECT COUNT(*) AS count FROM workouts');
const { count } = stmt.get();

if (count === 0) {
  const insert = db.prepare('INSERT INTO workouts (title, description, category, duration_minutes) VALUES (?, ?, ?, ?)');
  
  insert.run('Ранкова пробіжка', 'Легке кардіо для початку дня', 'Кардіо', 30);
  insert.run('Силове тренування (Верх)', 'Віджимання, підтягування, робота з гантелями', 'Силове', 45);
  insert.run('Йога для початківців', 'Базові асани для розтяжки та відновлення', 'Відновлення', 20);
  
  console.log('Базу даних успішно заповнено тестовими тренуваннями.');
}

module.exports = db;