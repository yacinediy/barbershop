# Modern Barbershop Platform

A premium, full-stack barbershop application built with Next.js and SQLite.

## Features
- **Responsive Design**: Mobile-first, dark theme with gold accents for a premium masculine aesthetic.
- **Dynamic Content**: Services and products fetched from a local SQLite database (`barbershop.db`).
- **Server Components**: Optimized for SEO and performance using Next.js App Router.
- **Custom Styling**: Zero-runtime CSS variables for flexible theming without heavy frameworks.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open locally**:
    Visit [http://localhost:3000](http://localhost:3000).

## Database
The application uses `better-sqlite3` for a lightweight, file-based database.
- The database file `barbershop.db` is automatically created and seeded with initial data (Services, Products, Barbers) upon first run.
- Schema is defined in `src/lib/db.js`.

## Deployment
For production deployment on Vercel:
1.  Switch `src/lib/db.js` to use a cloud database like Neon (Postgres) or Turso (LibSQL) as file-based SQLite is not persistent on serverless functions.
2.  Run `npm run build` to generate static assets.

## Admin Access
(Coming soon) accessing `/admin` will require authentication set in the database. Default user is created in `users` table.
