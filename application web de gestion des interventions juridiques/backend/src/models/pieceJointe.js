const pool = require('./db');

const PieceJointe = {};

PieceJointe.create = async ({ interventionId, url, type }) => {
  const [result] = await pool.query(
    'INSERT INTO PieceJointe (interventionId, url, type) VALUES (?, ?, ?)',
    [interventionId, url, type]
  );
  return result.insertId;
};

PieceJointe.getByIntervention = async (interventionId) => {
  const [rows] = await pool.query(
    'SELECT * FROM PieceJointe WHERE interventionId = ?',
    [interventionId]
  );
  return rows;
};

PieceJointe.delete = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM PieceJointe WHERE id = ?',
    [id]
  );
  return result.affectedRows;
};

module.exports = PieceJointe;
