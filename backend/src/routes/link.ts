import type { FastifyInstance } from 'fastify';
import {
  getAllLinks,
  createLink,
  updateLink,
  deleteLink,
} from '../controllers/link.js';

export default async function linkRoutes(fastify: FastifyInstance) {
  // Public: Fetch all resources
  fastify.get('/', getAllLinks);

  // Authenticated: Create a resource
  fastify.post(
    '/',
    { preHandler: [fastify.authenticate] },
    createLink,
  );

  // Authenticated: Update a resource (owner or Super Admin)
  fastify.put(
    '/:id',
    { preHandler: [fastify.authenticate] },
    updateLink,
  );

  // Authenticated: Delete a resource (owner or Super Admin)
  fastify.delete(
    '/:id',
    { preHandler: [fastify.authenticate] },
    deleteLink,
  );
}