/**
 * SUSTENTACIÓN ACADÉMICA: COMPONENTE DE INTERFAZ DE USUARIO
 * Este componente gestiona la lógica visual para asignar servicios adicionales.
 * - Props: Recibe 'idReservaSeleccionada' del componente padre para asegurar la integridad referencial.
 * - Estado Local: Utiliza 'useState' para controlar el formulario de manera reactiva.
 */
import React, { useState, useEffect } from 'react';
import reservaServiciosService from '../services/reservaServiciosService';
import serviciosService from '../services/serviciosService'; // Para cargar el catálogo de servicios

const ReservaServicios = ({ idReservaSeleccionada }) => {
    const [serviciosDisponibles, setServiciosDisponibles] = useState([]);
    const [idServicio, setIdServicio] = useState('');
    const [cantidad, setCantidad] = useState(1);
    const [mensaje, setMensaje] = useState('');

    // Efecto para cargar el catálogo de servicios al montar el componente
    useEffect(() => {
        const cargarCatalogo = async () => {
            try {
                const data = await serviciosService.obtenerServicios();
                setServiciosDisponibles(data);
            } catch (error) {
                console.error("Error al cargar servicios:", error);
            }
        };
        cargarCatalogo();
    }, []); // Arreglo de dependencias vacío para ejecutarse una sola vez

    const manejarEnvio = async (e) => {
        e.preventDefault();
        if (!idReservaSeleccionada) {
            setMensaje("❌ Error: Seleccione una habitación ocupada primero.");
            return;
        }

        try {
            const nuevoConsumo = {
                id_reserva: idReservaSeleccionada,
                id_servicio: idServicio,
                cantidad: parseInt(cantidad)
            };

            const respuesta = await reservaServiciosService.registrarConsumo(nuevoConsumo);
            setMensaje(`✅ Éxito: Cargo de $${respuesta.subtotal} aplicado.`);
            
            // Limpieza del formulario
            setIdServicio('');
            setCantidad(1);
        } catch (error) {
            setMensaje('❌ Error: El servidor no pudo procesar el cargo.');
        }
    };

    return (
        <div className="card mt-4 shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Cargar Servicio a Reserva #{idReservaSeleccionada}</h5>
            </div>
            <div className="card-body">
                <form onSubmit={manejarEnvio}>
                    <div className="mb-3">
                        <label className="form-label">Seleccionar Servicio:</label>
                        <select 
                            className="form-select" 
                            value={idServicio} 
                            onChange={(e) => setIdServicio(e.target.value)} 
                            required
                        >
                            <option value="">-- Seleccione un servicio --</option>
                            {serviciosDisponibles.map(s => (
                                <option key={s.id_servicio} value={s.id_servicio}>
                                    {s.nombre_servicio} (${s.precio})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Cantidad:</label>
                        <input 
                            type="number" 
                            className="form-control"
                            value={cantidad} 
                            min="1"
                            onChange={(e) => setCantidad(e.target.value)} 
                            required 
                        />
                    </div>
                    <button type="submit" className="btn btn-success w-100">
                        Confirmar Cargo Extra
                    </button>
                </form>
                {mensaje && (
                    <div className={`alert mt-3 ${mensaje.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
                        {mensaje}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReservaServicios;