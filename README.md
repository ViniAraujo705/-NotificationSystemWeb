# Notification System Web Dashboard

This repository contains a modern web dashboard for monitoring and managing a notification system (email, SMS, push, and websocket channels).  
It is built with **React**, **Vite**, **TypeScript**, **shadcn/ui**, and **React Query**.

> Frontend only: this project focuses on the web interface.  
> When no backend URL is configured, the app uses **mock data** so you can explore the UI immediately.

---

## Features

- **Dashboard overview**
  - Sent notifications today
  - Success rate
  - Failed notifications
  - Queue size and worker status
- **Notifications list**
  - List and filter notifications by channel and status
- **Send notification**
  - Form to send notifications to one or more recipients
  - Supports multiple channels (EMAIL, SMS, PUSH, WS)
  - Priority and optional scheduled time
- **Queue monitoring**
  - View messages in the processing queue
- **Templates management**
  - List and manage notification templates
- **System logs**
  - Display logs with levels (info, warn, error)
- **Settings**
  - Editable configuration sections (e.g. providers, API keys, etc.)

---

## Tech Stack

- **Build tool**: Vite
- **Language**: TypeScript
- **UI library**: React 18
- **UI components**: shadcn/ui (Radix UI + Tailwind)
- **State & data fetching**: @tanstack/react-query
- **Routing**: react-router-dom
- **Charts**: recharts

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended)
- **npm** (or another package manager like yarn/pnpm, if you prefer)

### Install dependencies

From the project root:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

By default Vite will start on something like:

- `http://localhost:5173`

Open this URL in your browser to access the dashboard.

---

## API & Mock Data

The frontend uses a small HTTP client wrapper in `src/services/api.ts`.

- If the environment variable **`VITE_API_URL`** is **not** set, the app falls back to **mock data**.
- If you define `VITE_API_URL`, all API calls will be sent to your backend.

### Configure API base URL

Create a `.env` file in the project root:

```bash
VITE_API_URL=http://localhost:3000
```

Then restart the dev server:

```bash
npm run dev
```

Now the frontend will call your backend instead of using mock data.

---

## Database Connection (Backend)

This repository is primarily the **frontend**, but a basic database connection helper for a Node.js backend using PostgreSQL is included in:

- `server/db/connection.ts`

It exposes:

- `getClient()` – get a pooled client.
- `query()` – helper to run queries with automatic connection release.
- `closePool()` – gracefully close the pool.

To use it, you need:

1. A PostgreSQL database.
2. A `DATABASE_URL` environment variable configured in your backend runtime, for example:

```bash
DATABASE_URL=postgres://user:password@localhost:5432/your_database
```

You are free to structure your backend (Express, NestJS, etc.) on top of this helper and expose HTTP endpoints that the frontend can call via `VITE_API_URL`.

---

## Scripts

From `package.json`:

- `npm run dev` – start Vite dev server.
- `npm run build` – build for production.
- `npm run build:dev` – build using development mode.
- `npm run preview` – preview the production build.
- `npm run lint` – run ESLint.
- `npm run test` – run tests once with Vitest.
- `npm run test:watch` – run tests in watch mode.

---

## Project Structure (Main Folders)

High-level overview of the important folders under `src/`:

- `pages/` – top-level pages (Dashboard, NotificationsList, SendNotification, etc.).
- `components/` – shared components and layout (including shadcn/ui components).
- `services/` – API client and potential data access helpers.
- `types/` – shared TypeScript types and interfaces (notifications, logs, templates, etc.).
- `hooks/` – custom React hooks.
- `lib/` – utility functions and mock data.

---

## Git & Contribution

This project is configured to be pushed to the following GitHub repository:

- `https://github.com/ViniAraujo705/-NotificationSystemWeb.git`

Commits in this project follow **English** message conventions.  
Example:

- `chore: initialize notification web dashboard`
- `feat: add queue monitoring page`
- `fix: handle api error on send notification`

Feel free to fork, open issues, or submit pull requests with improvements.

---

## License

You can choose the license that best fits your use case (MIT, Apache-2.0, etc.).  
If you want, you can add a `LICENSE` file and reference it here.

# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
