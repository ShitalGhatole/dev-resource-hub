import type { FastifyInstance } from 'fastify';
import { deactivateUser } from '../controllers/user.js';

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.delete(
    '/:id',
    { preHandler: [fastify.authenticate] },
    deactivateUser
  );
}