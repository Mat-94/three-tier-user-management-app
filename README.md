# Three-Tier User Management Application

## Project Overview

A containerized three-tier user management application built to demonstrate practical DevOps, cloud infrastructure, containerization and deployment skills.

The application allows users to create, view, update and delete employee records through a web-based dashboard.

## Architecture

The application consists of three independent services:

1. **Presentation Layer:** Nginx serves the frontend application.
2. **Application Layer:** Node.js and Express handle API requests and business logic.
3. **Data Layer:** PostgreSQL stores application records.

Docker Compose orchestrates the three services and provides internal networking.

## Technologies Used

- AWS EC2
- Ubuntu Linux
- HTML, CSS and JavaScript
- Node.js
- Express.js
- PostgreSQL
- Nginx
- Docker
- Docker Compose
- Git and GitHub

## Application Features

- Create users
- View registered users
- Update user information
- Delete users
- Persistent PostgreSQL storage
- Containerized deployment
- Internal container-to-container communication

## Architecture Flow

Browser → Nginx → Node.js API → PostgreSQL

## Deployment

The application runs on an Ubuntu EC2 instance using Docker Compose.

To start the application:

```bash
docker compose up -d --build
```

To inspect running containers:

```bash
docker compose ps
```

To view application logs:

```bash
docker compose logs -f
```

To stop the application:

```bash
docker compose down
```

## Security Considerations

- Database credentials are supplied through environment variables.
- Environment files are excluded from Git.
- Only the frontend is exposed through the public HTTP port.
- Backend and database services communicate over the internal Docker network.

## Learning Outcomes

This project demonstrates practical experience with:

- Three-tier application architecture
- Linux server administration
- Docker image creation
- Docker Compose orchestration
- Container networking
- Persistent volumes
- Database backup and restoration
- Nginx reverse proxy configuration
- Git version control
- AWS EC2 deployment
\nWebhook integration tested successfully.
