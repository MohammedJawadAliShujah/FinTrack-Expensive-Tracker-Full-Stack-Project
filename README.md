# 💰 FinTrack — Personal Expense Tracker

A modern, production-ready full-stack expense tracking application built with React, Node.js, Express, and MongoDB.

![React](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen) ![JWT](https://img.shields.io/badge/Auth-JWT-orange)

## ✨ Features

- **Authentication** — Register, Login, JWT-based auth, persistent sessions
- **Dashboard** — Financial summary cards, recent transactions, quick actions
- **Transactions** — Full CRUD with search, filters, sorting, pagination
- **Analytics** — Interactive pie, bar, and area charts (Recharts)
- **Dark/Light Mode** — Toggle with system preference detection
- **Export** — Download transactions as PDF or Excel
- **Responsive** — Mobile-first with bottom nav, desktop sidebar
- **Security** — Bcrypt password hashing, protected routes, validation

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS v4, React Router v6 |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Export | jsPDF, xlsx |

## 📁 Project Structure

```
G1/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth & Theme contexts
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   └── utils/           # Helpers, formatters, export
│   └── ...
├── server/                  # Express Backend
│   ├── config/              # Database config
│   ├── controllers/         # Route handlers
│   ├── middleware/           # Auth, error, validation
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   └── utils/               # Token generation
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment

**Backend** (`server/.env`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Start the App

```bash
# Terminal 1 — Start backend
cd server
npm run dev

# Terminal 2 — Start frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## 📡 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/change-password` | Change password |

### Transactions
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/transactions` | Get all (paginated, filtered) |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

### Analytics
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/analytics/summary` | Financial summary |
| GET | `/api/analytics/categories` | Category breakdown |
| GET | `/api/analytics/monthly` | Monthly trends |

## 🎨 Pages

- **Landing** — Hero, features, stats, CTAs
- **Login/Register** — Auth forms with validation
- **Dashboard** — Summary cards, recent transactions
- **Transactions** — Full CRUD, search, filters
- **Analytics** — Interactive charts
- **Profile** — View/edit user info
- **Settings** — Theme, password, export

## 📄 License

MIT
