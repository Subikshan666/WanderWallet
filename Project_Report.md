# 🧭 WanderWallet: Project Comprehensive Report

## 1. Project Overview
**WanderWallet** is a high-end, full-stack Travel Expense Tracker application designed with a **Microservices Architecture**. It is built to provide travelers with a luxury experience for managing their journey costs, combining premium UI/UX with robust, scalable backend infrastructure.

### 1.1 Problem Statement
Modern travelers often struggle with fragmented expense tracking across different apps or manual notes. WanderWallet solves this by providing a unified, visually stunning dashboard that works across multiple devices, handles currency conversions, and provides detailed analytical reports.

---

## 2. System Architecture
The project follows a **Decoupled Microservices Architecture**, ensuring high availability, independent scalability, and ease of maintenance.

### 2.1 Component Breakdown
- **Luxury Frontend**: A React-based Single Page Application (SPA) providing a seamless, interactive user interface.
- **User Service**: Manages user authentication (JWT), profiles, and registration.
- **Trip Service**: Handles CRUD operations for travel itineraries and trip metadata.
- **Expense Service**: A high-performance Python/FastAPI service dedicated to processing and storing granular expense data.
- **Notification Service**: Manages real-time alerts and budget notifications.
- **Report Service**: Aggregates data to generate downloadable expense summaries.

### 2.2 Data Flow
1. User interacts with the **React Frontend**.
2. Frontend communicates with services via an **Ingress Controller** in Kubernetes.
3. Services authenticate requests using **JWT Tokens**.
4. Data is persisted in **MongoDB** and **PostgreSQL/MySQL** depending on the specific service requirements.

---

## 3. Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, Framer Motion | High performance, smooth animations, modern dev experience. |
| **Backend (Node.js)** | Express.js | Fast, scalable, and widely supported for RESTful APIs. |
| **Backend (Python)** | FastAPI | Type safety, high performance, and excellent async support. |
| **Styling** | Vanilla CSS + Dark Gold Theme | Custom "Luxury" aesthetic tailored for premium users. |
| **Databases** | MongoDB, MySQL, Redis | Polyglot persistence to use the right tool for the right data. |
| **Infrastructure** | Kubernetes (K8s) | Enterprise-grade orchestration for containerized services. |
| **DevOps** | Docker, Minikube, Helm | Standardized environments and automated deployments. |

---

## 4. Service Deep Dive

### 4.1 User Service (Node.js)
- **Responsibility**: Auth & User Management.
- **Key Tech**: Express, Bcrypt (Hashing), JWT (Tokens), Mongoose.
- **Endpoints**: `/api/users/login`, `/api/users/register`, `/api/users/profile`.

### 4.2 Trip Service (Node.js)
- **Responsibility**: Trip Lifecycle Management.
- **Key Tech**: Express, Mongoose, PostgreSQL.
- **Endpoints**: `/api/trips` (GET/POST), `/api/trips/:id` (PUT/DELETE).

### 4.3 Expense Service (Python/FastAPI)
- **Responsibility**: Detailed Expense Logging & Filtering.
- **Key Tech**: FastAPI, Motor (Async MongoDB), Pydantic.
- **Endpoints**: `/api/expenses` (GET/POST), `/api/expenses/:id` (DELETE).

### 4.4 Frontend (React)
- **Responsibility**: Visual Representation & User Interaction.
- **Key Tech**: Chart.js (Visualizations), Lucide Icons, Axios.
- **Theme**: Dark Gold / Luxury Aesthetic.

---

## 5. DevOps & Kubernetes Strategy

The project is fully containerized and ready for cloud deployment.

### 5.1 Kubernetes Manifests
- **Deployments**: Defines the desired state for each microservice (User, Trip, Expense, Frontend).
- **Services**: Internal and External load balancing.
- **ConfigMaps & Secrets**: Externalized configuration (DB URIs, API Keys).
- **StatefulSets**: Used for reliable database deployments (MongoDB, MySQL).
- **HPA (Horizontal Pod Autoscaler)**: Automatically scales services based on load.

### 5.2 Deployment Workflow
1. **Dockerize**: Each service has a `Dockerfile` for image creation.
2. **Push**: Images are pushed to a container registry.
3. **Deploy**: Kubernetes manifests are applied using `kubectl apply -f k8s/`.
4. **Expose**: Ingress controller routes external traffic.

---

## 6. Key Features & Functionalities
- **📈 Real-time Analytics**: Dynamic charts showing spending by category.
- **🔐 Secure Access**: JWT-based authentication ensuring user data privacy.
- **📱 Responsive Design**: Optimized for Desktop and Mobile travel logging.
- **🏗️ Scalable Foundation**: Ready to handle thousands of users via Kubernetes.

---

## 7. Conclusion
WanderWallet demonstrates a modern approach to application development by leveraging microservices and DevOps best practices. It provides a scalable, secure, and visually appealing solution for travel expense management.

---
*Prepared by WanderWallet Development Team*
