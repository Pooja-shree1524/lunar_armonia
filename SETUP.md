# � Lunar Arumonia - Quick Start Guide

Complete full-stack application for women's hormonal health. This guide will get you up and running in 10 minutes.

## Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **PostgreSQL** 12+ ([Download](https://www.postgresql.org/download/))

## Installation & Setup

### Step 1: Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE lunar_arumonia;

# Exit
\q
```

### Step 2: Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database details
# DATABASE_URL=postgresql://username:password@localhost:5432/lunar_arumonia
# JWT_SECRET=choose_a_strong_secret_key
```

```bash
# Run database migrations
npx prisma migrate dev --name init

# Start development server
npm run dev
```

✅ Backend running on **http://localhost:5000**

### Step 3: Frontend Setup

```bash
cd ../client

# Install dependencies
npm install

# Create .env file (optional, defaults work)
cp .env.example .env

# Start development server
npm run dev
```

✅ Frontend running on **http://localhost:5173**

## Using the Application

### 1. Landing Page
Visit `http://localhost:5173/` - See the beautiful hero section and conditions overview

### 2. Sign Up
- Click "Get Started" button
- Fill in name, email, password, and primary health concern
- Agree to terms

### 3. Onboarding Wizard
After signup, complete the 4-step onboarding:
1. Select your conditions
2. Select current symptoms
3. Select health goals
4. Confirm and redirect to dashboard

### 4. Dashboard
- View your health score
- See current cycle phase
- Check active conditions
- Access quick actions

### 5. Features to Explore

**Symptom Checker** (`/symptom-checker`)
- Select symptoms
- Rate severity
- Get possible causes and recommended tests

**Lab Reports** (`/lab-reports`)
- Upload or manually enter lab results
- See color-coded health status
- Get plain-language explanations

**Conditions** (`/conditions/:slug`)
- Deep dive into specific conditions
- See symptoms, tests, treatments
- Get diet and lifestyle recommendations

**Resources** (`/resources`)
- Browse health articles
- Filter by category
- Read expert-written content

**Chat** (`/chat`)
- Interact with Lunar Arumonia AI (placeholder ready)
- Ask about your hormonal health
- Get personalized responses (ready for bot integration)

**Settings** (`/settings`)
- Update profile information
- Manage health preferences
- Change password
- Delete account

## API Endpoints Reference

### Authentication
```
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/logout
```

### User Management
```
GET    /api/user/profile
PUT    /api/user/profile
DELETE /api/user/account
```

### Symptoms
```
POST   /api/symptom-check
GET    /api/symptom-check/history
POST   /api/symptom-check/check
```

### Lab Reports
```
POST   /api/lab-reports/upload
GET    /api/lab-reports
DELETE /api/lab-reports/:id
```

### Chat
```
POST   /api/chat
GET    /api/chat/conversations
GET    /api/chat/conversations/:id
```

### Newsletter
```
POST   /api/newsletter/subscribe
```

### Onboarding
```
POST   /api/onboarding/complete
```

## Database Schema

**User** - Stores user profile, health conditions, goals
**SymptomLog** - Tracks symptom logs over time
**LabReport** - Stores uploaded lab reports and parsed data
**Conversation** - Chat conversation history
**Message** - Individual chat messages
**Newsletter** - Newsletter subscribers

## Customization

### Colors (Tailwind Config)
Edit `client/tailwind.config.js` to customize pastel colors:
- Blush, Rose, Mauve, Lavender, Lilac, Sage, Cream

### Fonts
Already configured with Google Fonts:
- Headings: Cormorant Garamond
- Body: DM Sans

### API URLs
Frontend automatically proxies `/api/*` to backend (see `vite.config.js`)

## Integrating Your Chatbot

1. Edit `server/routes/chat.js`
2. Replace the placeholder in the `/api/chat` endpoint:
   ```javascript
   // Replace this:
   const botReply = 'Lunar Arumonia AI is coming soon! Stay tuned.'
   
   // With your API call:
   const botReply = await callYourChatbotAPI(message, context)
   ```
3. The context includes user's conditions and recent symptoms

## Testing

### Create Test User
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "primaryConcern": "PCOS"
  }'
```

### Test Protected Endpoint
```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Cookie: token=YOUR_TOKEN_HERE"
```

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Run `npx prisma db push` to sync schema

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Change port in `vite.config.js`

### Cors Errors
- Ensure CLIENT_URL matches frontend URL
- Check backend CORS configuration

### Module Not Found
- Run `npm install` in both client and server
- Clear node_modules: `rm -rf node_modules && npm install`

## Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Upload dist/ folder to Vercel
```

### Backend (Render, Railway, Heroku)
```bash
cd server
npm run build  # or just push code
# Set environment variables on platform
# Run: npx prisma migrate deploy
```

## Features Checklist

- ✅ Full authentication system (JWT + httpOnly cookies)
- ✅ 8 hormonal conditions with detailed info
- ✅ 3-step symptom checker
- ✅ Lab report management
- ✅ Health dashboard with charts
- ✅ Cycle phase tracking
- ✅ Newsletter subscription
- ✅ User onboarding wizard
- ✅ Settings and account management
- ✅ AI chat integration ready
- ✅ Fully responsive design
- ✅ Professional UI kit

## Next Steps

1. ✅ Get the app running locally
2. ✅ Test all features
3. ✅ Customize colors/fonts/content
4. ✅ Integrate your chatbot
5. 📋 Add more health conditions
6. 📋 Connect to real data sources
7. 📋 Deploy to production

## Support

For questions about specific features, check:
- `README.md` - Project overview
- `client/src/` - Component documentation in code
- `server/routes/` - API endpoint details

---

**🌸 Know Your Hormones. Own Your Health.**

Happy building! 💜
