# Water Assessment Project

Full-stack application with React + TypeScript frontend, Node.js + TypeScript backend, and SQLite database.

## Project Structure

```
water_asses/
├── frontend/          # React + TypeScript + Vite
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/           # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── index.ts
│   │   ├── database/
│   │   ├── routes/
│   │   ├── controllers/
│   │   └── models/
│   └── package.json
└── README.md
```

## Setup Instructions

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

### Backend

```bash
cd backend
cp .env.example .env  # Create your .env file
npm install
npm run dev
```

The backend will run on `http://localhost:3000`

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build

## Database

The project uses SQLite as the database. The database file will be created automatically in the `backend/` directory when you first run the server.

To add tables, modify `backend/src/database/init.ts` and call the initialization function from your main server file.
