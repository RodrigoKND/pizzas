import { db } from "@/services/database";
import express from "express";
import RouterPizza from "@/routes/pizza/pizza";
import RouterMenu from "@/routes/menu/menu";
import RouterCategorias from "@/routes/categorias/categorias";
import RouterUsuarios from "@/routes/usuarios/usuarios";
import RouterContacto from "@/routes/contacto/contacto";
import { corsMiddleware } from "@/middlewares/corsMiddleware";
import { requestLogger } from "@/middlewares/requestLogger";
import { errorHandler } from "@/middlewares/errorHandler";

const server = express();

// Middlewares globales
server.use(corsMiddleware);
server.use(requestLogger);
server.use(express.json());

// Rutas
server.use(RouterPizza);
server.use(RouterMenu);
server.use(RouterCategorias);
server.use(RouterUsuarios);
server.use(RouterContacto);

// Health check
server.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Manejo de errores (debe ir al final)
server.use(errorHandler);

// 404 - Ruta no encontrada
server.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 8000;

server.listen(PORT, async () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  try {
    await db.open();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Error connecting to database:', error);
    process.exit(1);
  }
});

