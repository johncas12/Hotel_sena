import { Router } from 'express';
import {
    getServicios,
    getServicioById,
    createServicio,
    updateServicio,
    deleteServicio
} from '../controllers/servicios-controller.js';

const router = Router();

/**
 * ============================================================
 * MÓDULO DE RUTAS: SERVICIOS ADICIONALES — HOTEL EL SOL
 * ------------------------------------------------------------
 * Este archivo conecta las peticiones del Frontend (serviciosService)
 * con la lógica de negocio en el controlador.
 * ============================================================
 */

// ✅ OBTENER TODOS LOS SERVICIOS
// Usado para cargar la tabla principal en el frontend.
router.get('/', getServicios);

// ✅ OBTENER UN SERVICIO POR ID
// Crucial para cargar datos en el formulario al momento de editar.
router.get('/:id', getServicioById);

// ✅ CREAR UN NUEVO SERVICIO
// Recibe los datos de serviciosService.save() cuando no hay un ID presente.
router.post('/', createServicio);

// ✅ ACTUALIZAR UN SERVICIO EXISTENTE
// Recibe los datos de serviciosService.save() cuando ya existe un id_servicio.
router.put('/:id', updateServicio);

// ✅ ELIMINAR UN SERVICIO
// Se activa al confirmar la alerta de SweetAlert2 en la interfaz.
router.delete('/:id', deleteServicio);

export default router;