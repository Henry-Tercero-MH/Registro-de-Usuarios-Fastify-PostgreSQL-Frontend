const fastify = require('fastify')({ 
  logger: true 
});

fastify.register(require('@fastify/cors'), {
  origin: true, // Permite cualquier origen (solo para desarrollo)
  credentials: true
});

// Configuración de PostgreSQL
fastify.register(require('@fastify/postgres'), {
  connectionString: `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`
});

// Esquemas de validación
const productSchema = {
  type: 'object',
  required: ['nombre', 'precio'],
  properties: {
    nombre: { type: 'string', minLength: 1 },
    descripcion: { type: 'string' },
    precio: { type: 'number', minimum: 0 },
    stock: { type: 'integer', minimum: 0 }
  }
};

const updateProductSchema = {
  type: 'object',
  properties: {
    nombre: { type: 'string', minLength: 1 },
    descripcion: { type: 'string' },
    precio: { type: 'number', minimum: 0 },
    stock: { type: 'integer', minimum: 0 }
  }
};

// Rutas de la API

// Obtener todos los productos
fastify.get('/productos', async (request, reply) => {
  try {
    const client = await fastify.pg.connect();
    const { rows } = await client.query('SELECT * FROM productos ORDER BY id DESC');
    client.release();
    
    return { 
      success: true, 
      data: rows 
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error al obtener productos' 
    });
  }
});

// Obtener un producto por ID
fastify.get('/productos/:id', async (request, reply) => {
  try {
    const { id } = request.params;
    const client = await fastify.pg.connect();
    const { rows } = await client.query('SELECT * FROM productos WHERE id = $1', [id]);
    client.release();
    
    if (rows.length === 0) {
      return reply.status(404).send({ 
        success: false, 
        error: 'Producto no encontrado' 
      });
    }
    
    return { 
      success: true, 
      data: rows[0] 
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error al obtener producto' 
    });
  }
});

// Crear un nuevo producto
fastify.post('/productos', {
  schema: {
    body: productSchema
  }
}, async (request, reply) => {
  try {
    const { nombre, descripcion = '', precio, stock = 0 } = request.body;
    const client = await fastify.pg.connect();
    
    const { rows } = await client.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, fecha_creacion) VALUES ($1, $2, $3, $4, NOW()) RETURNING *',
      [nombre, descripcion, precio, stock]
    );
    
    client.release();
    
    reply.status(201).send({ 
      success: true, 
      data: rows[0] 
    });
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error al crear producto' 
    });
  }
});

// Actualizar un producto
fastify.put('/productos/:id', {
  schema: {
    body: updateProductSchema
  }
}, async (request, reply) => {
  try {
    const { id } = request.params;
    const updateFields = request.body;
    
    // Construir query dinámicamente
    const fields = Object.keys(updateFields);
    const values = Object.values(updateFields);
    
    if (fields.length === 0) {
      return reply.status(400).send({ 
        success: false, 
        error: 'No se proporcionaron campos para actualizar' 
      });
    }
    
    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ');
    const query = `UPDATE productos SET ${setClause}, fecha_actualizacion = NOW() WHERE id = $1 RETURNING *`;
    
    const client = await fastify.pg.connect();
    const { rows } = await client.query(query, [id, ...values]);
    client.release();
    
    if (rows.length === 0) {
      return reply.status(404).send({ 
        success: false, 
        error: 'Producto no encontrado' 
      });
    }
    
    return { 
      success: true, 
      data: rows[0] 
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error al actualizar producto' 
    });
  }
});

// Eliminar un producto
fastify.delete('/productos/:id', async (request, reply) => {
  try {
    const { id } = request.params;
    const client = await fastify.pg.connect();
    
    const { rows } = await client.query('DELETE FROM productos WHERE id = $1 RETURNING *', [id]);
    client.release();
    
    if (rows.length === 0) {
      return reply.status(404).send({ 
        success: false, 
        error: 'Producto no encontrado' 
      });
    }
    
    return { 
      success: true, 
      message: 'Producto eliminado correctamente',
      data: rows[0] 
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error al eliminar producto' 
    });
  }
});

// Ruta de salud de la API
fastify.get('/api/health', async (request, reply) => {
  try {
    const client = await fastify.pg.connect();
    await client.query('SELECT 1');
    client.release();
    
    return { 
      success: true, 
      message: 'API y base de datos funcionando correctamente',
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({ 
      success: false, 
      error: 'Error de conexión con la base de datos' 
    });
  }
});

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ 
      port: 3000, 
      host: '0.0.0.0' 
    });
    fastify.log.info('Servidor iniciado en http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();