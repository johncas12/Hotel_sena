import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const API_URL = "http://localhost:3000/api/usuarios";

function UserList({ onUserEdit, refreshListToggle }) {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar usuarios al montar el componente o cuando cambie refreshListToggle
  useEffect(() => {
    fetchUsuarios();
  }, [refreshListToggle]);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
      Swal.fire("Error", "No se pudo conectar con el servidor", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción eliminará al usuario de forma permanente.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545", // Rojo
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          Swal.fire("Eliminado", "Usuario eliminado correctamente.", "success");
          fetchUsuarios(); // Recargar la lista
        } else {
          Swal.fire("Error", "No se pudo eliminar el usuario.", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Error de conexión con el servidor.", "error");
      }
    }
  };

  return (
    <div className="table-container">
    <div className="list-section">
      <h3>Listado de Usuarios del Hotel</h3>

      {loading ? (
        <p>Cargando lista de usuarios...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Tipo de Usuario</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length > 0 ? (
              usuarios.map((user) => (
                <tr key={user.id_usuarios}>
                  <td>{user.id_usuarios}</td>
                  <td>{user.nombres}</td>
                  <td>{user.apellidos}</td>
                  <td>{user.email}</td>
                  <td>{user.telefono || "N/A"}</td>
                  <td>
                    {/* Badge con color dinámico según el rol */}
                    <span className={`status-badge ${user.tipo_usuario}`}>
                      {user.tipo_usuario}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn-edit"
                      onClick={() => onUserEdit(user)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(user.id_usuarios)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No hay usuarios registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );
}

export default UserList;