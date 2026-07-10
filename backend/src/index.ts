console.log('Fastify Hot Reload Active! Connecting to DB...');
import Fastify from 'fastify';
import { prisma } from './database.js';

const fastify = Fastify({
  logger: true // Gives us clean, detailed network requests in our terminal
});

// A basic health route
fastify.get('/health', async (request, reply) => {
  return { status: 'OK', message: 'Fastify server is alive!' };
});

// A data test route that queries PostgreSQL through our Prisma 7 Client
fastify.get('/test-db', async (request, reply) => {
  try {
    // This will hit the Postgres container and count users (returns 0 for now)
    const userCount = await prisma.user.count();
    return { 
      success: true, 
      message: 'Successfully connected to PostgreSQL via Prisma 7!', 
      data: { activeUsersInDb: userCount } 
    };
  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ success: false, error: 'Database connection failed' });
  }
});

const start = async () => {
  try {
    // PORT is provided by our docker-compose environment variables (5000)
    const port = Number(process.env.PORT) || 5000;
    
    // CRITICAL: host must be '0.0.0.0' so the container accepts connections outside itself
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Fastify backend engine live on http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();