import type { FastifyInstance } from 'fastify';
import { getAllTags } from '../controllers/tags.js';

export default async function tagsRoute(fastify: FastifyInstance) {
  fastify.get('/', getAllTags);
}