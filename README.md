# 🛍️ Sistema de Gestión de Productos

Una aplicación web completa para la gestión de productos con frontend y backend, desarrollada con **Fastify**, **PostgreSQL** y **Docker** según los requisitos del curso.

## 🚀 Características

- ✅ **API REST** con rutas específicas: POST /productos, GET /productos, DELETE /productos/:id
- � **Formulario simple** para agregar productos (nombre y precio)
- 📊 **Tabla** para visualizar y eliminar productos
- 🐳 **Dockerización completa** con Docker Compose
- �️ **PostgreSQL** con migraciones
- ⚡ **Fetch API** para consumir la API REST
- 🔒 **Validación** de datos en backend

## 🏗️ Arquitectura

```
📦 registroUsuarios/
├── 🐳 docker-compose.yml     # Orquestación de servicios
├── 📋 package.json           # Scripts principales
├── 📖 README.md             # Este archivo
├── 
├── 🗄️ database/
│   └── init.sql             # Script de inicialización de BD
├── 
├── 🖥️ backend/              # API con Fastify
│   ├── 🐳 Dockerfile
│   ├── 📋 package.json
│   └── 🚀 server.js         # Servidor principal
├── 
└── 🎨 frontend/             # Interfaz web
    ├── 🐳 Dockerfile
    ├── 🌐 index.html
    ├── 🎨 styles.css
    ├── ⚡ script.js
    └── ⚙️ nginx.conf
```

## 🚀 Inicio Rápido

### Prerrequisitos

- 🐳 **Docker** y **Docker Compose** instalados
- 🖥️ **Git** (opcional, para clonar el proyecto)

### 1. Clonar o descargar el proyecto

```bash
git clone <repository-url>
cd registroUsuarios
```

### 2. Ejecutar la aplicación

```bash
# Construir e iniciar todos los servicios
npm run dev

# O directamente con docker-compose
docker-compose up --build
```

### 3. Acceder a la aplicación

- 🌐 **Frontend**: http://localhost:8080
- 🔧 **API Backend**: http://localhost:3000
- 🗄️ **PostgreSQL**: localhost:5432

**Nota:** El frontend también se puede servir con Live Server si prefieres no usar Docker para el frontend.

### 4. Detener la aplicación

```bash
# Detener servicios
npm run stop

# Limpiar completamente (elimina volúmenes)
npm run clean
```

## 📚 API Endpoints (Según Requisitos)

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/productos` | Crear nuevo producto |
| `GET` | `/productos` | Obtener todos los productos |
| `DELETE` | `/productos/:id` | Eliminar producto |

### Ejemplo de producto

```json
{
  "nombre": "Laptop HP Pavilion",
  "precio": 899.99
}
```

## 🔧 Desarrollo

### Estructura de base de datos

```sql
productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### Variables de entorno

El sistema utiliza las siguientes variables de entorno configuradas en `docker-compose.yml`:

```env
DB_HOST=database
DB_PORT=5432
DB_NAME=productos_db
DB_USER=admin
DB_PASSWORD=admin123
NODE_ENV=development
```

### Logs y debugging

```bash
# Ver logs de todos los servicios
docker-compose logs

# Ver logs específicos
docker-compose logs backend
docker-compose logs frontend
docker-compose logs database

# Seguir logs en tiempo real
docker-compose logs -f
```

## 🛠️ Tecnologías utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Fastify** - Framework web rápido y eficiente
- **PostgreSQL** - Base de datos relacional
- **Docker** - Containerización

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos modernos con variables CSS
- **JavaScript (ES6+)** - Funcionalidad interactiva
- **Nginx** - Servidor web para producción

### DevOps
- **Docker Compose** - Orquestación de servicios
- **Git** - Control de versiones

## 🎨 Características de la interfaz

- 🎨 **Diseño moderno** con gradientes y sombras
- 📱 **Responsive design** para todos los dispositivos
- 🔍 **Búsqueda en tiempo real** con debounce
- 📊 **Múltiples opciones de ordenamiento**
- ✅ **Notificaciones toast** para feedback
- ⚡ **Validación en tiempo real**
- 🎯 **Estados de carga** y manejo de errores
- 🔄 **Confirmaciones** para acciones destructivas

## 🚨 Troubleshooting

### Problemas comunes

1. **Puerto ocupado**
   ```bash
   # Cambiar puertos en docker-compose.yml si es necesario
   ports:
     - "8081:80"  # Frontend
     - "3001:3000"  # Backend
   ```

2. **Base de datos no se conecta**
   ```bash
   # Verificar que PostgreSQL esté funcionando
   docker-compose logs database
   ```

3. **Frontend no carga**
   ```bash
   # Verificar logs de nginx
   docker-compose logs frontend
   ```

### Reiniciar desde cero

```bash
# Eliminar todo y empezar de nuevo
docker-compose down -v --remove-orphans
docker-compose up --build
```

## 🔐 Seguridad

- Validación de datos en backend con esquemas JSON
- Escape de HTML en frontend para prevenir XSS
- Headers de seguridad en nginx
- Variables de entorno para configuración sensible

## 📈 Próximas mejoras

- [ ] Autenticación de usuarios
- [ ] Paginación de productos
- [ ] Subida de imágenes
- [ ] Categorías de productos
- [ ] API de estadísticas
- [ ] Tests automatizados
- [ ] CI/CD pipeline

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 👨‍💻 Autor

**Curso de Desarrollo Web**

---

¡Gracias por usar el Sistema de Gestión de Productos! 🎉