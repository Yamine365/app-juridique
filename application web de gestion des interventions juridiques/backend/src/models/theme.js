const pool = require('./db');

const Theme = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Theme');
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Theme WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (nom) => {
    const [result] = await pool.query('INSERT INTO Theme (nom) VALUES (?)', [nom]);
    return { id: result.insertId, nom };
  },

  update: async (id, nom) => {
    await pool.query('UPDATE Theme SET nom = ? WHERE id = ?', [nom, id]);
    return { id, nom };
  },

  delete: async (id) => {
    await pool.query('DELETE FROM Theme WHERE id = ?', [id]);
    return true;
  }
};

module.exports = Theme;
