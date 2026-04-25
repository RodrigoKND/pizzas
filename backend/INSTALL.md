# Guía de Instalación y Configuración

## Paso 1: Requisitos Previos

Asegúrate de tener instalados:
- **Node.js** v18+ [descargar](https://nodejs.org)
- **pnpm** (gestor de paquetes) [descargar](https://pnpm.io)
- **MySQL** 8.0+ [descargar](https://www.mysql.com)

### Verificar instalación:
```bash
node --version
pnpm --version
mysql --version
```

## Paso 2: Configurar Base de Datos

1. **Crear la base de datos** ejecutando el SQL proporcionado:
```bash
mysql -u root -p < database.sql
```

O si prefieres ejecutarlo manualmente en MySQL Workbench:
```sql
USE pizzeria;
-- Ejecutar el contenido del archivo database.sql
```

2. **Cargar datos iniciales** (opcional):
```bash
mysql -u root -p pizzeria < SQL_DATA.sql
```

## Paso 3: Configurar Variables de Entorno

1. Navega a la carpeta del proyecto:
```bash
cd backend
```

2. Copiar el archivo de ejemplo:
```bash
cp .env.example .env
```

3. Edita el archivo `.env` con tus credenciales de MySQL:
```env
DATABASE_USER=tu_usuario
DATABASE_PASSWORD=tu_contraseña
DATABASE_HOST=localhost
DATABASE_NAME=pizzeria
DATABASE_PORT=3306
PORT=8000
NODE_ENV=development
```

## Paso 4: Instalar Dependencias

```bash
pnpm install
```

## Paso 5: Iniciar el Servidor

### Modo Desarrollo (con auto-reload)
```bash
pnpm run dev
```

### Modo Producción
```bash
pnpm run start
```

El servidor estará disponible en: **http://localhost:8000**

## Verificación

Una vez iniciado el servidor, verifica que esté funcionando:

```bash
curl http://localhost:8000/health
```

Deberías recibir:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Pruebas de ejemplo

### 1. Ver si el servidor está en línea
```bash
curl http://localhost:8000/health
```

### 2. Obtener todos los usuarios
```bash
curl http://localhost:8000/usuarios
```

### 3. Obtener todos los productos
```bash
curl http://localhost:8000/productos
```

### 4. Crear un contacto
```bash
curl -X POST http://localhost:8000/contactos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre_completo": "Test User",
    "email": "test@example.com",
    "mensaje": "Mensaje de prueba"
  }'
```

## Solución de Problemas

### Error: "Cannot find module"
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Error de conexión a Base de Datos
- Verifica que MySQL esté corriendo
- Comprueba las credenciales en `.env`
- Asegúrate que la base de datos "pizzeria" existe

### Puerto ya en uso
Cambia el puerto en `.env`:
```env
PORT=3001
```

### Permiso denegado en archivos
```bash
chmod -R 755 src/
```

## Estructura de Carpetas Final

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── categorias/
│   │   ├── contacto/
│   │   ├── menu/
│   │   ├── pizzas/
│   │   └── usuarios/
│   ├── middlewares/
│   │   ├── corsMiddleware.ts
│   │   ├── errorHandler.ts
│   │   └── requestLogger.ts
│   ├── models/
│   │   ├── categorias/
│   │   ├── contacto/
│   │   ├── menu/
│   │   ├── pizzas/
│   │   └── usuarios/
│   ├── routes/
│   │   ├── categorias/
│   │   ├── contacto/
│   │   ├── menu/
│   │   ├── pizza/
│   │   └── usuarios/
│   ├── services/
│   │   ├── categorias/
│   │   ├── contacto/
│   │   ├── database/
│   │   ├── menu/
│   │   ├── pizzas/
│   │   └── usuarios/
│   ├── types/
│   │   ├── categorias.ts
│   │   ├── contacto.ts
│   │   ├── database.ts
│   │   ├── menu.ts
│   │   ├── pizzas.ts
│   │   └── usuarios.ts
│   └── utils/
│       ├── fields.ts
│       └── generateId.ts
├── .env
├── .env.example
├── .gitignore
├── API_ENDPOINTS.md
├── INSTALL.md
├── index.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── SQL_DATA.sql
└── tsconfig.json
```

## Próximos Pasos

1. Implementar autenticación JWT
2. Agregar validación más robusta de inputs
3. Usar bcrypt para hashear contraseñas
4. Implementar tests unitarios
5. Agregar logging más detallado
6. Configurar CI/CD con GitHub Actions
7. Documentación con Swagger/OpenAPI

## Soporte

Para preguntas o problemas:
- Revisar los logs en la consola
- Verificar la documentación en `API_ENDPOINTS.md`
- Confirmar la configuración correcta en `.env`
