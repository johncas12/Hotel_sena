import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; // ✅ Integración para alertas profesionales

const API_URL = 'http://localhost:3000/api/servicios';

const Servicios = () => {
    const [servicios, setServicios] = useState([]);
    const [loading, setLoading] = useState(true); // ✅ Estado de carga
    const [formData, setFormData] = useState({
        nombre_servicio: '',
        descripcion: '',
        precio: ''
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axios.get(API_URL);
            setServicios(res.data);
        } catch (err) {
            console.error("Error al obtener servicios:", err);
            Swal.fire('Error', 'No se pudieron cargar los servicios.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ Validación y transformación para el backend (Mapeo flexible)
        const payload = {
            nombreServicio: formData.nombre_servicio,
            descripcion: formData.descripcion,
            precio: Number(formData.precio)
        };

        try {
            if (editingId) {
                await axios.put(`${API_URL}/${editingId}`, payload);
                Swal.fire('¡Actualizado!', 'Servicio actualizado correctamente.', 'success');
            } else {
                await axios.post(API_URL, payload);
                Swal.fire('¡Guardado!', 'Servicio creado correctamente.', 'success');
            }

            handleCancelEdit();
            fetchData();
        } catch (error) {
            console.error("Error al guardar servicio:", error);
            Swal.fire('Error', 'No se pudo guardar el servicio. Verifique los datos.', 'error');
        }
    };

    const handleEdit = (servicio) => {
        setFormData({
            nombre_servicio: servicio.nombre_servicio,
            descripcion: servicio.descripcion || '',
            precio: servicio.precio
        });
        setEditingId(servicio.id_servicio);
    };

    const handleDelete = async (id) => {
        // ✅ Reemplazo de window.confirm por SweetAlert2 para coherencia visual
        const result = await Swal.fire({
            title: '¿Está seguro?',
            text: "El servicio será eliminado permanentemente.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545', // Rojo para eliminar
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                Swal.fire('Eliminado', 'Servicio eliminado correctamente.', 'success');
                fetchData();
            } catch (error) {
                console.error("Error al eliminar servicio:", error);
                Swal.fire('Error', 'No se pudo eliminar el servicio. Es posible que esté en uso.', 'error');
            }
        }
    };

    const handleCancelEdit = () => {
        setFormData({ nombre_servicio: '', descripcion: '', precio: '' });
        setEditingId(null);
    };

    // ✅ Función para formatear moneda (Pesos Colombianos sugerido)
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="content-wrapper">
            <h2 className="main-title">Gestión de Servicios Adicionales</h2>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <h2>{editingId ? 'Editar Servicio' : 'Agregar Nuevo Servicio'}</h2>
                    
                    <input
                        type="text"
                        name="nombre_servicio"
                        placeholder="Nombre del Servicio (ej. Spa, Desayuno)"
                        value={formData.nombre_servicio}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="descripcion"
                        placeholder="Descripción del servicio"
                        value={formData.descripcion}
                        onChange={handleChange}
                        rows="2"
                        required
                    />

                    <input
                        type="number"
                        name="precio"
                        placeholder="Precio por unidad/persona"
                        value={formData.precio}
                        onChange={handleChange}
                        min="0"
                        required
                    />

                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        <button type="submit" className="btn-primary">
                            {editingId ? 'Actualizar' : 'Guardar'}
                        </button>
                        {editingId && (
                            <button type="button" className="btn-secondary" onClick={handleCancelEdit}>
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <h3 className="main-title">Listado de Servicios Disponibles</h3>

            {/* ✅ Contenedor responsive alineado con Habitaciones y Usuarios */}
            <div className="table-container">
                {loading ? (
                    <p style={{ textAlign: 'center', padding: '20px' }}>Cargando servicios...</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Servicio</th>
                                <th>Descripción</th>
                                <th>Precio</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {servicios.map((serv) => (
                                <tr key={serv.id_servicio}>
                                    <td>{serv.id_servicio}</td>
                                    <td style={{ fontWeight: 'bold' }}>{serv.nombre_servicio}</td>
                                    <td style={{ fontSize: '0.9rem' }}>{serv.descripcion}</td>
                                    <td style={{ color: '#2e7d32', fontWeight: 'bold' }}>
                                        {formatCurrency(serv.precio)}
                                    </td>
                                    <td className="actions-cell">
                                        <button onClick={() => handleEdit(serv)} className="btn-edit">Editar</button>
                                        <button onClick={() => handleDelete(serv.id_servicio)} className="btn-delete">Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Servicios;