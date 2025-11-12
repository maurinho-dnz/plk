const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const SECRET = process.env.JWT_SECRET || 'dev-secret-change';

const DEMO_USER = { username: 'admin', password: 'lab123' };
const DEMO = [
  { id: 1, date: '11/11/2025', time: '11:50', avg: 80.545 },
  { id: 2, date: '11/11/2025', time: '11:51', avg: 81.332 },
  { id: 3, date: '11/11/2025', time: '11:52', avg: 83.326 }
];

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    const token = jwt.sign({ username }, SECRET, { expiresIn: '8h' });
    return res.json({ token });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send('No token');
  const token = auth.split(' ')[1];
  try {
    jwt.verify(token, SECRET);
    next();
  } catch (err) {
    res.status(401).send('Invalid token');
  }
}

app.get('/api/results', authMiddleware, (req, res) => {
  res.json(DEMO);
});

app.listen(PORT, () => console.log(`Demo API running on http://localhost:${PORT}`));
