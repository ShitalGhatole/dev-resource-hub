# 🚀 Dev Resource Hub

<h3>Your personal hub for discovering, organizing, and sharing developer resources.</h3>

<p>
  <a href="https://dev-resource-hub-steel.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_App-00C853?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify" />
</p>

---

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

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Sass](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)

**Backend & Database**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=flat-square&logo=fastify&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)

**Tools & Deployment**

![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)
![Neon](https://img.shields.io/badge/Neon-00E599?style=flat-square&logo=neon&logoColor=black)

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

Docker Compose handles the application configuration and starts all three services.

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