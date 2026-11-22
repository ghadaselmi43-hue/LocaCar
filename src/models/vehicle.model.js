import db from '../config/db.js';

const Vehicle = {
    async getAll() {
        const [rows] = await db.query('SELECT * FROM vehicles');
        return rows;
    },

    async getById(id) {
        const [rows] = await db.query(
            'SELECT * FROM vehicles WHERE id = ?',
            [id]
        );
        return rows[0];
    },

    async create(vehicle) {
        const { marque, modele, prix, disponible } = vehicle;

        const [result] = await db.query(
            `INSERT INTO vehicles (marque, modele, prix, disponible)
             VALUES (?, ?, ?, ?)`,
            [marque, modele, prix, disponible]
        );

        return result.insertId;
    },

    async delete(id) {
        const [result] = await db.query(
            'DELETE FROM vehicles WHERE id = ?',
            [id]
        );
        return result.affectedRows;
    }
};

export default Vehicle;