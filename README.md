# 25RP20668_Igiraneza - Quiz Application DevOps Project

## Project Overview
A containerized quiz application with a complete DevOps workflow, including CI/CD, containerization with Docker, orchestration with Kubernetes, and monitoring.

## Unique Identifier
- **Student ID**: 25RP20668
- **Last Name**: Igiraneza
- **Project Identifier**: `25RP20668-Igiraneza`

## System Architecture
- **Frontend**: React.js
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus and Grafana

## DevOps Workflow Phases

### 1. Infrastructure Setup
- Set up WSL2 with Ubuntu
- Install Docker Desktop with Kubernetes
- Configure kubectl and minikube
- Set up GitHub repository

### 2. Version Control & Git Workflow
- Initialize Git repository
- Create `.gitignore`
- Set up main and development branches
- Implement Git Flow strategy

### 3. Application Development
- Develop quiz application with:
  - User authentication
  - Quiz creation and management
  - Real-time quiz taking
  - Results and analytics

### 4. Containerization
- Create Dockerfiles for frontend and backend
- Set up Docker Compose for local development
- Configure multi-stage builds
- Push images to Docker Hub

### 5. Kubernetes Deployment
- Create Kubernetes manifests for:
  - Deployments
  - Services
  - ConfigMaps
  - Secrets
  - Ingress
- Set up namespaces
- Configure persistent storage

### 6. CI/CD Pipeline
- Set up GitHub Actions workflow:
  - Linting and testing
  - Build and push Docker images
  - Deploy to Kubernetes
  - Run integration tests
  - Automated rollback on failure

### 7. Monitoring & Logging
- Deploy Prometheus for metrics
- Set up Grafana dashboards
- Configure logging with ELK Stack
- Set up alerts and notifications

### 8. Security & Best Practices
- Implement network policies
- Set up RBAC
- Configure secrets management
- Implement resource quotas and limits

## Getting Started

### Prerequisites
- WSL2 with Ubuntu
- Docker Desktop with Kubernetes
- kubectl
- minikube
- Node.js & npm

### Local Development
1. Clone the repository
2. Set up environment variables
3. Run `docker-compose up`
4. Access the application at `http://localhost:3000`

## Project Structure
```
25RP20668_Igiraneza/
├── frontend/           # React frontend
├── backend/            # Node.js backend
├── k8s/               # Kubernetes manifests
├── .github/workflows/  # GitHub Actions workflows
├── docker/            # Docker configurations
└── docs/              # Documentation
```

## Next Steps
1. Set up the development environment
2. Implement the basic application structure
3. Configure Docker and Kubernetes
4. Set up CI/CD pipelines
5. Implement monitoring and logging

## License
This project is for educational purposes only.
