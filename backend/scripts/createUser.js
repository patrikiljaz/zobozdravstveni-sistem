const bcrypt = require('bcrypt');
const pool = require('../db');

async function ustvariUporabnika() {
  const geslo = 'geslo123';
  const hash = await bcrypt.hash(geslo, 10);

  await pool.query(
    'UPDATE zobozdravnik SET username = ?, password_hash = ? WHERE id = 1',
    ['ana.kovac', hash]
  );

  console.log('Uporabnik posodobljen. Geslo za prijavo:', geslo);
  process.exit();
}

ustvariUporabnika();