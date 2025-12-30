# NexStore: Premium E-commerce Microservices Platform

NexStore is a modern, high-performance e-commerce platform built with a microservices architecture and an Event-Driven Design (EDA). It features a premium, state-of-the-art UI and operates entirely without Docker for a lightweight local developer experience.

## 🏗️ Architecture

The system is composed of several independent Node.js services communicating through a central Event Bus.

```mermaid
graph TD
    Client[Frontend: React/Vite] --> Gateway[API Gateway / Event Bus]
    Gateway --> Auth[Auth Service: 3001]
    Gateway --> Product[Product Service: 3002]
    Gateway --> Order[Order Service: 3003]
    Gateway --> Notif[Notification Service: 3004]
    Gateway --> EventBus[Event Bus: 3005]
    
    Product -- "product.created" --> EventBus
    Order -- "order.placed" --> EventBus
    EventBus -- "Broadcast" --> Notif
```

### Microservices
- **Event Bus (3005)**: The central hub for all inter-service communication.
- **Auth Service (3001)**: Handles JWT-based identity management and SQLite storage.
- **Product Service (3002)**: Manages the curated catalog and inventory.
- **Order Service (3003)**: Handles transactional order placement.
- **Notification Service (3004)**: Provides a real-time broadcast of system activities.

## ✨ Features

- **Premium UI/UX**: Built with React, Tailwind CSS 4, and Framer Motion. Features glassmorphism, animated transitions, and a responsive grid.
- **Real-time Search & Filter**: Fully functional search bar and category-based catalog filtering.
- **Product Quick View**: In-depth product details modal with museum-grade aesthetics.
- **Event-Driven Workflow**: Watch as placing an order triggers live notifications across the platform.
- **Zero-Docker Setup**: Persistent storage via SQLite and process orchestration via `concurrently`.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

1. **Clone the repository** (if applicable) and navigate to the root:
   ```bash
   cd week11_fullstack
   ```

2. **Install all dependencies** (Root + All Services):
   ```bash
   npm install
   ```

### Running the Platform

To start the frontend and all microservices simultaneously:
```bash
npm run dev
```

The services will be active at:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Event Bus**: [http://localhost:3005](http://localhost:3005)

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7, Tailwind CSS 4, Framer Motion, Lucide React.
- **Backend**: Node.js, Express, Axios.
- **Database**: SQLite3 (Independent DB for each service).
- **Tooling**: Concurrently, Nodemon, TypeScript.

---
© 2025 NexStore Global Architecture. Built with resilience and elegance.
