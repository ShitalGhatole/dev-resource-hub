import type {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyReply,
  FastifyRequest,
} from 'fastify';
import fastifyJwt from '@fastify/jwt';
import fp from 'fastify-plugin';
import { prisma } from '../database.js';

// Declare JWT User payload types globally across Fastify
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { userId: number; role: string };
    user: { userId: number; role: string };
  }
}

// Extend FastifyInstance with our route guard methods
declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void | FastifyReply>;

    requireSuperAdmin: (
      request: FastifyRequest,
      reply: FastifyReply
    ) => Promise<void | FastifyReply>;
  }
}

async function authPluginRaw(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  const jwtSecret = process.env.JWT_SECRET;

  // Fail fast in production if JWT secret is missing
  if (!jwtSecret && process.env.NODE_ENV === 'production') {
    throw new Error(
      'FATAL SECURITY ERROR: JWT_SECRET environment variable is missing in production mode.'
    );
  }

  await fastify.register(fastifyJwt, {
    secret: jwtSecret || 'super-secret-development-key-change-me-in-production',
    sign: {
      expiresIn: '7d',
    },
  });

  // Authenticate users and verify their current account status
  fastify.decorate('authenticate', async (request, reply) => {
    try {
      await request.jwtVerify();
    } catch {
      return reply.status(401).send({
        success: false,
        message: 'Unauthorized access. Missing or invalid security token.',
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: request.user.userId,
      },
      select: {
        id: true,
        role: true,
        isActive: true,
      },
    });

    if (!user || !user.isActive) {
      return reply.status(401).send({
        success: false,
        message: 'Your account is inactive or no longer exists.',
      });
    }

    // Use the latest role from the database, not the JWT payload
    request.user = {
      userId: user.id,
      role: user.role,
    };
  });

  // Restrict access to Super Admins
  fastify.decorate('requireSuperAdmin', async (request, reply) => {
    await fastify.authenticate(request, reply);

    if (reply.sent) {
      return;
    }

    if (request.user.role !== 'SUPER_ADMIN') {
      return reply.status(403).send({
        success: false,
        message: 'Forbidden. Super Admin privileges are required.',
      });
    }
  });
}

export const authPlugin = fp(authPluginRaw);