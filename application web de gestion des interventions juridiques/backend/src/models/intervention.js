const pool = require('./db');

const Intervention = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Intervention');
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Intervention WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (data) => {
    const { communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction } = data;
    const [result] = await pool.query(
      `INSERT INTO Intervention 
      (communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction]
    );
    return { id: result.insertId, ...data };
  },

  update: async (id, data) => {
    const { communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction } = data;
    await pool.query(
      `UPDATE Intervention SET communeId=?, themeId=?, utilisateurId=?, nomUsager=?, prenomUsager=?, question=?, reponse=?, statut=?, dateCreation=?, dateReponse=?, satisfaction=? WHERE id=?`,
      [communeId, themeId, utilisateurId, nomUsager, prenomUsager, question, reponse, statut, dateCreation, dateReponse, satisfaction, id]
    );
    return { id, ...data };
  },

  delete: async (id) => {
    await pool.query('DELETE FROM Intervention WHERE id = ?', [id]);
    return true;
  }
};

module.exports = Intervention;
