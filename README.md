# TaskFlow 🗂️

A full-stack task management web application built with **Next.js 15**, **Express.js**, **Prisma**, and **PostgreSQL**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![Express](https://img.shields.io/badge/Express-4.x-green?style=flat-square&logo=express)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?style=flat-square&logo=postgresql)

---

## Features

- **Authentication** — Register, login, logout with JWT access + refresh token strategy
- **Auto token refresh** — Expired access tokens are silently refreshed using the refresh token
- **Task management** — Create, read, update, delete tasks
- **Toggle completion** — Mark tasks as complete / incomplete in one click
- **Search & filter** — Filter tasks by status (active / completed) and search by title
- **Live stats** — Dashboard overview showing total, active, and completed task counts with a progress bar
- **Responsive UI** — Works on mobile and desktop
- **Toast notifications** — Feedback for every user action

---

## Tech Stack

### Frontend (`task-frontend`)
| Tech | Purpose |
|---|---|
| Next.js 15 (App Router) | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Axios | HTTP client with interceptors |
| React Hook Form | Form handling & validation |
| React Hot Toast | Notifications |
| Lucide React | Icons |
| js-cookie | Token storage |

### Backend (`Task_Api`)
| Tech | Purpose |
|---|---|
| Express.js | Node.js web framework |
| TypeScript | Type safety |
| Prisma ORM | Database client |
| PostgreSQL | Relational database |
| bcrypt | Password hashing |
| jsonwebtoken | JWT auth tokens |
| express-validator | Request validation |
| cors | Cross-origin requests |

---

## Project Structure

```
taskflow/
├── Task_Backend/                   # Express backend
│   ├── prisma/
│   │   ├── schema.prisma       # Database models
│   │   └── migrations/         # SQL migration history
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   └── task.controller.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts         # JWT verification
│   │   │   ├── errorHandler.ts
│   │   │   └── validate.ts
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   └── task.routes.ts
│   │   ├── utils/
│   │   │   ├── jwt.ts
│   │   │   ├── prisma.ts
│   │   │   └── response.ts
│   │   ├── types/
│   │   │   └── temp.ts
│   │   ├── app.ts
│   │   └── index.ts
│   ├── .env                    # Not committed
│   ├── package.json
│   └── tsconfig.json
│
└── Task-Frontend/              # Next.js frontend
    ├── app/
    │   ├── dashboard/page.tsx  # Main task dashboard
    │   ├── login/page.tsx
    │   ├── register/page.tsx
    │   ├── layout.tsx
    │   ├── page.tsx            # Redirects to /dashboard
    │   └── globals.css
    ├── components/
    │   ├── auth/AuthGuard.tsx
    │   ├── layout/Navbar.tsx
    │   └── tasks/
    │       ├── TaskCard.tsx
    │       ├── TaskForm.tsx
    │       ├── TaskBadge.tsx
    │       ├── FilterBar.tsx
    │       ├── StatsBar.tsx
    │       ├── DeleteConfirm.tsx
    │       └── EmptyState.tsx
    ├── hooks/
    │   ├── useAuth.ts
    │   └── useTasks.ts
    ├── lib/
    │   ├── api.ts              # Axios instance + token refresh
    │   ├── auth.ts             # Auth service
    │   ├── tasks.ts            # Tasks service
    │   └── utils.ts
    ├── types/index.ts
    ├── .env.local              # Not committed
    └── package.json
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth required |
|---|---|---|---|
| POST | `/auth/register` | Create new account | No |
| POST | `/auth/login` | Login, returns tokens | No |
| POST | `/auth/refresh` | Refresh access token | No |
| POST | `/auth/logout` | Invalidate refresh token | No |

### Tasks
| Method | Endpoint | Description | Auth required |
|---|---|---|---|
| GET | `/tasks` | Get all tasks for user | Yes |
| POST | `/tasks` | Create a new task | Yes |
| GET | `/tasks/:id` | Get single task | Yes |
| PATCH | `/tasks/:id` | Update task | Yes |
| DELETE | `/tasks/:id` | Delete task | Yes |
| PATCH | `/tasks/:id/toggle` | Toggle completed status | Yes |

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (local or hosted)

---

### 1. Clone the repository

```bash
git clone https://github.com/Aaryash08/taskflow_backend.git
cd taskflow_backend
```

---

### 2. Backend setup

```bash
cd Task_Api
npm install
```

Create a `.env` file in the `Task_Api` folder:

```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/taskflow"
ACCESS_SECRET="your_access_token_secret"
REFRESH_SECRET="your_refresh_token_secret"
PORT=5000
```

Run database migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`

---

### 3. Frontend setup

```bash
cd task-frontend
npm install
```

Create a `.env.local` file in the `task-frontend` folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:3000`

---

## Database Schema

```prisma
model User {
  id        Int            @id @default(autoincrement())
  email     String         @unique
  password  String
  tasks     Task[]
  tokens    RefreshToken[]
  createdAt DateTime       @default(now())
}

model Task {
  id        Int      @id @default(autoincrement())
  title     String
  completed Boolean  @default(false)
  userId    Int
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}

model RefreshToken {
  id        Int      @id @default(autoincrement())
  token     String   @unique
  userId    Int
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}
```

---

## Environment Variables

### Backend (`Task_Api/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `ACCESS_SECRET` | Secret for signing JWT access tokens |
| `REFRESH_SECRET` | Secret for signing JWT refresh tokens |
| `PORT` | Port to run the server on (default: 5000) |

### Frontend (`task-frontend/.env.local`)
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API |

---
