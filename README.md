# TaskFlow – Task Manager Frontend

# Resultprep Frontend Assignment

TaskFlow is a modern, monochrome SaaS-style task manager dashboard built with **React**, **Vite**, and **TailwindCSS**. It provides a clean interface for managing tasks with authentication, a dashboard, and API integration.

## Tech stack

- **React + Vite**
- **TailwindCSS**
- **React Router**
- **Axios**
- **Jest + React Testing Library**

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Task Management
![Tasks](screenshots/tasks.png)

## Features

- Landing page with hero, features, and CTA
- Authentication pages (login & register) with validation and API error handling
- Protected dashboard route
- Sidebar layout with statistics, task list, and create/edit task modal
- JWT stored in `localStorage` and sent via `Authorization` header
- Loading states, empty states, and inline error messaging

## Getting started

### Installation

```bash
npm install
```

### Environment variables

Copy `.env.example` to `.env` and set the API URL:

```bash
cp .env.example .env
```

Update `.env`:

```bash
VITE_API_URL=http://localhost:4000
```

This value is used by the Axios client via `import.meta.env.VITE_API_URL`.

### Running the app

```bash
npm run dev
```

Then open the printed local URL (for example `http://localhost:5173`).

### Running tests

Jest is configured via `jest.config.cjs` with React Testing Library.

```bash
npm test
```

## API contract

The frontend expects the following endpoints, all relative to `VITE_API_URL`:

- `POST /auth/register`
- `POST /auth/login`
- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

Authentication responses should include a `token` field (JWT). Task objects are expected to include:

```json
{
  "id": "string-or-number",
  "title": "string",
  "description": "string",
  "status": "pending or completed"
}
```

## Security

- JWT token is stored in `localStorage` via helpers in `src/utils/auth.js`
- Dashboard route (`/dashboard`) is protected and redirects unauthenticated users to `/login`
- API base URL is never hardcoded; it always comes from `import.meta.env.VITE_API_URL`

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
