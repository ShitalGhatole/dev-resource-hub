
import type { FastifyReply, FastifyRequest } from 'fastify';
import { prisma } from '../database.js';

export interface LinkBody {
  url?: string;
  title?: string;
  description?: string | null;
  tags?: string[];
}

export interface LinkParams {
  id: string;
}

export interface LinkQuery {
  search?: string;
  tag?: string;
}

const linkInclude = {
  user: {
    select: {
      id: true,
      name: true,
    },
  },
  tags: {
    select: {
      id: true,
      name: true,
    },
  },
};

function normalizeTags(tags: unknown): string[] {
  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === 'string')) {
    throw new Error('Tags must be an array of strings');
  }

  return [...new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))];
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function parseLinkId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function canManageLink(
  userId: number,
  role: string,
  ownerId: number,
): boolean {
  return role === 'SUPER_ADMIN' || userId === ownerId;
}

// GET /api/links
export async function getAllLinks(
  request: FastifyRequest<{ Querystring: LinkQuery }>,
  reply: FastifyReply,
) {
  try {
    const { search, tag } = request.query;

    const links = await prisma.link.findMany({
      where: {
        ...(search && {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { url: { contains: search, mode: 'insensitive' } },
          ],
        }),
        ...(tag && {
          tags: {
            some: {
              name: tag.trim().toLowerCase(),
            },
          },
        }),
      },
      include: linkInclude,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return reply.send(links);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ message: 'Failed to fetch resources' });
  }
}

// POST /api/links
export async function createLink(
  request: FastifyRequest<{ Body: LinkBody }>,
  reply: FastifyReply,
) {
  try {
    const { url, title, description, tags = [] } = request.body ?? {};

    if (!title?.trim() || !url?.trim()) {
      return reply.code(400).send({
        message: 'Title and URL are required',
      });
    }

    if (!isValidUrl(url)) {
      return reply.code(400).send({
        message: 'A valid HTTP or HTTPS URL is required',
      });
    }

    if (description !== undefined && description !== null && typeof description !== 'string') {
      return reply.code(400).send({
        message: 'Description must be a string',
      });
    }

    let normalizedTags: string[];

    try {
      normalizedTags = normalizeTags(tags);
    } catch (error) {
      return reply.code(400).send({
        message: (error as Error).message,
      });
    }

    const link = await prisma.link.create({
      data: {
        url: url.trim(),
        title: title.trim(),
        description: description?.trim() || null,
        userId: request.user.userId,
        tags: {
          connectOrCreate: normalizedTags.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
      },
      include: linkInclude,
    });

    return reply.code(201).send(link);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ message: 'Failed to create resource' });
  }
}

// PUT /api/links/:id
export async function updateLink(
  request: FastifyRequest<{ Params: LinkParams; Body: LinkBody }>,
  reply: FastifyReply,
) {
  try {
    const id = parseLinkId(request.params.id);

    if (!id) {
      return reply.code(400).send({ message: 'Invalid resource ID' });
    }

    const existingLink = await prisma.link.findUnique({
      where: { id },
    });

    if (!existingLink) {
      return reply.code(404).send({ message: 'Resource not found' });
    }

    if (!canManageLink(request.user.userId, request.user.role, existingLink.userId)) {
      return reply.code(403).send({ message: 'You cannot edit this resource' });
    }

    const { url, title, description, tags } = request.body ?? {};
    const data: any = {};

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return reply.code(400).send({ message: 'Title cannot be empty' });
      }
      data.title = title.trim();
    }

    if (url !== undefined) {
      if (typeof url !== 'string' || !isValidUrl(url)) {
        return reply.code(400).send({ message: 'A valid HTTP or HTTPS URL is required' });
      }
      data.url = url.trim();
    }

    if (description !== undefined) {
      if (description !== null && typeof description !== 'string') {
        return reply.code(400).send({ message: 'Description must be a string' });
      }
      data.description = typeof description === 'string' ? description.trim() || null : null;
    }

    if (tags !== undefined) {
      let normalizedTags: string[];

      try {
        normalizedTags = normalizeTags(tags);
      } catch (error) {
        return reply.code(400).send({
          message: (error as Error).message,
        });
      }

      data.tags = {
        set: [],
        connectOrCreate: normalizedTags.map((name) => ({
          where: { name },
          create: { name },
        })),
      };
    }

    const updatedLink = await prisma.link.update({
      where: { id },
      data,
      include: linkInclude,
    });

    return reply.send(updatedLink);
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ message: 'Failed to update resource' });
  }
}

// DELETE /api/links/:id
export async function deleteLink(
  request: FastifyRequest<{ Params: LinkParams }>,
  reply: FastifyReply,
) {
  try {
    const id = parseLinkId(request.params.id);

    if (!id) {
      return reply.code(400).send({ message: 'Invalid resource ID' });
    }

    const existingLink = await prisma.link.findUnique({
      where: { id },
    });

    if (!existingLink) {
      return reply.code(404).send({ message: 'Resource not found' });
    }

    if (!canManageLink(request.user.userId, request.user.role, existingLink.userId)) {
      return reply.code(403).send({ message: 'You cannot delete this resource' });
    }

    await prisma.link.delete({
      where: { id },
    });

    return reply.send({ message: 'Resource deleted successfully' });
  } catch (error) {
    request.log.error(error);
    return reply.code(500).send({ message: 'Failed to delete resource' });
  }
}
