import type { FastifyReply, FastifyRequest } from 'fastify';
import { prisma } from '../database.js';

export interface UserParams {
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

export async function getUsers(
  request: FastifyRequest,
  reply: FastifyReply
) {
  if (request.user.role !== 'SUPER_ADMIN') {
    return reply.code(403).send({
      message: 'Only Super Admins can view users',
    });
  }

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return reply.code(200).send({ users });
  } catch (error) {
    request.log.error(error);

    return reply.code(500).send({
      message: 'Failed to fetch users',
    });
  }
}