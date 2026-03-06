# Developer Portfolio Monorepo

Modern developer portfolio with a public React site, a React admin dashboard, and a Laravel API backend.

## Folder structure

```text
.
├── backend
│   ├── app
│   │   ├── Http/Controllers/Api
│   │   ├── Http/Middleware
│   │   └── Models
│   ├── database
│   │   ├── migrations
│   │   └── seeders
│   └── routes
│       └── api.php
├── frontend
│   ├── public
│   └── src
│       ├── api
│       ├── components
│       ├── context
│       ├── layouts
│       ├── pages
│       └── types
└── README.md
```

## Features

- Public portfolio pages: home, about, skills, projects, blog, contact
- React admin dashboard with login, overview, projects, blog posts, skills, and about management
- Laravel REST API with token-based admin authentication
- MySQL-ready schema for `users`, `projects`, `blogs`, `skills`, `messages`, and `about`
- Seeded example content plus a generated SVG developer avatar
- Framer Motion transitions, responsive layout, reusable UI components, theme toggle, and basic SEO metadata

## Backend setup

1. Create a MySQL database named `developer_portfolio`.
2. In `backend/`, install dependencies:

```bash
composer install
```

3. Copy env values if needed and generate an app key:

```bash
cp .env.example .env
php artisan key:generate
```

4. Run migrations and seed example content:

```bash
php artisan migrate --seed
```

5. Start the API:

```bash
php artisan serve
```

Seeded admin credentials:

- Email: `admin@portfolio.dev`
- Password: `password123`

## Frontend setup

1. In `frontend/`, install dependencies:

```bash
npm install
```

2. Create the frontend env file:

```bash
cp .env.example .env
```

3. Start the Vite dev server:

```bash
npm run dev
```

The site runs at `http://127.0.0.1:5173` and expects the API at `http://127.0.0.1:8000/api`.

## API endpoints

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/projects`
- `GET /api/projects/{slug}`
- `GET /api/blogs`
- `GET /api/blogs/{slug}`
- `GET /api/skills`
- `GET /api/about`
- `POST /api/contact`
- `GET /api/admin/dashboard`
- `GET|POST|PUT|DELETE /api/admin/projects`
- `GET|POST|PUT|DELETE /api/admin/blogs`
- `GET|POST|PUT|DELETE /api/admin/skills`
- `GET|PUT /api/admin/about`

## Notes

- Image management is handled through project image URL arrays and the about avatar URL field.
- The frontend API client includes fallback content so the UI still renders during local frontend-only work.
- If Composer cannot install Laravel packages from cache in this environment, rerun `composer install` on a machine with internet access before running Artisan commands.
