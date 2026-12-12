# 🚀 Dev Resource Hub

<h3>Your personal hub for discovering, organizing, and sharing developer resources.</h3>

<p align="left">
  <a href="https://dev-resource-hub-steel.vercel.app/"><img src="https://img.shields.io/badge/LIVE_DEMO-00C853?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" /></a>
  <a href="https://www.prisma.io/"><img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" /></a>
  <a href="https://fastify.dev/"><img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify" /></a>
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" /></a>
  <a href="https://render.com/"><img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black" alt="Render" /></a>
  <a href="https://neon.com/"><img src="https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black" alt="Neon" /></a>
</p>

## 💡 About the Project

**Dev Resource Hub** is a full-stack web application inspired by tools like Pinterest and Raindrop.io.

It provides developers with a centralized place to discover useful development resources, save links, and organize them using tags.

Whether it's documentation, tutorials, tools, or learning materials, Dev Resource Hub helps keep everything organized in one place.

## ✨ Features

| Feature | Description |
|---|---|
| 🌍 Public Dashboard | Browse shared resources without signing in. |
| 🔐 Authentication | Register and log in securely. |
| 🔗 Resource Management | Create, edit, and delete your own resources. |
| 🔎 Search | Find resources using search and tag filters. |
| 🏷️ Tagging | Organize resources using reusable tags. |
| 🛡️ Role-Based Access | Different permissions for users and super admins. |
| 👥 User Management | Super admins can manage user accounts. |
| ♻️ Soft Deactivation | Preserve resources belonging to deactivated users. |

## 🛠️ Tech Stack

**Frontend**

<p>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://sass-lang.com/"><img src="https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white" alt="SCSS" /></a>
</p>

**Backend & Database**

<p>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" /></a>
  <a href="https://fastify.dev/"><img src="https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white" alt="Fastify" /></a>
  <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" /></a>
  <a href="https://www.prisma.io/"><img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma" /></a>
</p>

**Tools & Deployment**

<p>
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" /></a>
  <a href="https://docs.docker.com/compose/"><img src="https://img.shields.io/badge/Docker_Compose-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Compose" /></a>
  <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" /></a>
  <a href="https://render.com/"><img src="https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black" alt="Render" /></a>
  <a href="https://neon.com/"><img src="https://img.shields.io/badge/Neon-00E599?style=flat-square&logo=neon&logoColor=black" alt="Neon" /></a>
</p>

## 🏗️ Architecture

The application follows a separate frontend and backend architecture.

- **Frontend:** Next.js application handling the dashboard, authentication, and user interface.
- **Backend:** Fastify REST API handling authentication, authorization, resource operations, and user management.
- **Database:** PostgreSQL storing users, resources, and tags.
- **ORM:** Prisma for database access and migrations.

## ⚙️ Getting Started

### Prerequisites

- Git
- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/ShitalGhatole/dev-resource-hub.git
cd dev-resource-hub
```

### 2. Start the application

```bash
docker compose up --build
```

### 3. Access the application

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:3001 |
| ⚡ Backend API | http://localhost:5000 |
| ❤️ Health Check | http://localhost:5000/health |

### Stop the application

```bash
docker compose down
```

> **⚠️ Note:** Running `docker compose down -v` also removes the local PostgreSQL volume and its data.

## ☁️ Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| PostgreSQL Database | Neon |

## 🔮 Future Improvements

- ❤️ Resource likes and view tracking.
- 🔔 Notifications.
- 🤖 AI-powered resource descriptions and tag suggestions.
- 🔍 Further improvements to resource discovery and organization.

## 👨‍💻 Author

**Shital Ghatole**

[![GitHub](https://img.shields.io/badge/GitHub-ShitalGhatole-181717?style=for-the-badge&logo=github)](https://github.com/ShitalGhatole)

---

<p align="center">
  <b>Built with ❤️ to make discovering and organizing developer resources easier.</b>
</p>