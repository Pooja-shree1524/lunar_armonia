# Lunar Arumonia - Women's Hormonal Health Platform

A full-stack web application built with React + Node.js for managing hormonal health.

## Project Structure

```
lunar-arumonia/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/    # UI, layout, chat components
│   │   ├── pages/         # All page components
│   │   ├── hooks/         # Custom hooks (useAuth)
│   │   ├── store/         # Zustand state management
│   │   ├── api/           # API utilities
│   │   └── App.jsx        # Main app with routing
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
└── server/          # Express backend
    ├── routes/      # API routes
    ├── middleware/  # Auth, error handling
    ├── prisma/      # Database schema
    ├── index.js     # Main server
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### Backend Setup

```bash
cd server
npm install

# Set up environment
cp .env.example .env
# Edit .env with your database URL

# Setup database
npx prisma migrate dev

npm run dev
```

Backend runs on `http://localhost:5000`

## Features

- 🔐 JWT authentication with httpOnly cookies
- 👩‍⚕️ 8+ hormonal conditions library
- 🩺 Symptom checker with AI analysis
- 📊 Lab reports with health insights
- 📈 Symptom tracking dashboard
- 💬 AI chatbot integration (ready)
- 📧 Newsletter subscription
- 🎨 Beautiful, responsive design

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router
- Recharts (charting)
- Zustand (state)
- Axios (HTTP)

**Backend:**
- Node.js + Express
- PostgreSQL
- Prisma ORM
- JWT
- bcryptjs (password hashing)

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### User
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `DELETE /api/user/account` - Delete account

### Symptoms
- `POST /api/symptom-check` - Log symptom
- `POST /api/symptom-check/check` - Analyze symptoms

### Lab Reports
- `POST /api/lab-reports/upload` - Upload report
- `GET /api/lab-reports` - Get reports
- `DELETE /api/lab-reports/:id` - Delete report

### Chat
- `POST /api/chat` - Send message
- `GET /api/chat/conversations` - Get conversations

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe

## Design System

**Colors:**
- Blush: #F7D6E0
- Rose: #E8A0B4
- Mauve: #C87BA0
- Lavender: #EAE0F5
- Lilac: #C3A8D1
- Sage: #D4EAD1

**Fonts:**
- Headings: Cormorant Garamond
- Body: DM Sans

## Environment Variables

### Server (.env)
```
DATABASE_URL=postgresql://...
JWT_SECRET=your_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
```

## Development Notes

- All pages are mobile-responsive
- Authentication uses JWT in httpOnly cookies
- Database uses Prisma for type-safe queries
- UI components are reusable and customizable
- Chat integration is ready for your bot API

## Future Enhancements

- [ ] Real AI chatbot integration
- [ ] Advanced health insights
- [ ] Wearable device integration
- [ ] Doctor consultation booking
- [ ] Mobile app (React Native)

---

**Lunar Arumonia — Know Your Hormones. Own Your Health.** 🌙
