import type { FastifyReply, FastifyRequest } from 'fastify';
import { prisma } from '../database.js';

interface UserParams {
  id: string;
}

export async function deactivateUser(
  request: FastifyRequest<{ Params: UserParams }>,
  reply: FastifyReply
) {
  try {
    const userId = Number(request.params.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return reply.code(400).send({
        message: 'Invalid user ID',
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    
    if (!user) {
      return reply.code(404).send({
        message: 'User not found',
      });
    }

    if (
      request.user.role !== 'SUPER_ADMIN' &&
      request.user.userId !== userId
    ) {
      return reply.code(403).send({
        message: 'You cannot deactivate another user account',
      });
    }

    if (!user.isActive) {
      return reply.code(400).send({
        message: 'User is already deactivated',
      });
    }

    await prisma.user.update({
      where: { id: userId },
      data: { isActive: false },
    });

    return reply.code(200).send({
      message: 'User deactivated successfully',
    });
  } catch (error) {
    request.log.error(error);

    return reply.code(500).send({
      message: 'Failed to deactivate user',
    });
  }
}