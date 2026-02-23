// src/services/reservasService.js
// Servicio para gestionar las reservas del hotel
import axios from "axios";

const API_URL = "http://localhost:3000/api/reservas";

// Obtener todas las reservas
export const getAllReservas = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

// Obtener una reserva por ID
export const getReservaById = async (id_reserva) => {
  const { data } = await axios.get(`${API_URL}/${id_reserva}`);
  return data;
};

// Crear una nueva reserva
export const crearReserva = async (payload) => {
  const { data } = await axios.post(API_URL, payload);
  return data;
};

// Actualizar una reserva existente
export const actualizarReserva = async (id_reserva, payload) => {
  const { data } = await axios.put(`${API_URL}/${id_reserva}`, payload);
  return data;
};

// Eliminar una reserva
export const eliminarReserva = async (id_reserva) => {
  const { data } = await axios.delete(`${API_URL}/${id_reserva}`);
  return data;
};