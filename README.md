# Rocket.Chat Clone

A modern, production-ready collaborative messaging platform inspired by Rocket.Chat.

## 🚀 Features
- **Real-time Messaging:** Powered by Socket.io.
- **Authentication:** JWT (Access & Refresh Tokens).
- **Channels:** Public and Private channels.
- **Persistence:** PostgreSQL with Prisma ORM.
- **Modern UI:** React 18, Vite, Tailwind CSS v4, Lucide Icons.
- **State Management:** Zustand.
- **Dockerized:** Ready for deployment with Docker Compose.

## 🛠 Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Zustand, Socket.io-client.
- **Backend:** Node.js, NestJS, TypeScript, Socket.io, Prisma, PostgreSQL.
- **Infrastructure:** Docker, Docker Compose.

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose (optional but recommended)
- PostgreSQL (if not using Docker)

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd rocket-clone
```

### 2. Infrastructure (Docker)
```bash
docker-compose up -d
```

### 3. Backend Setup
```bash
cd backend
npm install
# Configure .env file
npm run build
npx prisma migrate dev
npm run start:dev
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📄 License
MIT
