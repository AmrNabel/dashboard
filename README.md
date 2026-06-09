# Mini Shop — Admin Dashboard

React + Vite + TypeScript + Tailwind CSS admin dashboard.

## Setup

```bash
npm install
cp .env.example .env
# Fill in your Supabase credentials
npm run dev
```

## Environment Variables

```
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_API_URL=http://localhost:3000
```

## Test Credentials (Admin only)

| Role | Email | Password |
|---|---|---|
| Admin | admin@minishop.com | Admin123! |

## Features

- **Login**: Supabase Auth, admin-only access guard
- **Dashboard**: KPI cards (orders today, revenue, active products, total orders) + recent orders table
- **Products**: Full CRUD table with create/edit modal, image upload, active toggle, soft delete
- **Orders**: Paginated table with status filter, expandable order detail rows, inline status update
- **Dark/Light theme** toggle with system preference detection
- **Loading skeletons** and **toast notifications** on all actions
- **Responsive**: Sidebar navigation with mobile overlay drawer

## Tech Stack

- React 19 + Vite + Tailwind CSS v4
- TypeScript + React Router v6
- TanStack Query + Axios
- Supabase JS + React Hot Toast
