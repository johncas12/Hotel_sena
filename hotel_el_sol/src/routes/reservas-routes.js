import express from 'express';
import {
  listarReservas,
  obtenerReserva,
  crearReserva,
  actualizarReserva,
  eliminarReserva
} from '../controllers/reservas-controller.js';

const router = express.Router();

/**
 * Rutas del módulo de Reservas
 * Cada endpoint corresponde a una operación CRUD,
 * garantizando trazabilidad, modularidad y cumplimiento
 * de los requisitos funcionales del sistema.
 */

// READ ALL – Listar todas las reservas
router.get('/', listarReservas);

// READ ONE – Obtener una reserva por ID
router.get('/:id', obtenerReserva);

// CREATE – Crear una nueva reserva
router.post('/', crearReserva);

// UPDATE – Actualizar una reserva existente
router.put('/:id', actualizarReserva);

// DELETE – Eliminar una reserva por ID
router.delete('/:id', eliminarReserva);

export default router;