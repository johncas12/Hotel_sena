// ============================================================
// CONTROLADOR DE USUARIOS - HOTEL EL SOL (REVISADO)
// ------------------------------------------------------------
// Se garantiza la consistencia de datos y la comunicación 
// efectiva con SweetAlert2 en el Frontend.
// ============================================================

import * as usuariosModel from '../models/usuarios-model.js';

/**
 * READ ALL — Obtener todos los usuarios
 */
export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuariosModel.getAllUsuarios();
    // Enviamos el array directamente para que el .map() en React no falle
    res.status(200).json(usuarios);
  } catch (error) {
    console.error("❌ Error en listarUsuarios:", error.message);
    res.status(500).json({ 
      status: "error",
      message: "No se pudo conectar con la base de datos para listar los usuarios.",
      error: error.message 
    });
  }
};

/**
 * READ ONE — Obtener un usuario por ID
 */
export const getUsuarioById = async (req, res) => {
  const { id } = req.params;
  try {
    const usuario = await usuariosModel.getUsuarioById(id);
    if (usuario) {
      res.status(200).json(usuario);
    } else {
      res.status(404).json({ 
        status: "error",
        message: `El usuario con ID ${id} no se encuentra en la base de datos.` 
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error interno al buscar el usuario.",
      error: error.message
    });
  }
};

/**
 * CREATE — Crear un nuevo usuario
 */
export const crearUsuario = async (req, res) => {
  // Extraemos datos asegurando que no vengan vacíos
  const { nombres, apellidos, email, telefono, tipo_usuario, tipoUsuario } = req.body;

  // Normalización técnica: Aceptamos ambas nomenclaturas del frontend
  const tipoUsuarioFinal = tipo_usuario || tipoUsuario;

  // Validación de seguridad en el servidor
  if (!nombres || !apellidos || !email || !tipoUsuarioFinal) {
    return res.status(400).json({
      status: "error",
      message: "Faltan campos obligatorios para completar el registro."
    });
  }

  try {
    const newUsuario = await usuariosModel.crearUsuario({
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      email: email.toLowerCase().trim(),
      telefono: telefono || "",
      tipo_usuario: tipoUsuarioFinal
    });

    // Respuesta optimizada para SweetAlert2 (Icono verde)
    res.status(201).json({
      status: "success",
      message: "¡Usuario registrado correctamente en el sistema!",
      data: newUsuario
    });
  } catch (error) {
    console.error("❌ Error en crearUsuario:", error.message);
    res.status(500).json({
      status: "error",
      message: "No se pudo guardar el usuario. Verifique si el correo ya existe.",
      error: error.message
    });
  }
};

/**
 * UPDATE — Actualizar usuario por ID
 */
export const updateUsuario = async (req, res) => {
  const { id } = req.params;
  const updateData = { ...req.body };

  // Normalización consistente
  if (updateData.tipoUsuario && !updateData.tipo_usuario) {
    updateData.tipo_usuario = updateData.tipoUsuario;
  }

  try {
    const result = await usuariosModel.updateUsuario(id, updateData);

    if (result && result.affectedRows > 0) {
      res.status(200).json({
        status: "success",
        message: "Los datos han sido actualizados con éxito.",
        id_usuarios: id
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "No se realizaron cambios o el usuario no existe."
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al intentar actualizar los datos.",
      error: error.message
    });
  }
};

/**
 * DELETE — Eliminar usuario por ID
 */
export const deleteUsuario = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await usuariosModel.deleteUsuario(id);

    if (result && result.affectedRows > 0) {
      res.status(200).json({
        status: "success",
        message: "El usuario ha sido retirado del sistema correctamente.",
        id_usuarios: id
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "El registro ya no existe o no pudo ser localizado."
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "No se pudo eliminar el registro debido a restricciones de integridad.",
      error: error.message
    });
  }
};