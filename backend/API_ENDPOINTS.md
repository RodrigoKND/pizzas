# API Endpoints - Especificación Detallada

## Base URL
```
http://localhost:8000
```

## Respuestas

### Éxito (200-201)
```json
{
  "data": [...] // o un objeto
}
```

### Error
```json
{
  "error": "Mensaje de error"
}
```

---

## 1. PRODUCTOS

### GET /productos
Obtener todos los productos

**Respuesta (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "menu_id": "uuid",
      "categoria_id": "uuid",
      "nombre": "Pizza Margarita",
      "descripcion": "Pizza tradicional",
      "caracteristicas": "Vegetariana",
      "imagen_url": "https://...",
      "tipo_producto": "PIZZA",
      "publicado_por": "uuid",
      "creado_en": "2024-01-01T12:00:00Z"
    }
  ]
}
```

### GET /productos/:id
Obtener producto específico

**Parámetros:**
- `id` (path, requerido): ID del producto

**Respuesta (200):**
```json
{
  "data": [{ ... }]
}
```

### GET /productos/categoria/:categoriaId
Obtener productos por categoría

**Parámetros:**
- `categoriaId` (path, requerido): ID de la categoría

### GET /productos/menu/:menuId
Obtener productos por menú

**Parámetros:**
- `menuId` (path, requerido): ID del menú

### POST /productos
Crear nuevo producto

**Body:**
```json
{
  "nombre": "Pizza Hawaiana",
  "descripcion": "Pizza con piña y jamón",
  "caracteristicas": "Con carnes",
  "imagen_url": "https://...",
  "tipo_producto": "PIZZA",
  "menu_id": "uuid",
  "categoria_id": "uuid",
  "publicado_por": "uuid"
}
```

**Respuesta (201):**
```json
{
  "data": [{ ... }]
}
```

### PATCH /productos/:id
Actualizar producto

**Parámetros:**
- `id` (path, requerido): ID del producto

**Body:** (todos los campos opcionales)
```json
{
  "nombre": "Nuevo nombre",
  "descripcion": "Nueva descripción",
  "caracteristicas": "Nuevas características",
  "imagen_url": "https://...",
  "tipo_producto": "PIZZA"
}
```

### DELETE /productos/:id
Eliminar producto

**Parámetros:**
- `id` (path, requerido): ID del producto

**Respuesta (200):**
```json
{
  "message": "Producto eliminado exitosamente"
}
```

---

## 2. USUARIOS

### GET /usuarios
Obtener todos los usuarios

**Respuesta (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "nombre": "Juan Pérez",
      "email": "juan@example.com",
      "rol": "CLIENTE",
      "creado_en": "2024-01-01T12:00:00Z"
    }
  ]
}
```

### GET /usuarios/:id
Obtener usuario específico

**Parámetros:**
- `id` (path, requerido): ID del usuario

### POST /usuarios
Crear nuevo usuario

**Body:**
```json
{
  "nombre": "Carlos García",
  "email": "carlos@example.com",
  "password": "password123",
  "rol": "CLIENTE"
}
```

**Respuesta (201):**
```json
{
  "data": [{ ... }]
}
```

### POST /usuarios/login
Autenticar usuario

**Body:**
```json
{
  "email": "r@gmail.com",
  "password": "12345678"
}
```

**Respuesta (200):**
```json
{
  "data": {
    "id": "uuid",
    "nombre": "Rodrigo",
    "email": "r@gmail.com",
    "rol": "ADMIN",
    "creado_en": "2024-01-01T12:00:00Z"
  }
}
```

### PATCH /usuarios/:id
Actualizar usuario

**Parámetros:**
- `id` (path, requerido): ID del usuario

**Body:**
```json
{
  "nombre": "Nuevo nombre",
  "email": "nuevo@example.com",
  "rol": "ADMIN"
}
```

### DELETE /usuarios/:id
Eliminar usuario

---

## 3. MENÚ

### GET /menu
Obtener todos los menús

**Respuesta (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "nombre": "Menú Principal",
      "descripcion": "Menú principal de pizzas",
      "activo": true
    }
  ]
}
```

### GET /menu/:id
Obtener menú específico

### GET /menu/activo
Obtener menús activos

### POST /menu
Crear nuevo menú

**Body:**
```json
{
  "nombre": "Menú Especial",
  "descripcion": "Menú especial del mes",
  "activo": true
}
```

### PATCH /menu/:id
Actualizar menú

**Body:**
```json
{
  "nombre": "Nuevo nombre",
  "descripcion": "Nueva descripción",
  "activo": false
}
```

### DELETE /menu/:id
Eliminar menú

---

## 4. CATEGORÍAS

### GET /categorias
Obtener todas las categorías

**Respuesta (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "nombre": "Pizzas Clásicas",
      "visible_navbar": true
    }
  ]
}
```

### GET /categorias/navbar
Obtener categorías visibles en navbar

### GET /categorias/:id
Obtener categoría específica

### POST /categorias
Crear nueva categoría

**Body:**
```json
{
  "nombre": "Pizzas Mexicanas",
  "visible_navbar": true
}
```

### PATCH /categorias/:id
Actualizar categoría

**Body:**
```json
{
  "nombre": "Nuevo nombre",
  "visible_navbar": false
}
```

### DELETE /categorias/:id
Eliminar categoría

---

## 5. CONTACTO

### GET /contactos
Obtener todos los mensajes de contacto

**Respuesta (200):**
```json
{
  "data": [
    {
      "id": "uuid",
      "nombre_completo": "Juan García",
      "email": "juan@example.com",
      "mensaje": "Quiero hacer una consulta...",
      "fecha_envio": "2024-01-01T12:00:00Z"
    }
  ]
}
```

### GET /contactos/:id
Obtener mensaje específico

### POST /contactos
Crear nuevo mensaje de contacto

**Body:**
```json
{
  "nombre_completo": "María López",
  "email": "maria@example.com",
  "mensaje": "Me gustaría saber más sobre..."
}
```

**Respuesta (201):**
```json
{
  "data": [{ ... }]
}
```

### DELETE /contactos/:id
Eliminar mensaje de contacto

---

## 6. HEALTH CHECK

### GET /health
Estado del servidor

**Respuesta (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

---

## Códigos de Estado HTTP

- **200** - OK
- **201** - Creado
- **400** - Solicitud inválida
- **404** - No encontrado
- **500** - Error interno del servidor

---

## Ejemplos con cURL

### Crear un producto
```bash
curl -X POST http://localhost:8000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Pizza Margarita",
    "descripcion": "Pizza clásica",
    "caracteristicas": "Vegetariana",
    "imagen_url": "https://example.com/img.jpg",
    "tipo_producto": "PIZZA",
    "menu_id": "uuid",
    "categoria_id": "uuid",
    "publicado_por": "uuid"
  }'
```

### Login
```bash
curl -X POST http://localhost:8000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "r@gmail.com",
    "password": "12345678"
  }'
```

### Obtener todos los productos
```bash
curl http://localhost:8000/productos
```

### Contacto
```bash
curl -X POST http://localhost:8000/contactos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre_completo": "Juan Pérez",
    "email": "juan@example.com",
    "mensaje": "Mensaje de contacto"
  }'
```
