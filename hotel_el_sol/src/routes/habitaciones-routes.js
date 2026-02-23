/**
 * ============================================================
 * ENRUTADOR DE HABITACIONES — HOTEL EL SOL
 * ------------------------------------------------------------
 * Este módulo define los puntos de entrada (endpoints) para la
 * gestión de habitaciones. Mapea las URLs hacia las funciones
 * correspondientes en el controlador.
 * * Prefijo sugerido en app.js: /api/habitaciones
 * ============================================================
 */

import { Router } from 'express';
import {
    getHabitaciones,
    getHabitacionesDisponibles,
    getHabitacionById,
    crearHabitacion,
    updateHabitacion,
    deleteHabitacion
} from '../controllers/habitaciones-controller.js';

const router = Router();

/**
 * ------------------------------------------------------------
 * 🔍 RUTAS DE CONSULTA (READ)
 * ------------------------------------------------------------
 */

/**
 * @route   GET /api/habitaciones/disponibilidad
 * @desc    Obtener habitaciones libres por rango de fechas
 * @access  Público/Recepción
 * NOTA: Esta ruta debe definirse ANTES de /:id para evitar conflictos.
 */
router.get('/disponibilidad', getHabitacionesDisponibles);

/**
 * @route   GET /api/habitaciones
 * @desc    Obtener el listado total de habitaciones (maestro)
 * @access  Administración
 */
router.get('/', getHabitaciones);

/**
 * @route   GET /api/habitaciones/:id
 * @desc    Obtener detalle de una habitación específica por su ID
 * @access  Administración/Recepción
 */
router.get('/:id', getHabitacionById);

/**
 * ------------------------------------------------------------
 * 📝 RUTAS DE ESCRITURA Y ACCIÓN (CUD)
 * ------------------------------------------------------------
 */

/**
 * @route   POST /api/habitaciones
 * @desc    Registrar una nueva habitación en el sistema
 * @access  Administración
 */
router.post('/', crearHabitacion);

/**
 * @route   PUT /api/habitaciones/:id
 * @desc    Actualizar datos o estado de una habitación existente
 * @access  Administración/Mantenimiento
 */
router.put('/:id', updateHabitacion);

/**
 * @route   DELETE /api/habitaciones/:id
 * @desc    Eliminar una habitación de la base de datos
 * @access  Administración
 */
router.delete('/:id', deleteHabitacion);

/**
 * ============================================================
 * EXPORTACIÓN DEL MÓDULO
 * ============================================================
 */
export default router;