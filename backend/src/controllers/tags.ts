import type { FastifyReply, FastifyRequest } from 'fastify';
import { prisma } from '../database.js';

export async function getAllTags(
  request: FastifyRequest,
  reply: FastifyReply
) {
  try {
    const tags = await prisma.tag.findMany({
      orderBy: {
        name: 'asc',
      },
      select: {
        id: true,
        name: true,
      },
    });

    return reply.code(200).send(tags);
  } catch (error) {
    request.log.error(error);

    return reply.code(500).send({
      message: 'Failed to fetch tags',
    });
  }
}