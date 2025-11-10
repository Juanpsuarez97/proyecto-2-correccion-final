// src/models/usuarios.models.js
// En este archivo defino el esquema de los usuarios que se guardan en la base de datos MongoDB.
// Aquí establezco los campos básicos que tendrá cada usuario del sistema.
import mongoose from "mongoose";
// Esquema del usuario: define cómo se estructura la información en la colección "usuarios"
const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es obligatorio"],
      trim: true // Elimina espacios al inicio y al final
    },
    correo: {
      type: String,
      required: [true, "El correo electrónico es obligatorio"],
      unique: true, // No se permiten correos duplicados
      lowercase: true // Convierte a minúsculas para evitar errores de duplicidad
    },
    contrasena: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      minlength: [6, "La contraseña debe tener al menos 6 caracteres"]
    },
    rol: {
      type: String,
      enum: ["admin", "usuario"],
      default: "usuario" // Por defecto, todos los usuarios nuevos son de tipo "usuario"
    }
  },
  {
    timestamps: true // Agrega automáticamente las fechas de creación y actualización
  }
);
// Creo el modelo "Usuario" a partir del esquema
const Usuario = mongoose.model("Usuario", usuarioSchema);
export default Usuario;