# MiniShop Admin Dashboard

A React + Vite + TypeScript + Tailwind CSS admin dashboard for managing a Mini Shop.

## Features

- **Dashboard** - KPI cards (orders today, revenue, active products, total orders) and recent orders table
- **Products** - Full CRUD with search, create/edit modal, image upload (Supabase Storage or URL), active/inactive toggle
- **Orders** - Orders table with status filter tabs, expandable row for order items, inline status update
- **Authentication** - JWT-based login with admin role check, persisted session
- **Dark mode** - System preference detection + manual toggle, persisted to localStorage
- **Responsive** - Mobile-friendly collapsible sidebar

## Tech Stack

- React 19 + TypeScript
- Vite 8 with `@tailwindcss/vite` plugin
- Tailwind CSS v4
- React Router v6
- TanStack Query v5
- Axios with auth interceptors
- Supabase JS client
- react-hot-toast
- lucide-react icons

## Setup

1. Copy the example env file and fill in your values:
   ```bash
   cp .env.example .env
   ```

2. Set the required environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   VITE_API_URL=http://localhost:3000
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the dev server:
   ```bash
   npm run dev
   ```

   The dashboard will be available at http://localhost:5173

## Default Admin Credentials

```
Email:    admin@minishop.com
Password: Admin123!
```

> These credentials are displayed on the login page for convenience. Remove this hint in production.

## API Requirements

The dashboard expects a REST API at `VITE_API_URL` with the following endpoints:

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/login` | Login, returns `{ token, user }` |
| GET | `/products` | List products, supports `?search=&limit=` |
| POST | `/products` | Create product |
| PATCH | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |
| GET | `/orders` | List orders, supports `?status=&limit=` |
| PATCH | `/orders/:id/status` | Update order status |

Products and orders responses should follow the shape:
```json
{ "data": [...], "pagination": { "page": 1, "limit": 50, "total": 100, "totalPages": 2 } }
```

## Build

```bash
npm run build
```

Output is in the `dist/` folder.
