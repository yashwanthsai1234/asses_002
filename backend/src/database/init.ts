import { dbRun } from './db';

export async function initDatabase() {
  // Create Users table
  await dbRun(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Survey table
  await dbRun(`
    CREATE TABLE IF NOT EXISTS survey (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      questions TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Responses table
  await dbRun(`
    CREATE TABLE IF NOT EXISTS responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      survey_id INTEGER NOT NULL,
      answers TEXT NOT NULL,
      submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
    )
  `);

  // Create indexes for better query performance
  await dbRun(`CREATE INDEX IF NOT EXISTS idx_responses_user_id ON responses(user_id)`);
  await dbRun(`CREATE INDEX IF NOT EXISTS idx_responses_survey_id ON responses(survey_id)`);
  await dbRun(`CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)`);

  console.log('Database initialized successfully');
}
