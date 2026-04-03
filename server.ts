import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('blogs.db');

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    date TEXT NOT NULL
  )
`);

// Insert some initial data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM blogs').get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare('INSERT INTO blogs (title, excerpt, content, author, date) VALUES (?, ?, ?, ?, ?)');
  insert.run(
    'Understanding the Importance of Life Insurance Early On',
    'Discover why getting life insurance in your 20s or 30s can save you money and provide long-term peace of mind.',
    'Getting life insurance early is one of the best financial decisions you can make. It locks in lower premiums and guarantees coverage before any health issues arise. Many young adults overlook this crucial step, but securing a policy in your 20s or 30s provides long-term peace of mind for you and your future family.',
    'Admin',
    'March 15, 2026'
  );
  insert.run(
    'Top 5 Things to Look for in a Health Insurance Policy',
    'Navigating health insurance can be tricky. Here are the top 5 features you should prioritize when choosing a plan.',
    'When selecting a health insurance policy, consider the following: 1. Coverage limits and deductibles. 2. Network of hospitals and doctors. 3. Co-payment clauses. 4. Waiting periods for pre-existing conditions. 5. Claim settlement ratio of the insurer. Making an informed choice ensures you get the best care without financial stress.',
    'Admin',
    'March 10, 2026'
  );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'Admin@123') {
      res.json({ success: true, token: 'fake-jwt-token-admin' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });

  app.get('/api/blogs', (req, res) => {
    try {
      const blogs = db.prepare('SELECT * FROM blogs ORDER BY id DESC').all();
      res.json(blogs);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch blogs' });
    }
  });

  app.post('/api/blogs', (req, res) => {
    const { token, title, excerpt, content } = req.body;
    if (token !== 'fake-jwt-token-admin') {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    
    if (!title || !excerpt || !content) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    try {
      const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      const insert = db.prepare('INSERT INTO blogs (title, excerpt, content, author, date) VALUES (?, ?, ?, ?, ?)');
      insert.run(title, excerpt, content, 'Admin', date);
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to save blog' });
    }
  });

  app.put('/api/blogs/:id', (req, res) => {
    const { token, title, excerpt, content } = req.body;
    if (token !== 'fake-jwt-token-admin') {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    try {
      const update = db.prepare('UPDATE blogs SET title = ?, excerpt = ?, content = ? WHERE id = ?');
      update.run(title, excerpt, content, req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update blog' });
    }
  });

  app.delete('/api/blogs/:id', (req, res) => {
    const { token } = req.body;
    if (token !== 'fake-jwt-token-admin') {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    try {
      const del = db.prepare('DELETE FROM blogs WHERE id = ?');
      del.run(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete blog' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
