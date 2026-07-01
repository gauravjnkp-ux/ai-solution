# AI-Solutions Website
**CET333 Product Development — Gaurav Kumar Sah**

A full-stack responsive web application for AI-Solutions, a Sunderland-based AI start-up.

---

## Tech Stack
- **Frontend:** React.js, React Router, Axios, CSS Modules
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Auth:** JWT (JSON Web Tokens) + bcryptjs

---

## Project Structure
```
ai-solutions/
├── client/          # React frontend
│   └── src/
│       ├── components/  # Navbar, Hero, Services, Chatbot, etc.
│       ├── pages/       # Home, AdminPage
│       └── assets/css/  # Global styles
├── server/          # Node/Express backend
│   ├── config/      # DB connection, init.sql
│   ├── controllers/ # Business logic
│   ├── middleware/  # JWT auth
│   └── routes/      # API routes
└── package.json     # Root scripts
```

---

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)

### 2. Database Setup
```bash
# Create the database and tables
psql -U postgres -f server/config/init.sql
```

### 3. Environment Variables
```bash
cd server
cp .env.example .env
# Edit .env with your PostgreSQL credentials and a JWT secret
```

### 4. Install Dependencies
```bash
# From the root folder
npm run install-all
```

### 5. Create Default Admin
```bash
# Start the server first, then run once:
curl -X POST http://localhost:5000/api/admin/seed
# This creates: username=admin, password=admin123
```

### 6. Run in Development
```bash
# From root — starts both server (port 5000) and React (port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/inquiries` | No | Submit a customer inquiry |
| GET | `/api/inquiries` | JWT | Get all inquiries (admin) |
| GET | `/api/inquiries/stats` | JWT | Dashboard statistics |
| PATCH | `/api/inquiries/:id/status` | JWT | Update inquiry status |
| POST | `/api/admin/login` | No | Admin login, returns JWT |
| POST | `/api/admin/seed` | No (dev only) | Create default admin |
| GET | `/api/health` | No | Health check |

---

## Admin Dashboard
- URL: `/admin`
- Default credentials: `admin` / `admin123`
- Features: view all inquiries, stats, mark as read, country count

---

## Chatbot
Rule-based virtual assistant (Aria) with keyword-matching FAQ responses. No external API required.

---

## Deployment Notes
- Build React: `npm run build` (creates `client/build/`)
- Serve static files from Express in production by adding `express.static` for the build folder
- Set `NODE_ENV=production` in `.env` for production settings
- Change default admin password immediately in production
