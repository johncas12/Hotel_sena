/**
 * ============================================================
 * MÓDULO DE RUTAS: TIPOS DE HABITACIÓN — HOTEL EL SOL
 * ------------------------------------------------------------
 * Este archivo actúa como el puente entre el frontend y el
 * controlador, permitiendo que las respuestas de éxito o error
 * se disparen correctamente en la interfaz de usuario.
 * ============================================================
 */

import { Router } from 'express';
import {
    getAllTiposHabitacion,
    getTipoHabitacionById,
    crearTipoHabitacion,
    updateTipoHabitacion,
    deleteTipoHabitacion
} from '../controllers/tipos-habitacion-controller.js';

const router = Router();

/**
 * ✅ RUTA: LISTAR TODO
 * Provee la información para la tabla visual de tipos de habitación.
 */
router.get('/', getAllTiposHabitacion);

/**
 * ✅ RUTA: OBTENER POR ID
 * Recupera los datos para llenar el formulario en caso de edición.
 */
router.get('/:id', getTipoHabitacionById);

/**
 * ✅ RUTA: CREAR (POST)
 * Envía los datos al controlador para generar el recuadro visual de "Registro Exitoso".
 */
router.post('/', crearTipoHabitacion);

/**
 * ✅ RUTA: ACTUALIZAR (PUT)
 * Crucial para activar la alerta de "Cambios Guardados" con SweetAlert2.
 */
router.put('/:id', updateTipoHabitacion);

/**
 * ✅ RUTA: ELIMINAR (DELETE)
 * Permite que el controlador envíe el estado de error si el tipo está en uso 
 * (integridad referencial), activando la alerta roja.
 */
router.delete('/:id', deleteTipoHabitacion);

export default router;