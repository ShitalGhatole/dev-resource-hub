import type { FastifyInstance } from 'fastify';
import { deactivateUser, getUsers } from '../controllers/user.js';
import type { UserParams } from '../controllers/user.js';

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.get(
    '/',
    { preHandler: [fastify.authenticate] },
    getUsers
  );

  fastify.delete<{ Params: UserParams }>(
    '/:id',
    { preHandler: [fastify.authenticate] },
    deactivateUser
  );
}