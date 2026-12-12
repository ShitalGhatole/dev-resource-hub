# Dev Resource Hub

A centralized place for developers to discover, save, and manage useful development resources.

**Live Demo:** https://dev-resource-hub-steel.vercel.app/

## Overview

Dev Resource Hub is a full-stack web application inspired by tools like Pinterest and Raindrop.io. It allows developers to organize useful links, discover resources shared by others, and keep their development references in one place.

The application includes authentication, role-based access control, resource management, search, and tagging.

## Features

- **Public Dashboard:** Browse shared development resources without signing in.
- **Authentication:** User registration and login.
- **Resource Management:** Create, edit, and delete your own resources.
- **Search:** Find resources using search and tag filters.
- **Tagging:** Organize resources with reusable tags.
- **Role-Based Access Control:** Separate permissions for regular users and super admins.
- **User Management:** Super admins can manage user accounts.
- **Soft Deactivation:** Deactivated users' resources are preserved.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | SCSS Modules |
| Backend | Node.js, Fastify |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT, bcrypt |
| Containerization | Docker, Docker Compose |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Neon |

## Architecture

The application uses a separate frontend and backend.

- **Frontend:** Next.js application responsible for the dashboard, authentication, and user interface.
- **Backend:** Fastify REST API responsible for authentication, authorization, resource operations, and user management.
- **Database:** PostgreSQL stores users, resources, and tags.
- **ORM:** Prisma handles database access and migrations.

## Getting Started

### Prerequisites

- Git
- Docker
- Docker Compose

### Clone the repository

```bash
git clone https://github.com/ShitalGhatole/dev-resource-hub.git

cd dev-resource-hub
```

### Run the application

Docker Compose handles the application configuration and starts the frontend, backend, and PostgreSQL database.

```bash
docker compose up --build
```

Once the containers are running, access the application:

| Service | URL |
|---|---|
| Frontend | http://localhost:3001 |
| Backend API | http://localhost:5000 |
| Backend Health Check | http://localhost:5000/health |

To stop the containers:

```bash
docker compose down
```

To stop the containers and remove the local database volume:

```bash
docker compose down -v
```

**Note:** The second command deletes the local PostgreSQL data. Use it carefully.

## Deployment

The project is deployed using:

- **Vercel** for the Next.js frontend.
- **Render** for the Fastify backend.
- **Neon** for the hosted PostgreSQL database.

## Future Improvements

- Real likes and view tracking.
- Notifications.
- AI-powered resource descriptions and tag suggestions.
- Further improvements to resource discovery and organization.

## Author

**Shital Ghatole**

GitHub: [@ShitalGhatole](https://github.com/ShitalGhatole)

---

Built to explore full-stack development, REST API design, authentication, database management, Docker, and deployment.