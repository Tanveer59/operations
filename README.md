# EPMS — Etsy Production Management System

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The development administrator is `admin@epms.local` with password `ChangeMe123!`. Before deployment, set `AUTH_SECRET`, `ADMIN_EMAIL`, and a bcrypt `ADMIN_PASSWORD_HASH` environment variable. Never use the development password in production.

## Project structure

- `app/` contains App Router routes, global states, and route groups.
- `components/` contains reusable presentation components.
- `features/` contains isolated application modules; Settings is the first implemented module.
- `lib/excel/` is the only layer permitted to read or write the workbook.
- `lib/upload.ts` provides server-side upload persistence.
- `types/` contains shared strict TypeScript models.
- `database/production.xlsx` is created on first storage access.

## Excel storage

`excelDb` exposes typed read, write, insert, update, delete, find, and backup operations. It creates the workbook and the Users, Settings, Orders, Products, Resources, Inventory, Expenses, Tasks, and Logs sheets automatically. Feature services call this abstraction rather than manipulating ExcelJS directly.

## Authentication

Auth.js credentials authentication protects dashboard routes through Next.js `proxy.ts`. The single administrator account uses bcrypt password verification and JWT sessions. Login and logout are available now; user management intentionally belongs to a future module.

## Future modules

Orders, Products, Production, Inventory, Resources, Finance, Reports, Operations Assistant, AI Assistant, and Etsy API integrations can be added as feature folders without changing the foundation.

