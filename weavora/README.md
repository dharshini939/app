# Weavora

Phase 1 project setup organizing the **Frontend**, **Backend**, **Database**, and **Application** layers into a clean monorepo structure.

## Project Structure

```text
weavora/
├── frontend/          # React + Vite web application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
├── backend/           # Node.js + Express REST API
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   └── package.json
├── database/          # SQL schemas, migrations, and seed data
│   ├── migrations/
│   ├── seeds/
│   └── schema.sql
├── application/       # Flutter cross-platform mobile/desktop app
│   ├── lib/
│   │   ├── core/
│   │   ├── models/
│   │   ├── screens/
│   │   ├── services/
│   │   └── widgets/
│   ├── test/
│   └── pubspec.yaml
├── .env.example
└── .gitignore
```

## Quick Start

1. **Database**: Apply `database/schema.sql` (or `database/migrations/001_initial_schema.sql`) and optional `database/seeds/001_seed_data.sql` to PostgreSQL or SQLite.
2. **Backend**:
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
3. **Frontend**:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
4. **Application (Flutter)**:
   ```bash
   cd application
   flutter pub get
   flutter run
   ```
