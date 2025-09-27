# 📋 Instrucciones de Entrega - Proyecto de Gestión de Productos

## ✅ Cumplimiento de Requisitos

### Backend (Fastify) ✅
- ✅ API REST con rutas específicas:
  - **POST /productos** - Crear producto
  - **GET /productos** - Obtener todos los productos  
  - **DELETE /productos/:id** - Eliminar producto por ID
- ✅ Conexión a PostgreSQL usando migraciones (archivo `database/init.sql`)
- ✅ Validación de datos con esquemas JSON

### Frontend (HTML + JS) ✅
- ✅ Formulario para agregar productos con **nombre** y **precio**
- ✅ Tabla para visualizar productos
- ✅ Funcionalidad para eliminar productos desde la tabla
- ✅ Uso de **fetch()** para consumir la API REST

### Infraestructura ✅
- ✅ Dockerización completa con **Docker Compose**
- ✅ Base de datos PostgreSQL dockerizada
- ✅ Backend dockerizado
- ✅ Frontend dockerizado (también compatible con Live Server)

## 📁 Estructura del Repositorio

```
registroUsuarios/
├── 📁 frontend/           # Carpeta frontend
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── Dockerfile
│   └── nginx.conf
├── 📁 backend/            # Carpeta backend
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── 📁 database/
│   └── init.sql          # Migraciones
├── 🐳 docker-compose.yml  # Orquestación completa
├── ⚙️ .env.example        # Variables de entorno
├── 📖 README.md           # Instrucciones principales
└── 📋 ENTREGA.md          # Este archivo
```

## 🚀 Instrucciones de Ejecución

### Opción 1: Docker Compose (Recomendado)
```bash
# 1. Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd registroUsuarios

# 2. Ejecutar con Docker Compose
npm run dev
# O directamente: docker-compose up --build

# 3. Acceder a la aplicación
# Frontend: http://localhost:8080
# API: http://localhost:3000
```

### Opción 2: Live Server para Frontend
```bash
# 1. Ejecutar solo backend y base de datos
docker-compose up database backend

# 2. Servir frontend con Live Server
# Abrir frontend/index.html con Live Server en VS Code
```

## 🧪 Pruebas de Funcionalidad

### 1. Crear Producto
- Abrir http://localhost:8080
- Llenar formulario con nombre y precio
- Hacer clic en "Agregar Producto"
- ✅ Producto debe aparecer en la tabla

### 2. Visualizar Productos
- La tabla muestra: ID, Nombre, Precio, Fecha, Acciones
- ✅ Los productos se cargan automáticamente al abrir la página

### 3. Eliminar Producto
- Hacer clic en "🗑️ Eliminar" en cualquier fila
- Confirmar eliminación en el modal
- ✅ Producto desaparece de la tabla

## 🔧 API Endpoints

### POST /productos
```javascript
// Request
{
  "nombre": "Laptop HP",
  "precio": 899.99
}

// Response
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Laptop HP", 
    "precio": 899.99,
    "fecha_creacion": "2025-09-24T..."
  }
}
```

### GET /productos
```javascript
// Response
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Laptop HP",
      "precio": 899.99,
      "fecha_creacion": "2025-09-24T..."
    }
  ]
}
```

### DELETE /productos/:id
```javascript
// Response
{
  "success": true,
  "message": "Producto eliminado correctamente",
  "data": { /* producto eliminado */ }
}
```

## 📹 Contenido del Video (5 min máx)

1. **Demostración de funcionamiento** (2-3 min)
   - Ejecutar `docker-compose up --build`
   - Abrir http://localhost:8080
   - Agregar 2-3 productos
   - Eliminar un producto
   - Mostrar la tabla actualizada

2. **Revisión del código** (1-2 min)
   - Mostrar estructura de carpetas
   - Backend: endpoints en `server.js`
   - Frontend: uso de fetch() en `script.js`
   - Base de datos: migraciones en `init.sql`

3. **Docker y arquitectura** (1 min)
   - Mostrar `docker-compose.yml`
   - Explicar servicios: database, backend, frontend
   - Mostrar contenedores corriendo

## 📝 Notas Técnicas

- **Framework Backend**: Fastify v4 con plugins oficiales
- **Base de Datos**: PostgreSQL 15 con migraciones automáticas
- **Frontend**: HTML5 + CSS3 + JavaScript Vanilla (ES6+)
- **Containerización**: Docker + Docker Compose
- **Validación**: Esquemas JSON en backend, validación HTML en frontend

## ✨ Características Adicionales Implementadas

- Notificaciones toast para feedback del usuario
- Validación de datos en frontend y backend
- Diseño responsive para móviles
- Estados de carga y manejo de errores
- Confirmación modal para eliminaciones
- Formato de moneda automático

---

**Proyecto desarrollado para el Curso de Desarrollo Web**  
**Fecha**: Septiembre 2025