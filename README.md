# Notes 2.0

A very simple note-taking application built as a learning project. Used Next.js, React, and PostgreSQL.

## Features

- Create and organize notes in folders
- Rich text editing
- Search functionality
- Modern UI with dark mode support

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd notes-2.0
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set up the database

Create a PostgreSQL database:

```bash
createdb notes_db
# or using psql
psql -c "CREATE DATABASE notes_db;"
```

Run the schema to create the necessary tables:

```bash
psql -d notes_db -f schema.sql
```

Or manually execute the SQL from `schema.sql` in your database.

### 4. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
# Database connection string
DATABASE_URL=postgresql://user:password@localhost:5432/notes_db

# Application URL (for local development)
NEXT_PUBLIC_URL=http://localhost:3000
```

**Important:** Never commit your `.env` file to version control. The `.env.example` file is provided as a template.

### 5. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_URL` | Public URL of the application | Yes |

For local development, `NEXT_PUBLIC_URL` should be `http://localhost:3000`.  
For production, set it to your deployed URL (e.g., `https://your-app.vercel.app`).

## Project Structure

```
notes-2.0/
├── app/                # Next.js app directory
│   ├── api/           # API routes
│   ├── folders/       # Folder pages
│   ├── notes/         # Note pages
│   └── types/         # TypeScript type definitions
├── components/         # React components
│   └── ui/           # UI components
├── lib/               # Utility functions and stores
├── schema.sql         # Database schema
└── .env.example       # Environment variables template
```

## Database Schema

The application uses two main tables:

- **folders**: Stores folder information (id, title, icon)
- **notes**: Stores notes (id, title, creation_date, content, folder_id)

See `schema.sql` for the complete schema definition.

## Deployment

### Deploy on Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard:
   - `DATABASE_URL`: Your production database URL
   - `NEXT_PUBLIC_URL`: Your Vercel deployment URL
4. Deploy!

**Note:** Make sure to set up your production PostgreSQL database before deploying. You can use services like:
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
