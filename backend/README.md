# API Pizzería

API funcional y bien estructurada para una pizzería.

## Requisitos

- Node.js (recomendado v18+)
- MySQL 8.0+
- pnpm

## Instalación

1. Clona el repositorio
2. Copia `.env.example` a `.env` y configura las variables:
   ```bash
   cp .env.example .env
   ```
3. Instala las dependencias:
   ```bash
   pnpm install
   ```
4. Importa la estructura de la base de datos (archivo SQL proporcionado)

## Scripts

### Desarrollo
```bash
pnpm run dev
```

### Producción
```bash
pnpm run start
```

## Estructura del Proyecto

```
src/
├── config/          # Configuración de la aplicación
├── controllers/     # Controladores (manejo de requests/responses)
├── models/          # Modelos de datos (acceso a BD)
├── routes/          # Rutas de API
├── services/        # Lógica de negocio
├── types/           # Tipos y interfaces TypeScript
└── utils/           # Utilidades
```

## Endpoints de la API

### Productos (Pizzas, Bebidas, etc)
- `GET /productos` - Obtener todos los productos
- `GET /productos/:id` - Obtener producto por ID
- `GET /productos/categoria/:categoriaId` - Obtener productos por categoría
- `GET /productos/menu/:menuId` - Obtener productos por menú
- `POST /productos` - Crear nuevo producto
- `PATCH /productos/:id` - Actualizar producto
- `DELETE /productos/:id` - Eliminar producto

### Usuarios
- `GET /usuarios` - Obtener todos los usuarios
- `GET /usuarios/:id` - Obtener usuario por ID
- `POST /usuarios` - Crear nuevo usuario
- `POST /usuarios/login` - Autenticar usuario
- `PATCH /usuarios/:id` - Actualizar usuario
- `DELETE /usuarios/:id` - Eliminar usuario

### Menú
- `GET /menu` - Obtener todos los menús
- `GET /menu/:id` - Obtener menú por ID
- `GET /menu/activo` - Obtener menús activos
- `POST /menu` - Crear nuevo menú
- `PATCH /menu/:id` - Actualizar menú
- `DELETE /menu/:id` - Eliminar menú

### Categorías
- `GET /categorias` - Obtener todas las categorías
- `GET /categorias/navbar` - Obtener categorías visibles en navbar
- `GET /categorias/:id` - Obtener categoría por ID
- `POST /categorias` - Crear nueva categoría
- `PATCH /categorias/:id` - Actualizar categoría
- `DELETE /categorias/:id` - Eliminar categoría

### Contacto
- `GET /contactos` - Obtener todos los mensajes
- `GET /contactos/:id` - Obtener mensaje por ID
- `POST /contactos` - Crear nuevo mensaje de contacto
- `DELETE /contactos/:id` - Eliminar mensaje

### Health Check
- `GET /health` - Estado del servidor

## Ejemplo de Uso

### Crear un producto
```bash
curl -X POST http://localhost:8000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Pizza Margarita",
    "descripcion": "Pizza clásica con tomate y queso",
    "caracteristicas": "Grande, lista para servir",
    "imagen_url": "https://...",
    "tipo_producto": "PIZZA",
    "menu_id": "uuid-menu",
    "categoria_id": "uuid-categoria",
    "publicado_por": "uuid-usuario"
  }'
```

### Autenticar usuario
```bash
curl -X POST http://localhost:8000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "r@gmail.com",
    "password": "12345678"
  }'
```

## Estructura de BD

La base de datos incluye las siguientes tablas:
- `usuarios` - Almacena información de usuarios
- `menu` - Menús disponibles
- `categorias` - Categorías de productos
- `productos` - Productos (pizzas, bebidas, etc)
- `tamanos` - Tamaños disponibles
- `producto_tamanos` - Relación de productos con tamaños y precios
- `contacto` - Mensajes de contacto

## Notas Importantes

- Las contraseñas se almacenan en texto plano. Para producción, usar bcrypt u otro algoritmo de hash.
- Implementar autenticación JWT para las rutas protegidas.
- Validar todos los inputs del cliente.
- Usar CORS si el frontend está en otro dominio.

## Autor

Proyecto API Pizzería
