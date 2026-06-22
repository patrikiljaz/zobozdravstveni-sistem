const express = require('express');
const pool = require('../db');
const preveriZeton = require('../middleware/auth');

const router = express.Router();

// Vrni vse termine za določen dan
router.get('/', preveriZeton, async (req, res) => {
  const { datum } = req.query;

  try {
    const [rows] = await pool.query(
      `SELECT t.id, t.datum, t.cas_zacetka, t.cas_konca, t.status, t.razlog,
              p.ime AS pacient_ime, p.priimek AS pacient_priimek,
              z.ime AS zdravnik_ime, z.priimek AS zdravnik_priimek
       FROM termin t
       JOIN pacient p ON t.pacient_id = p.id
       JOIN zobozdravnik z ON t.zobozdravnik_id = z.id
       WHERE t.datum = ?
       ORDER BY t.cas_zacetka`,
      [datum]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ napaka: err.message });
  }
});

//ustvarjanje novih terminov
router.post('/', preveriZeton, async (req, res) => {
  const { datum, cas_zacetka, cas_konca, razlog, pacient_id, zobozdravnik_id } = req.body;

  try {
    // Preverjanje prekrivanja terminov
    const [prekrivanje] = await pool.query(
      `SELECT COUNT(*) AS stevilo FROM termin
       WHERE zobozdravnik_id = ? AND datum = ? AND status != 'odpovedan'
       AND cas_zacetka < ? AND cas_konca > ?`,
      [zobozdravnik_id, datum, cas_konca, cas_zacetka]
    );

    if (prekrivanje[0].stevilo > 0) {
      return res.status(409).json({ napaka: 'termin se prekriva z obstoječim terminom' });
    }

    const [rezultat] = await pool.query(
      `INSERT INTO termin (datum, cas_zacetka, cas_konca, razlog, pacient_id, zobozdravnik_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [datum, cas_zacetka, cas_konca, razlog, pacient_id, zobozdravnik_id]
    );

    res.status(201).json({ id: rezultat.insertId, sporocilo: 'termin uspešno ustvarjen' });
  } catch (err) {
    res.status(500).json({ napaka: err.message });
  }
});

// Spremeninjanje statusa termina
router.patch('/:id/status', preveriZeton, async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await pool.query('UPDATE termin SET status = ? WHERE id = ?', [status, id]);
    res.json({ sporocilo: 'Status termina posodobljen' });
  } catch (err) {
    res.status(500).json({ napaka: err.message });
  }
});

module.exports = router;