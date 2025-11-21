const pool = require('./src/models/db');


async function test() {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    console.log('Connexion OK :', rows[0].result);
  } catch (err) {
    console.error('Erreur DB:', err);
  }
}

test();
