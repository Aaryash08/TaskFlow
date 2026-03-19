# TaskFlow Frontend

A modern Next.js 14 (App Router) + TypeScript task management frontend.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables design system
- **HTTP Client**: Axios (with auto token refresh interceptor)
- **Forms**: React Hook Form
- **Notifications**: React Hot Toast
- **Icons**: Lucide React
- **Auth storage**: js-cookie

## Features

- ✅ Login & Registration pages
- ✅ JWT access token + refresh token logic (auto-refresh on 401)
- ✅ Task dashboard with live stats
- ✅ Create / Edit / Delete tasks via modals
- ✅ Toggle task status (Pending → In Progress → Completed)
- ✅ Search + filter by status and priority
- ✅ Toast notifications for all CRUD operations
- ✅ Responsive — mobile-first grid layout
- ✅ Auth guard on protected routes

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your backend API URL:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
task-frontend/
├── app/
│   ├── layout.tsx          # Root layout with Toaster
│   ├── page.tsx            # Redirects to /dashboard
│   ├── globals.css         # Design system + Tailwind
│   ├── login/page.tsx      # Login page
│   ├── register/page.tsx   # Registration page
│   └── dashboard/page.tsx  # Main task dashboard
├── components/
│   ├── auth/
│   │   └── AuthGuard.tsx   # Protects authenticated routes
│   ├── layout/
│   │   └── Navbar.tsx      # Top navigation bar
│   └── tasks/
│       ├── TaskCard.tsx    # Individual task card
│       ├── TaskForm.tsx    # Create/edit modal form
│       ├── TaskBadge.tsx   # Status & priority badges
│       ├── FilterBar.tsx   # Search + filter UI
│       ├── StatsBar.tsx    # Dashboard stats overview
│       ├── DeleteConfirm.tsx # Delete confirmation modal
│       └── EmptyState.tsx  # Empty list state
├── hooks/
│   ├── useAuth.ts          # Auth state + login/register/logout
│   └── useTasks.ts         # Task CRUD + filtering
├── lib/
│   ├── api.ts              # Axios instance + interceptors
│   ├── auth.ts             # Auth API service
│   ├── tasks.ts            # Tasks API service
│   └── utils.ts            # cn(), formatDate(), getErrorMessage()
└── types/
    └── index.ts            # Shared TypeScript interfaces
```

## API Endpoints Expected

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login (form-encoded) |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout |
| GET | `/auth/me` | Get current user |
| GET | `/tasks` | List all tasks |
| POST | `/tasks` | Create task |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |

## Build for Production

```bash
npm run build
npm start
```
