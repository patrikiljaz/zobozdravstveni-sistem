const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM zobozdravnik WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ napaka: 'Napačno uporabniško ime ali geslo' });
    }

    const uporabnik = rows[0];
    const geslOk = await bcrypt.compare(password, uporabnik.password_hash);

    if (!geslOk) {
      return res.status(401).json({ napaka: 'Napačno uporabniško ime ali geslo' });
    }

    const token = jwt.sign(
      { id: uporabnik.id, ime: uporabnik.ime, priimek: uporabnik.priimek },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, ime: uporabnik.ime, priimek: uporabnik.priimek });

  } catch (err) {
    res.status(500).json({ napaka: err.message });
  }
});

module.exports = router;