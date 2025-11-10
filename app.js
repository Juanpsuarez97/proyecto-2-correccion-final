// app.js
// Archivo principal del servidor backend.
// Aquí configuro Express, la conexión a MongoDB y los middlewares necesarios.
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
// Cargar variables de entorno desde el archivo .env
dotenv.config();
// Inicializo la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;
// ==============================
// 🔧 Middlewares
// ==============================
// Permite solicitudes desde el frontend (Angular u otros)
app.use(cors());
// Permite que el servidor reciba y procese datos en formato JSON
app.use(express.json());
// ==============================
// 🚀 Rutas
// ==============================
// Ruta simple de prueba para verificar que el servidor funcione
app.get("/", (req, res) => {
  res.send("Servidor backend funcionando correctamente ✅");
});
// Si más adelante agregas rutas, puedes importarlas así:
// import usuariosRoutes from "./src/routes/usuarios.routes.js";
// app.use("/api/usuarios", usuariosRoutes);
// ==============================
// 💾 Conexión a MongoDB
// ==============================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado correctamente a la base de datos MongoDB"))
  .catch((error) => console.error("❌ Error al conectar con MongoDB:", error));
// ==============================
// 🟢 Inicializar el servidor
// ==============================
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
});
