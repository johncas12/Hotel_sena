import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; 

const API_URL = 'http://localhost:3000/api/reservas';
const DISPONIBILIDAD_URL = 'http://localhost:3000/api/habitaciones/disponibilidad';
const USUARIOS_URL = 'http://localhost:3000/api/usuarios';

const Reservas = () => {
    const [reservas, setReservas] = useState([]);
    const [habitaciones, setHabitaciones] = useState([]); 
    const [usuarios, setUsuarios] = useState([]);
    const [loadingHabitaciones, setLoadingHabitaciones] = useState(false);

    const [formData, setFormData] = useState({
        id_usuario: '',
        id_habitacion: '',
        fecha_checkin: '',
        fecha_checkout: '',
        total_huespedes: '',
        precio_total: '',
        estado_reserva: 'pendiente',
        notas: ''
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    // Efecto para recargar disponibilidad cuando cambian las fechas
    useEffect(() => {
        if (formData.fecha_checkin && formData.fecha_checkout) {
            consultarDisponibilidad();
        }
    }, [formData.fecha_checkin, formData.fecha_checkout]);

    // Recalcular precio cuando cambia la habitación o fechas
    useEffect(() => {
        if (formData.id_habitacion && formData.fecha_checkin && formData.fecha_checkout) {
            calcularPrecio();
        }
    }, [formData.id_habitacion, formData.fecha_checkin, formData.fecha_checkout]);

    const fetchData = async () => {
        try {
            const [resReservas, resUsuarios] = await Promise.all([
                axios.get(API_URL),
                axios.get(USUARIOS_URL)
            ]);
            setReservas(resReservas.data);
            setUsuarios(resUsuarios.data);
        } catch (error) {
            console.error("Error al cargar datos:", error);
            Swal.fire('Error', 'No se pudieron cargar los datos del servidor', 'error');
        }
    };

    // FUNCIÓN CORREGIDA: Ahora envía fecha_inicio y fecha_fin
    const consultarDisponibilidad = async () => {
        const { fecha_checkin, fecha_checkout } = formData;
        
        if (new Date(fecha_checkout) <= new Date(fecha_checkin)) {
            setHabitaciones([]);
            return;
        }

        try {
            setLoadingHabitaciones(true);
            const res = await axios.get(DISPONIBILIDAD_URL, {
                params: { 
                    fecha_inicio: fecha_checkin, 
                    fecha_fin: fecha_checkout 
                }
            });
            setHabitaciones(res.data);
        } catch (error) {
            console.error("Error al consultar disponibilidad (404):", error);
            setHabitaciones([]);
        } finally {
            setLoadingHabitaciones(false);
        }
    };

    const calcularPrecio = () => {
        const hab = habitaciones.find(h => h.id_habitacion === parseInt(formData.id_habitacion));
        const checkin = new Date(formData.fecha_checkin);
        const checkout = new Date(formData.fecha_checkout);

        if (hab && checkout > checkin) {
            const diferenciaDias = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
            const precioNoche = hab.precio_noche || hab.precio || 0; 
            const total = diferenciaDias * precioNoche; 
            setFormData(prev => ({ ...prev, precio_total: total }));
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`${API_URL}/${editingId}`, formData);
                Swal.fire('¡Actualizado!', 'La reserva ha sido modificada con éxito.', 'success');
            } else {
                await axios.post(API_URL, formData);
                Swal.fire('¡Creado!', 'La reserva se ha registrado correctamente.', 'success');
            }
            handleCancelEdit();
            fetchData();
        } catch (error) {
            console.error("Error al guardar reserva:", error);
            Swal.fire('Error', 'Hubo un fallo al intentar guardar los cambios.', 'error');
        }
    };

    const handleEdit = async (reserva) => {
        setEditingId(reserva.id_reserva);
        setFormData({
            id_usuario: reserva.id_usuario,
            id_habitacion: reserva.id_habitacion,
            fecha_checkin: reserva.fecha_checkin ? reserva.fecha_checkin.split('T')[0] : '',
            fecha_checkout: reserva.fecha_checkout ? reserva.fecha_checkout.split('T')[0] : '',
            total_huespedes: reserva.total_huespedes,
            precio_total: reserva.precio_total,
            estado_reserva: reserva.estado_reserva,
            notas: reserva.notas || ''
        });
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                Swal.fire('Eliminado', 'La reserva ha sido borrada.', 'success');
                fetchData();
            } catch (error) {
                console.error("Error al eliminar reserva:", error);
                Swal.fire('Error', 'No se pudo eliminar el registro.', 'error');
            }
        }
    };

    const handleCancelEdit = () => {
        setFormData({
            id_usuario: '',
            id_habitacion: '',
            fecha_checkin: '',
            fecha_checkout: '',
            total_huespedes: '',
            precio_total: '',
            estado_reserva: 'pendiente',
            notas: ''
        });
        setHabitaciones([]);
        setEditingId(null);
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Gestión de Reservas - Hotel El Sol</h2>

            <div className="card shadow mb-5">
                <div className="card-header bg-dark text-white">
                    <h3 className="h5 mb-0">{editingId ? '📝 Editar Reserva' : '➕ Agregar Nueva Reserva'}</h3>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label">Cliente</label>
                            <select className="form-select" name="id_usuario" value={formData.id_usuario} onChange={handleChange} required>
                                <option value="" disabled>Seleccione Usuario</option>
                                {usuarios.map((u) => (
                                    <option key={u.id_usuarios} value={u.id_usuarios}>
                                        {u.nombres} {u.apellidos}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">Fecha Check-in</label>
                            <input type="date" className="form-control" name="fecha_checkin" value={formData.fecha_checkin} onChange={handleChange} required />
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">Fecha Check-out</label>
                            <input type="date" className="form-control" name="fecha_checkout" value={formData.fecha_checkout} onChange={handleChange} required />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Habitación {loadingHabitaciones && <span className="spinner-border spinner-border-sm text-primary"></span>}</label>
                            <select 
                                className="form-select" 
                                name="id_habitacion" 
                                value={formData.id_habitacion} 
                                onChange={handleChange} 
                                required
                                disabled={habitaciones.length === 0}
                            >
                                <option value="" disabled>{habitaciones.length > 0 ? 'Seleccione Habitación' : 'Seleccione fechas primero'}</option>
                                {habitaciones.map((h) => (
                                    <option key={h.id_habitacion} value={h.id_habitacion}>
                                        Hab. {h.numero_habitacion} - {h.nombre_tipo} (${h.precio_noche || h.precio})
                                    </option>
                                ))}
                            </select>
                            {habitaciones.length === 0 && formData.fecha_checkin && formData.fecha_checkout && (
                                <small className="text-danger">No hay habitaciones disponibles para estas fechas o la ruta no responde.</small>
                            )}
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">Huéspedes</label>
                            <input type="number" className="form-control" name="total_huespedes" value={formData.total_huespedes} onChange={handleChange} required />
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">Precio Total ($)</label>
                            <input type="number" className="form-control fw-bold text-primary" name="precio_total" value={formData.precio_total} onChange={handleChange} required />
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">Estado</label>
                            <select className="form-select" name="estado_reserva" value={formData.estado_reserva} onChange={handleChange} required>
                                <option value="pendiente">⏳ Pendiente</option>
                                <option value="confirmada">✅ Confirmada</option>
                                <option value="cancelada">❌ Cancelada</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Notas Adicionales</label>
                            <textarea className="form-control" name="notas" rows="2" placeholder="Notas sobre la estadía..." value={formData.notas} onChange={handleChange} />
                        </div>

                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className={`btn ${editingId ? 'btn-warning' : 'btn-success'}`} disabled={habitaciones.length === 0 && !editingId}>
                                {editingId ? 'Actualizar Reserva' : 'Guardar Reserva'}
                            </button>
                            {editingId && (
                                <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>Cancelar Edición</button>
                            )}
                        </div>
                    </form>
                </div>
            </div>

            <hr />

            <div className="list-section">
                <h3 className="mb-3">📋 Listado Actual de Reservas</h3>
                <div className="table-responsive shadow-sm rounded">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-primary">
                            <tr>
                                <th>ID</th>
                                <th>Usuario</th>
                                <th>Habitación</th>
                                <th>Fechas Estancia</th>
                                <th>Huéspedes</th>
                                <th>Precio Total</th>
                                <th>Estado</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reservas.map((res) => (
                                <tr key={res.id_reserva}>
                                    <td>{res.id_reserva}</td>
                                    <td><strong>{res.nombres} {res.apellidos}</strong></td>
                                    <td>{res.numero_habitacion} <small className="text-muted">({res.nombre_tipo})</small></td>
                                    <td>
                                        <small>
                                            In: {new Date(res.fecha_checkin).toLocaleDateString()}<br/>
                                            Out: {new Date(res.fecha_checkout).toLocaleDateString()}
                                        </small>
                                    </td>
                                    <td className="text-center">{res.total_huespedes}</td>
                                    <td className="fw-bold text-success">
                                        ${parseFloat(res.precio_total).toLocaleString('es-CO')}
                                    </td>
                                    <td>
                                        <span className={`badge rounded-pill ${
                                            res.estado_reserva === 'confirmada' ? 'bg-success' : 
                                            res.estado_reserva === 'cancelada' ? 'bg-danger' : 'bg-warning text-dark'
                                        }`}>
                                            {res.estado_reserva.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <div className="btn-group btn-group-sm">
                                            <button className="btn btn-outline-primary" onClick={() => handleEdit(res)}>Editar</button>
                                            <button className="btn btn-outline-danger" onClick={() => handleDelete(res.id_reserva)}>Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reservas;