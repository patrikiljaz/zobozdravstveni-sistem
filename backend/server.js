const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');
const terminiRoutes = require('./routes/termini');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'Strežnik deluje' });
});

app.get('/api/db-test', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS rezultat');
    res.json({ povezava: 'uspešna', rezultat: rows[0].rezultat });
  } catch (err) {
    res.status(500).json({ napaka: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend teče na portu ${PORT}`);
});

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

app.use('/api/termini', terminiRoutes);