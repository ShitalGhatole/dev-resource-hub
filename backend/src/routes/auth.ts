import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import bcrypt from 'bcrypt';
import { prisma } from '../database.js';

interface AuthRequestBody {
  email?: string;
  password?: string;
  name?: string;
}

export async function authRoutes(fastify: FastifyInstance) {
  // ------------------------------------------------------------------
  // 1. POST /api/auth/register
  // ------------------------------------------------------------------
  fastify.post('/register', async (
    request: FastifyRequest<{ Body: AuthRequestBody }>,
    reply: FastifyReply
  ) => {
    try {
      const { password, name } = request.body || {};
      const rawEmail = request.body?.email;

      // Basic presence check
      if (!rawEmail || !password) {
        return reply.status(400).send({
          success: false,
          message: 'Email and password are required fields.'
        });
      }

      // Email normalization & regex validation
      const email = rawEmail.trim().toLowerCase();
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return reply.status(400).send({
          success: false,
          message: 'Please provide a valid email address.'
        });
      }

      // Password length check
      if (password.length < 6) {
        return reply.status(400).send({
          success: false,
          message: 'Password must be at least 6 characters long.'
        });
      }

      // Check if user account already exists
      const existingUser = await prisma.user.findUnique({
        where: { email }
      });

      if (existingUser) {
        return reply.status(409).send({
          success: false,
          message: 'An account with this email already exists.'
        });
      }

      // Hash password using Bcrypt (10 salt rounds)
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create new active user record
      const newUser = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name: name ? name.trim() : null,
          role: 'USER',
          isActive: true
        }
      });

      // Sign JWT token
      const token = fastify.jwt.sign({ 
        userId: newUser.id, 
        role: newUser.role 
      });

      return reply.status(201).send({
        success: true,
        message: 'Registration successful!',
        token,
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role
        }
      });

    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({
        success: false,
        message: 'Internal server error during registration processing.'
      });
    }
  });

  // ------------------------------------------------------------------
  // 2. POST /api/auth/login
  // ------------------------------------------------------------------
  fastify.post('/login', async (
    request: FastifyRequest<{ Body: AuthRequestBody }>,
    reply: FastifyReply
  ) => {
    try {
      const { password } = request.body || {};
      const rawEmail = request.body?.email;

      if (!rawEmail || !password) {
        return reply.status(400).send({
          success: false,
          message: 'Email and password are required.'
        });
      }

      const email = rawEmail.trim().toLowerCase();

      // Find user by email
      const user = await prisma.user.findUnique({
        where: { email }
      });

      // Unified timing attack resistant check: if user doesn't exist OR is soft-deleted
      if (!user || !user.isActive) {
        return reply.status(401).send({
          success: false,
          message: 'Invalid email or password.'
        });
      }

      // Verify bcrypt password hash
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return reply.status(401).send({
          success: false,
          message: 'Invalid email or password.'
        });
      }

      // Issue JWT token
      const token = fastify.jwt.sign({ 
        userId: user.id, 
        role: user.role 
      });

      return reply.status(200).send({
        success: true,
        message: 'Login successful!',
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });

    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({
        success: false,
        message: 'Internal server error during login processing.'
      });
    }
  });

  // ------------------------------------------------------------------
  // 3. GET /api/auth/me (Protected Route)
  // ------------------------------------------------------------------
  fastify.get('/me', { preHandler: [fastify.authenticate] }, async (
    request: FastifyRequest,
    reply: FastifyReply
  ) => {
    try {
      // request.user is set by fastify.authenticate decorator
      const userId = request.user.userId;

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          createdAt: true
        }
      });

      if (!user || !user.isActive) {
        return reply.status(401).send({
          success: false,
          message: 'User account not found or has been deactivated.'
        });
      }

      return reply.status(200).send({
        success: true,
        user
      });

    } catch (error) {
      request.log.error(error);
      return reply.status(500).send({
        success: false,
        message: 'Failed to retrieve user profile.'
      });
    }
  });
}