import Fastify from 'fastify';
import cors from '@fastify/cors';
import { prisma } from './database.js';
import { authPlugin } from './plugins/auth.js';
import { authRoutes } from './routes/auth.js';
import linkRoutes from './routes/link.js';
import userRoutes from './routes/user.js';
import tagsRoute from './routes/tags.js';
import type { FastifyError } from 'fastify';

// 1. Initialize Fastify with structured pino logger
const fastify = Fastify({
  logger: process.env.NODE_ENV === 'test' ? false : {
    level: process.env.LOG_LEVEL || 'info',
  },
  // Set a reasonable body limit (1MB default) to prevent Payload Too Large DoS attacks
  bodyLimit: 1048576,
});

// 2. Register Cross-Origin Resource Sharing (CORS) for Frontend Integration
await fastify.register(cors, {
  // handle production vs development defaults safely
  origin: process.env.NODE_ENV === 'production' 
    ? (process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : false)
    : '*', 
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
});

// 3. Register Core Plugins
await fastify.register(authPlugin);

// 4. Register API Route Modules
await fastify.register(authRoutes, { prefix: '/api/auth' });
await fastify.register(linkRoutes, { prefix: '/api/links' });
await fastify.register(userRoutes, { prefix: '/api/users' });
await fastify.register(tagsRoute, { prefix: '/api/tags' });

// 5. Basic Infrastructure Health Check Endpoint
fastify.get('/health', async (request, reply) => {
  return reply.status(200).send({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 6. Non-Production DB Diagnostic Endpoint
if (process.env.NODE_ENV !== 'production') {
  fastify.get('/test-db', async (request, reply) => {
    try {
      const userCount = await prisma.user.count();
      // FIXED: Removed redundant return-awaiting sequence
      return reply.status(200).send({ 
        success: true, 
        message: 'Successfully connected to PostgreSQL via Prisma 7!', 
        data: { activeUsersInDb: userCount } 
      });
    } catch (error) {
      fastify.log.error(error);
      return reply.status(500).send({ 
        success: false, 
        error: 'Database connection failed.' 
      });
    }
  });
}

// 7. Global Centralized Error Handler
fastify.setErrorHandler((error: FastifyError, request, reply) => {
  request.log.error(error);

  // Fastify Schema Validation Error
  if (error.validation) {
    return reply.status(400).send({
      success: false,
      message: 'Validation error: Invalid request format.',
      errors: error.validation,
    });
  }

  // Fallback Internal Server Error
  return reply.status(error.statusCode || 500).send({
    success: false,
    message: error.statusCode ? error.message : 'Internal Server Error',
  });
});

// 8. Graceful Shutdown Signal Listener
const closeGracefully = async (signal: string) => {
  fastify.log.info(`Received signal ${signal}. Starting graceful shutdown...`);
  
  try {
    await fastify.close();
    fastify.log.info('Fastify HTTP server closed.');
    
    await prisma.$disconnect();
    fastify.log.info('Prisma PostgreSQL connection disconnected cleanly.');
    
    process.exit(0);
  } catch (err) {
    fastify.log.error({ err }, 'Error occurred during graceful shutdown');
    process.exit(1);
  }
};

process.on('SIGINT', () => closeGracefully('SIGINT'));
process.on('SIGTERM', () => closeGracefully('SIGTERM'));

// 9. Boot Up Server Listener
const start = async () => {
  try {
    const port = Number(process.env.PORT) || 5000;
    const host = process.env.HOST || '0.0.0.0';
    
    await fastify.listen({ port, host });
    fastify.log.info(`🚀 Dev Resource Hub API Engine running at http://${host}:${port}`);
  } catch (err) {
    fastify.log.error(err);
    await prisma.$disconnect();
    process.exit(1);
  }
};

// FIXED: Condition ensures app loads natively, but won't trigger network binds inside testing suits
if (process.env.NODE_ENV !== 'test') {
  await start();
}

// Export the instance for automated integration testing engines
export { fastify };