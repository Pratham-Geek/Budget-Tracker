import express from 'express';
import cors from 'cors';
import { JSONFilePreset } from 'lowdb/node';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Initialize Database
const defaultData = { 
  transactions: [], 
  goals: [], 
  settings: { name: 'User', email: 'user@example.com', currency: 'INR', theme: 'dark' } 
};
const db = await JSONFilePreset('server/db.json', defaultData);

// Routes
app.get('/api/data', (req, res) => {
  res.json(db.data);
});

app.post('/api/transactions', async (req, res) => {
  const transaction = { id: Date.now(), ...req.body };
  db.data.transactions.unshift(transaction);
  await db.write();
  res.status(201).json(transaction);
});

app.delete('/api/transactions/:id', async (req, res) => {
  const { id } = req.params;
  db.data.transactions = db.data.transactions.filter(t => t.id !== parseInt(id));
  await db.write();
  res.status(204).send();
});

app.post('/api/goals', async (req, res) => {
  const goal = { id: Date.now(), current: 0, ...req.body };
  db.data.goals.push(goal);
  await db.write();
  res.status(201).json(goal);
});

app.post('/api/settings', async (req, res) => {
  db.data.settings = { ...db.data.settings, ...req.body };
  await db.write();
  res.json(db.data.settings);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
