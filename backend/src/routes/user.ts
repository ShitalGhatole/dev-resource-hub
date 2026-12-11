import type { FastifyInstance } from 'fastify';
import { deactivateUser, getUsers } from '../controllers/user.js';

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    { preHandler: [fastify.authenticate] },
    getUsers
  );

  fastify.delete(
    '/:id',
    { preHandler: [fastify.authenticate] },
    deactivateUser
  );
}