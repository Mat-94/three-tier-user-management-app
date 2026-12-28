# Three-Tier User Management Application  (PART 1)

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





////////////////// PART 2 //////////

# CI/CD Pipeline Implementation

## 1. Overview

The project implements a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins, GitHub, Docker and Docker Compose.

The pipeline automates application testing, Docker image building and deployment whenever new code is pushed to the GitHub repository.

## 2. CI/CD Architecture

The implementation follows this workflow:

Developer → GitHub Repository → GitHub Webhook → Jenkins → Automated Tests → Docker Image Build → Deployment → Application Verification.

### Tools Used

| Tool | Purpose |
|---|---|
| GitHub | Source code management |
| GitHub Webhooks | Notify Jenkins when code changes |
| Jenkins | Automate the CI/CD pipeline |
| Docker | Containerize the application |
| Docker Compose | Manage application services |
| Jest | Execute automated backend tests |
| Nginx | Serve frontend content and reverse proxy API requests |
| PostgreSQL | Application database |

## 3. Pipeline Stages

The Jenkins pipeline contains the following stages:

### Stage 1: Checkout
Retrieves the latest application source code from the GitHub repository.

### Stage 2: Validate Configuration
Validates the Docker Compose configuration before proceeding.

### Stage 3: Build Test Image
Builds the Docker image used to execute automated backend tests.

### Stage 4: Automated Tests
Runs backend API tests using Jest to verify application functionality.

### Stage 5: Build Application Images
Builds the frontend and backend Docker images.

### Stage 6: Deploy Application
Deploys the application using Docker Compose.

### Stage 7: Verify Deployment
Checks application availability by making HTTP requests to the frontend and backend API.

## 4. GitHub Webhook Integration

GitHub Webhooks were configured to trigger Jenkins automatically whenever new code is pushed to the repository.

Configuration:

- Jenkins trigger: GitHub hook trigger for GITScm polling.
- GitHub event: Push event.
- Payload content type: application/json.
- Jenkins webhook endpoint: `/github-webhook/`.

### Automated Workflow

1. A developer makes changes to the application.
2. Changes are committed and pushed to GitHub.
3. GitHub sends a webhook notification to Jenkins.
4. Jenkins automatically starts the pipeline.
5. The pipeline tests, builds and deploys the application.

The webhook integration was tested successfully by pushing a README update to GitHub. Jenkins automatically detected the change and executed the pipeline without manual intervention.

## 5. Deployment Strategy

Docker Compose manages the frontend, backend and PostgreSQL services.

The deployment process uses the existing Docker Compose project and persistent PostgreSQL volume to preserve application data.

Only the frontend service publishes a public application port. The backend and database communicate internally through the Docker network.

## 6. Outcome

The implementation successfully demonstrates:

- Automated CI/CD using Jenkins.
- GitHub webhook integration.
- Automated backend testing.
- Docker image building.
- Containerized application deployment.
- Deployment verification.
- Communication between application services using Docker networking.

## 7. Future Improvements

Planned improvements include:

- Trivy vulnerability scanning.
- Separate development, staging and production environments.
- Deployment rollback mechanisms.
- Jenkins credential management.
- Build failure and success notifications.
- Secure HTTPS webhook communication.
