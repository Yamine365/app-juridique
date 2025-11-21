const pool = require('./db');

const Commune = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Commune');
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Commune WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (nom, codePostal) => {
    const [result] = await pool.query('INSERT INTO Commune (nom, codePostal) VALUES (?, ?)', [nom, codePostal]);
    return { id: result.insertId, nom, codePostal };
  },

  update: async (id, nom, codePostal) => {
    await pool.query('UPDATE Commune SET nom = ?, codePostal = ? WHERE id = ?', [nom, codePostal, id]);
    return { id, nom, codePostal };
  },

  delete: async (id) => {
    await pool.query('DELETE FROM Commune WHERE id = ?', [id]);
    return true;
  }
};

module.exports = Commune;
