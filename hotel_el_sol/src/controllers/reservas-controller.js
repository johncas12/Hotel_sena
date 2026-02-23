import {
  getAllReservas,
  getReservaById,
  createReserva,
  updateReserva,
  deleteReserva
} from '../models/reservas-model.js';

// Listar todas las reservas
export const listarReservas = async (req, res) => {
  try {
    const reservas = await getAllReservas();
    res.status(200).json(reservas);
  } catch (error) {
    console.error('Error al listar reservas:', error);
    res.status(500).json({ message: 'Error interno al obtener reservas' });
  }
};

// Obtener reserva por ID
export const obtenerReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const reserva = await getReservaById(id);

    if (!reserva) {
      return res.status(404).json({ message: 'Reserva no encontrada' });
    }

    res.status(200).json(reserva);
  } catch (error) {
    console.error('Error al obtener reserva:', error);
    res.status(500).json({ message: 'Error interno al obtener reserva' });
  }
};

// Crear nueva reserva
export const crearReserva = async (req, res) => {
  try {
    const data = req.body;

    // Validación mínima
    if (!data.id_usuario || !data.id_habitacion || !data.fecha_checkin || !data.fecha_checkout) {
      return res.status(400).json({
        message: "Campos requeridos: id_usuario, id_habitacion, fecha_checkin, fecha_checkout"
      });
    }

    const nueva = await createReserva(data);

    if (!nueva) {
      return res.status(500).json({ message: "No se pudo crear la reserva" });
    }

    res.status(201).json({
      message: "Reserva creada exitosamente",
      id_reserva: nueva.id_reserva,
      ...nueva
    });
  } catch (error) {
    console.error('Error al crear reserva:', error);
    res.status(500).json({ message: 'Error interno al crear reserva' });
  }
};

// Actualizar reserva
export const actualizarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateReserva(id, req.body);

    if (!result || result.affectedRows === 0) {
      return res.status(404).json({ message: 'Reserva no encontrada para actualizar' });
    }

    res.status(200).json({
      message: 'Reserva actualizada correctamente',
      id_reserva: id
    });
  } catch (error) {
    console.error('Error al actualizar reserva:', error);
    res.status(500).json({ message: 'Error interno al actualizar reserva' });
  }
};

// Eliminar reserva
export const eliminarReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteReserva(id);

    if (!result || result.affectedRows === 0) {
      return res.status(404).json({ message: 'Reserva no encontrada para eliminar' });
    }

    res.status(200).json({
      message: 'Reserva eliminada correctamente',
      id_reserva: id
    });
  } catch (error) {
    console.error('Error al eliminar reserva:', error);
    res.status(500).json({ message: 'Error interno al eliminar reserva' });
  }
};