# Slooze — Commodities Management

A front-end challenge implementation built with Next.js 14, TypeScript, Tailwind CSS and Apollo Client.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Accounts

| Role         | Email                  | Password     |
|--------------|------------------------|--------------|
| Manager      | manager@slooze.com     | manager123   |
| Store Keeper | keeper@slooze.com      | keeper123    |

> No backend needed — the app ships with a built-in mock GraphQL API at `/api/graphql`.

---

## Features

- **Login** — email/password auth with role detection
- **Dashboard** — charts and stats, visible to Managers only
- **Products** — view all commodities (both roles); add/edit (Manager only)
- **Light / Dark mode** — toggle in the navbar, persisted to localStorage
- **Role-based menu** — Store Keepers don't see the Dashboard link
- **Route guard** — middleware redirects unauthorised access server-side

---

## Project Structure

```
src/
├── app/
│   ├── api/graphql/       # Mock GraphQL API (no backend required)
│   ├── (auth)/login/      # Login page
│   └── (protected)/       # Dashboard + Products (auth-gated)
├── components/
│   ├── dashboard/         # Stat cards, charts, performance bars
│   ├── products/          # Table + add/edit form
│   └── ui/                # Button, Input, Card, Modal, Toast…
├── context/               # AuthContext (user + role state)
├── lib/                   # Apollo client, GraphQL queries, utils
├── providers/             # ThemeProvider + ApolloProvider wrapper
└── middleware.ts          # Server-side route protection
```

---

## Tech Stack

| Layer    | Tech                                      |
|----------|-------------------------------------------|
| Framework | Next.js 14 (App Router)                  |
| Language  | TypeScript                               |
| Styling   | Tailwind CSS + next-themes (dark mode)   |
| API       | Apollo Client + GraphQL                  |
| Forms     | react-hook-form + zod                    |
| Charts    | Recharts                                 |
