/**
 * SUSTENTACIÓN ACADÉMICA: CAPA DE ENRUTAMIENTO (API ROUTING)
 * Define los endpoints accesibles para el Frontend.
 * - POST: Para operaciones de creación (Idempotencia).
 * - GET: Para recuperación de recursos mediante parámetros.
 */
import express from 'express';
import controller from '../controllers/reserva-servicios-controller.js'; // Importación con extensión .js

const router = express.Router();

// Ruta para registrar un nuevo consumo extra
router.post('/', controller.agregarConsumo);

// Ruta para obtener detalles de consumos de una reserva específica
router.get('/:id_reserva', controller.obtenerPorReserva);

export default router; // Requerido por server.js para el montaje de la ruta