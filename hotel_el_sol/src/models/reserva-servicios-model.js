/**
 * SUSTENTACIÓN ACADÉMICA: MODELO DE DATOS (DATA ACCESS LAYER)
 * - Abstracción de Consultas: Encapsula el SQL para mantener el controlador limpio.
 * - Integridad: Asegura que las operaciones se realicen sobre la tabla 'reserva_servicios'.
 */
const db = require('../config/db');

const ReservaServicios = {
    // Inserta el registro del consumo
    create: async (id_reserva, id_servicio, cantidad, subtotal) => {
        const query = `
            INSERT INTO reserva_servicios (id_reserva, id_servicio, cantidad, subtotal) 
            VALUES (?, ?, ?, ?)`;
        return await db.query(query, [id_reserva, id_servicio, cantidad, subtotal]);
    },

    // Obtiene consumos vinculando con el nombre del servicio para la UI
    getByReserva: async (id_reserva) => {
        const query = `
            SELECT rs.*, s.nombre_servicio 
            FROM reserva_servicios rs
            JOIN servicios s ON rs.id_servicio = s.id_servicio
            WHERE rs.id_reserva = ?`;
        const [rows] = await db.query(query, [id_reserva]);
        return rows;
    }
};

module.exports = ReservaServicios;