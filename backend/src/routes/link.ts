import type { FastifyInstance } from 'fastify';
import {
  getAllLinks,
  createLink,
  updateLink,
  deleteLink,
} from '../controllers/link.js';
import type {LinkBody, LinkParams, LinkQuery}  from '../controllers/link.js'

export default async function linkRoutes(fastify: FastifyInstance) {
  // Public: Fetch all resources
  fastify.get<{ Querystring: LinkQuery }>('/', getAllLinks);

  // Authenticated: Create a resource
  fastify.post<{ Body: LinkBody }>(
    '/',
    { preHandler: [fastify.authenticate] },
    createLink,
  );

  // Authenticated: Update a resource (owner or Super Admin)
  fastify.put<{ Params: LinkParams; Body: LinkBody }>(
    '/:id',
    { preHandler: [fastify.authenticate] },
    updateLink,
  );

  // Authenticated: Delete a resource (owner or Super Admin)
  fastify.delete<{ Params: LinkParams }>(
    '/:id',
    { preHandler: [fastify.authenticate] },
    deleteLink,
  );
}