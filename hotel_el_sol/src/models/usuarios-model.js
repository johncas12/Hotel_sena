import { dbPool } from '../config/database.js';

const mapUsuario = (row) => ({
  id_usuarios: row.id_usuarios,
  nombres: row.nombres,
  apellidos: row.apellidos,
  email: row.email,
  telefono: row.telefono,
  tipo_usuario: row.tipo_usuario,
  fecha_registro: row.fecha_registro
});

/**
 * ✅ OBTENER TODOS LOS USUARIOS
 * Se seleccionan todos los campos necesarios para que la tabla en el frontend esté completa.
 */
export const getAllUsuarios = async () => {
  // Usamos .query para peticiones simples de lectura
  const [rows] = await dbPool.query(`
    SELECT id_usuarios, nombres, apellidos, email, telefono, tipo_usuario, fecha_registro 
    FROM usuarios 
    ORDER BY id_usuarios DESC
  `);
  // Aplicamos el mapeo a cada fila para mantener consistencia
  return rows.map(mapUsuario); 
};

/**
 * ✅ OBTENER USUARIO POR ID
 */
export const getUsuarioById = async (id) => {
  const [rows] = await dbPool.query(
    'SELECT * FROM usuarios WHERE id_usuarios = ?',
    [id]
  );
  if (rows.length === 0) return null;
  return mapUsuario(rows[0]);
};

/**
 * ✅ CREAR USUARIO
 * Cambiamos a .execute() para mayor seguridad y rendimiento en inserciones.
 */
export const crearUsuario = async ({ nombres, apellidos, email, telefono, tipo_usuario }) => {
  const [result] = await dbPool.execute(
    `INSERT INTO usuarios (nombres, apellidos, email, telefono, tipo_usuario)
     VALUES (?, ?, ?, ?, ?)`,
    [nombres, apellidos, email, telefono, tipo_usuario]
  );

  // Devolvemos el objeto creado incluyendo el ID generado por MySQL
  return {
    id_usuarios: result.insertId,
    nombres,
    apellidos,
    email,
    telefono,
    tipo_usuario
  };
};

/**
 * ✅ ACTUALIZAR USUARIO
 * Mantenemos tu lógica dinámica pero aseguramos la integridad de la consulta.
 */
export const updateUsuario = async (id, data) => {
  const campos = [];
  const valores = [];

  // Mapeo riguroso con la base de datos
  if (data.nombres) { campos.push("nombres = ?"); valores.push(data.nombres); }
  if (data.apellidos) { campos.push("apellidos = ?"); valores.push(data.apellidos); }
  if (data.email) { campos.push("email = ?"); valores.push(data.email); }
  if (data.telefono !== undefined) { campos.push("telefono = ?"); valores.push(data.telefono); }
  
  // Normalización de tipo_usuario
  const tipoFinal = data.tipo_usuario || data.tipoUsuario;
  if (tipoFinal) { 
    campos.push("tipo_usuario = ?"); 
    valores.push(tipoFinal); 
  }

  if (campos.length === 0) return { affectedRows: 0 };

  valores.push(id); // El ID siempre va al final para el WHERE
  const sql = `UPDATE usuarios SET ${campos.join(", ")} WHERE id_usuarios = ?`;
  
  const [result] = await dbPool.execute(sql, valores);
  return result;
};

/**
 * ✅ ELIMINAR USUARIO
 */
export const deleteUsuario = async (id) => {
  const [result] = await dbPool.execute(
    'DELETE FROM usuarios WHERE id_usuarios = ?',
    [id]
  );
  return result;
};