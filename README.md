# 🧭 WanderWallet
> Every Journey. Every Rupee. Accounted.

WanderWallet is a luxury full-stack Travel Expense Tracker built with a microservices architecture. It features a premium Dark Gold UI and is designed for high scalability using Kubernetes.

## 🏛️ Architecture

```text
       ┌────────────────┐
       │   LUXURY UI    │ (React + Vite)
       └───────┬────────┘
               │ (Ingress)
      ┌────────┴─────────┬─────────────────┬────────────────┐
┌─────▼─────┐      ┌─────▼─────┐     ┌─────▼─────┐    ┌─────▼─────┐
│ USER SVC  │      │ TRIP SVC  │     │ EXPENSE   │    │ REPORT    │
│ (Node.js) │      │ (Node.js) │     │ (FastAPI) │    │ (Node.js) │
└─────┬─────┘      └─────┬─────┘     └─────┬─────┘    └─────┬─────┘
      │                  │                 │                │
      └──────────────────┴────────┬────────┴────────────────┘
                                  │
                          ┌───────▼───────┐
                          │  POSTGRESQL   │
                          └───────────────┘
                                  ▲
                          ┌───────┴───────┐
                          │   RABBITMQ    │ (Notifications)
                          └───────────────┘
```

## 🚀 Features
- **Luxury Dashboard**: Premium visualizations of your travel spending.
- **Microservices**: Decoupled services for Users, Trips, Expenses, and Reports.
- **Kubernetes Ready**: Full manifests for deployments, statefulsets, and scaling (HPA).
- **Monitoring**: Integrated Prometheus and Grafana dashboards.

## 🛠️ Tech Stack
- **Frontend**: React.js, Framer Motion, Chart.js, Lucide Icons.
- **Backend**: Node.js (Express), Python (FastAPI).
- **Database**: PostgreSQL 15, Redis 7.
- **DevOps**: Kubernetes (Minikube), Docker, GitHub Actions, Helm.
- **Monitoring**: Prometheus, Grafana.

## 📦 Setup Guide

### 1. Prerequisites
- Docker & Minikube installed.
- kubectl & Helm installed.
- Node.js & Python environments.

### 2. Local Development
```bash
# Frontend
cd frontend
npm install
npm run dev

# User Service
cd services/user-service
npm install
node src/index.js
```

### 3. Kubernetes Deployment
```bash
# Create namespaces
kubectl apply -f k8s/namespaces/namespace.yaml

# Apply ConfigMaps & Secrets
kubectl apply -f k8s/configmaps/configmap.yaml

# Deploy Infrastructure
kubectl apply -f k8s/statefulsets/postgres.yaml

# Deploy Services
kubectl apply -f k8s/deployments/
```

## 📊 API Endpoints
| Service | Endpoint | Method | Description |
|---------|----------|--------|-------------|
| User | `/api/users/login` | POST | Authenticate user |
| Trip | `/api/trips` | GET | List all trips |
| Expense | `/api/expenses` | POST | Add new expense |
| Report | `/api/reports/export/:id` | GET | Export PDF |

---
*WanderWallet - Travel with Peace of Mind.*
