// src/server.js
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

// Importación de la conexión de la BD
import { dbPool } from './config/database.js'; // Importación nombrada

// Prueba de conexión a la BD
dbPool.getConnection()
  .then(conn => {
    console.log('✅ Conexión a la base de datos establecida');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Error al conectar con la base de datos:', err.message);
  });

// Importación de rutas existentes
import habitacionesRoutes from './routes/habitaciones-routes.js';
import reservasRoutes from './routes/reservas-routes.js';
import serviciosRoutes from './routes/servicios-routes.js';
import tiposHabitacionRoutes from './routes/tipos-habitacion-routes.js';
import usuariosRoutes from './routes/usuarios-routes.js';

// --- NUEVA RUTA PARA CONSUMOS EXTRAS ---
import reservaServiciosRoutes from './routes/reserva-servicios-routes.js'; 

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ✅ Configuración de CORS mantenida según tu requerimiento
app.use(cors({
  origin: 'http://localhost:3001', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// Montaje de endpoints RESTful
app.use('/api/habitaciones', habitacionesRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api/tipos-habitacion', tiposHabitacionRoutes);
app.use('/api/usuarios', usuariosRoutes);

// --- REGISTRO DEL NUEVO ENDPOINT PARA LA TABLA INTERMEDIA ---
app.use('/api/reserva-servicios', reservaServiciosRoutes);

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

// Inicio del servidor
app.listen(port, () => {
    console.log(`Servidor de Hotel El Sol (Backend) corriendo en http://localhost:${port}`);
});