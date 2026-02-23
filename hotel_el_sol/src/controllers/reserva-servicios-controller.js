/**
 * SUSTENTACIÓN ACADÉMICA: CAPA DE CONTROLADOR (LOGIC LAYER)
 * Este componente orquestra la interacción entre la solicitud del usuario y el modelo de datos.
 * - Encapsulamiento: Toda la lógica de cargos extras está aislada aquí.
 * - Integridad: Se calcula el subtotal en el servidor para evitar manipulaciones desde el cliente.
 */
import { dbPool } from '../config/database.js'; // Uso de Pool de conexiones para eficiencia

const reservaServiciosController = {
    /**
     * Registra un consumo adicional vinculado a una reserva activa.
     * Implementa validación de existencia de datos y manejo de excepciones.
     */
    agregarConsumo: async (req, res) => {
        const { id_reserva, id_servicio, cantidad } = req.body;

        try {
            // 1. Consulta de Verificación: Obtenemos el precio actual del catálogo de servicios
            const [servicio] = await dbPool.query(
                'SELECT precio FROM servicios WHERE id_servicio = ?', 
                [id_servicio]
            );

            if (servicio.length === 0) {
                return res.status(404).json({ status: "error", message: "Servicio no encontrado" });
            }

            // 2. Cálculo de Negocio: Subtotal derivado de datos del servidor para integridad financiera
            const subtotal = servicio[0].precio * cantidad;

            // 3. Persistencia: Inserción en la tabla intermedia reserva_servicios
            await dbPool.query(
                'INSERT INTO reserva_servicios (id_reserva, id_servicio, cantidad, subtotal) VALUES (?, ?, ?, ?)',
                [id_reserva, id_servicio, cantidad, subtotal]
            );

            res.status(201).json({ 
                status: "success", 
                message: "Cargo aplicado correctamente", 
                data: { subtotal } 
            });

        } catch (error) {
            console.error("Error en agregarConsumo:", error);
            res.status(500).json({ status: "error", message: "Fallo en la operación de base de datos" });
        }
    },

    /**
     * Recupera el historial de consumos de una reserva específica mediante un JOIN SQL.
     */
    obtenerPorReserva: async (req, res) => {
        const { id_reserva } = req.params;
        try {
            // Se utiliza JOIN para normalizar la respuesta y traer el nombre del servicio al frontend
            const [consumos] = await dbPool.query(
                `SELECT rs.*, s.nombre_servicio 
                 FROM reserva_servicios rs 
                 JOIN servicios s ON rs.id_servicio = s.id_servicio 
                 WHERE rs.id_reserva = ?`,
                [id_reserva]
            );
            res.json(consumos);
        } catch (error) {
            res.status(500).json({ status: "error", message: "Error al consultar consumos" });
        }
    }
};

export default reservaServiciosController; // Exportación por defecto para ESM