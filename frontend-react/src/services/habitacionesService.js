// src/services/habitacionesService.js
// Servicio para gestionar las habitaciones del hotel
import axios from "axios";

const API_URL = "http://localhost:3000/api/habitaciones";

// Obtener todas las habitaciones
export const getAllHabitaciones = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

// Obtener una habitación por ID
export const getHabitacionById = async (id_habitacion) => {
  const { data } = await axios.get(`${API_URL}/${id_habitacion}`);
  return data;
};

// Crear una nueva habitación
export const crearHabitacion = async (payload) => {
  const { data } = await axios.post(API_URL, payload);
  return data;
};

// Actualizar una habitación existente
export const actualizarHabitacion = async (id_habitacion, payload) => {
  const { data } = await axios.put(`${API_URL}/${id_habitacion}`, payload);
  return data;
};

// Eliminar una habitación
export const eliminarHabitacion = async (id_habitacion) => {
  const { data } = await axios.delete(`${API_URL}/${id_habitacion}`);
  return data;
};