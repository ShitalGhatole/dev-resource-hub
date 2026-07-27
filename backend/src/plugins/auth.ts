import type { FastifyInstance, FastifyPluginOptions, FastifyReply, FastifyRequest } from 'fastify';
import fastifyJwt from '@fastify/jwt';
import fp from 'fastify-plugin';

// 1. Declare JWT User payload types globally across Fastify
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { userId: number; role: string };
    user: { userId: number; role: string };
  }
}

// 2. Extend FastifyInstance with our route guard methods
declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void | FastifyReply>;
    requireAdmin: (request: FastifyRequest, reply: FastifyReply) => Promise<void | FastifyReply>;
  }
}

async function authPluginRaw(fastify: FastifyInstance, options: FastifyPluginOptions) {
  const jwtSecret = process.env.JWT_SECRET;

  // Security Guard: Fail fast in production if JWT secret is missing
  if (!jwtSecret && process.env.NODE_ENV === 'production') {
    throw new Error('FATAL SECURITY ERROR: JWT_SECRET environment variable is missing in production mode.');
  }

  // Register modern JWT engine with explicit expiration policy
  await fastify.register(fastifyJwt, {
    secret: jwtSecret || 'super-secret-development-key-change-me-in-production',
    sign: {
      expiresIn: '7d', // Default token lifespan: 7 days
    },
  });

  // Regular user authentication gate
  fastify.decorate('authenticate', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      request.log.error(err);
      // 🟢 RETURN ensures JS exits the function immediately after replying
      return reply.status(401).send({ 
        success: false, 
        message: 'Unauthorized access. Missing or invalid security token.' 
      });
    }
  });

  // Super User (Admin) authentication gate
  fastify.decorate('requireAdmin', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await request.jwtVerify();
      
      // Strongly typed request.user check
      if (request.user.role !== 'ADMIN') {
        // 🟢 RETURN halts execution right here if user is not an admin!
        return reply.status(403).send({
          success: false,
          message: 'Forbidden. This action requires elevated administrator privileges.'
        });
      }
    } catch (err) {
      request.log.error(err);
      // 🟢 RETURN prevents fall-through headers error
      return reply.status(401).send({ 
        success: false, 
        message: 'Unauthorized access. Authentication failed.' 
      });
    }
  });
}

export const authPlugin = fp(authPluginRaw);