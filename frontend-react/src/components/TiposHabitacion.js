import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; // Para mantener la armonía con los otros módulos

const API_URL = 'http://localhost:3000/api/tipos-habitacion';

const TiposHabitacion = () => {
  const [tipos, setTipos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    nombreTipo: '',
    descripcion: '',
    capacidadMaxima: '',
    precioNoche: ''
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    getTiposHabitacion();
  }, []);

  const getTiposHabitacion = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setTipos(res.data);
    } catch (error) {
      console.error('Error al obtener tipos de habitación:', error);
      Swal.fire('Error', 'No se pudieron cargar los tipos de habitación.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombreTipo || !form.precioNoche) {
      Swal.fire('Campos obligatorios', 'Nombre y Precio son requeridos.', 'warning');
      return;
    }

    const payload = {
      nombreTipo: form.nombreTipo,
      descripcion: form.descripcion,
      capacidadMaxima: form.capacidadMaxima ? Number(form.capacidadMaxima) : 0,
      precioNoche: Number(form.precioNoche)
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload);
        Swal.fire('¡Actualizado!', 'Tipo de habitación actualizado correctamente.', 'success');
      } else {
        await axios.post(API_URL, payload);
        Swal.fire('¡Guardado!', 'Nuevo tipo de habitación creado.', 'success');
      }

      handleCancelEdit();
      getTiposHabitacion();
    } catch (error) {
      Swal.fire('Error', 'No se pudieron guardar los cambios.', 'error');
    }
  };

  const handleEdit = (tipo) => {
    setForm({
      nombreTipo: tipo.nombre_tipo,
      descripcion: tipo.descripcion,
      capacidadMaxima: tipo.capacidad_maxima?.toString() || '',
      precioNoche: tipo.precio_noche?.toString() || ''
    });
    setEditingId(tipo.id_tipo_habitacion);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "Esta acción no se puede deshacer.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        Swal.fire('Eliminado', 'El registro ha sido borrado.', 'success');
        getTiposHabitacion();
      } catch (error) {
        Swal.fire('Error', 'No se pudo eliminar el registro.', 'error');
      }
    }
  };

  const handleCancelEdit = () => {
    setForm({ nombreTipo: '', descripcion: '', capacidadMaxima: '', precioNoche: '' });
    setEditingId(null);
  };

  // Función para formatear moneda sin decimales innecesarios
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="content-wrapper">
      <h2 className="main-title">Gestión de Tipos de Habitación</h2>

      <form onSubmit={handleSubmit}>
        <h2>{editingId ? 'Editar Tipo' : 'Agregar Tipo'}</h2>
        <input
          type="text"
          name="nombreTipo"
          placeholder="Nombre del Tipo (Ej: Suite)"
          value={form.nombreTipo}
          onChange={handleChange}
          required
        />
        <textarea
          name="descripcion"
          placeholder="Descripción de la habitación"
          value={form.descripcion}
          onChange={handleChange}
          rows="2"
        />
        <input
          type="number"
          name="capacidadMaxima"
          placeholder="Capacidad Máxima de personas"
          value={form.capacidadMaxima}
          onChange={handleChange}
        />
        <input
          type="number"
          name="precioNoche"
          placeholder="Precio por Noche"
          value={form.precioNoche}
          onChange={handleChange}
          required
        />

        <div style={{ display: 'flex', gap: '10px' }}>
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

      <h3 className="main-title">Listado de Tipos de Habitación</h3>
      
      {/* Contenedor responsive igual al de Habitaciones y Usuarios */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Capacidad</th>
              <th>Precio por Noche</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tipos.map((tipo) => (
              <tr key={tipo.id_tipo_habitacion}>
                <td>{tipo.id_tipo_habitacion}</td>
                <td style={{ fontWeight: 'bold' }}>{tipo.nombre_tipo}</td>
                <td style={{ fontSize: '0.85rem' }}>{tipo.descripcion}</td>
                <td>{tipo.capacidad_maxima} personas</td>
                <td style={{ color: '#2e7d32', fontWeight: 'bold' }}>
                  {formatCurrency(tipo.precio_noche)}
                </td>
                <td className="actions-cell">
                  <button onClick={() => handleEdit(tipo)} className="btn-edit">Editar</button>
                  <button onClick={() => handleDelete(tipo.id_tipo_habitacion)} className="btn-delete">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TiposHabitacion;