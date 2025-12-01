# DSA Duolingo - Full-Stack Learning Platform MVP

A comprehensive Data Structures and Algorithms learning platform inspired by Duolingo, featuring adaptive practice, analytics, gamification, and AI-powered tutoring.

## Features

### 🎯 Core Features

1. **Adaptive Practice Engine**
   - Tracks user performance (correctness, time, hints used)
   - Dynamically adapts problem difficulty based on skill level
   - Generates variant questions automatically
   - Pre-built problem ladders

2. **Deep Analytics Dashboard**
   - Topic-wise and subtopic-wise accuracy, speed, and attempts
   - Skill trends and readiness indicators
   - Company-specific skillset analysis (Google, Amazon, Microsoft, Meta)

3. **Code Submission & Feedback**
   - JavaScript code editor with syntax highlighting
   - Backend test execution
   - Stepwise hints system
   - Static code analysis with improvement suggestions

4. **Localization**
   - Bilingual UI (English & Hinglish)
   - Solution notes in both languages

5. **Study Plan & Gamification**
   - Auto-generated personalized daily/weekly practice plans
   - Streak tracking
   - XP system and leveling
   - Badges and achievements
   - Leaderboard

6. **AI-Powered Tutor Chatbot**
   - Conversational AI for doubts and hints
   - Concept explanations in Hinglish/English
   - Context-aware responses

7. **Peer Collaboration**
   - Peer code review system
   - Discussion forums
   - Upvoting/downvoting

8. **Offline Support**
   - Downloadable problem sets
   - Responsive/mobile-first UI

9. **Integration & Mentor Mode**
   - CP platform sync (LeetCode, Codeforces, CodeChef)
   - Mentor dashboard with heatmaps
   - Batch progress alerts

## Tech Stack

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React** with Vite
- **React Router** for navigation
- **Context API** for state management
- **TailwindCSS** for styling
- **Axios** for API calls

## Project Structure

```
DSA-DUOLINGO-MVP/
├── backend/
│   ├── controllers/       # Route controllers
│   ├── middleware/         # Auth & error middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── services/          # Business logic (AdaptiveEngine, CodeAnalysis, AITutor)
│   └── server.js          # Express server
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # Context providers (Auth, Language)
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Seed Data

To populate the database with sample problems and data, run the seed script:

```bash
cd backend
node seed.js
```

This will create:
- Sample problems across different topics and difficulties
- Test users (optional)
- Sample submissions and progress data

### Manual Seed Data

You can also manually add problems via the API or MongoDB:

```javascript
// Example problem structure
{
  "title": "Two Sum",
  "slug": "two-sum",
  "description": {
    "en": "Given an array of integers...",
    "hinglish": "Ek array diya hai integers ka..."
  },
  "difficulty": "easy",
  "topics": ["arrays", "hash-map"],
  "testCases": [
    {
      "input": "[2,7,11,15]",
      "expectedOutput": "[0,1]"
    }
  ],
  "hints": [
    {
      "level": 1,
      "hint": {
        "en": "Try using a hash map",
        "hinglish": "Hash map use karo"
      }
    }
  ]
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Problems
- `GET /api/problems` - Get all problems (with filters)
- `GET /api/problems/:id` - Get problem by ID
- `GET /api/problems/next` - Get next adaptive problem (protected)
- `GET /api/problems/variant/:problemId` - Get variant problem (protected)

### Submissions
- `POST /api/submissions` - Submit code (protected)
- `GET /api/submissions` - Get user submissions (protected)
- `GET /api/submissions/:id` - Get submission details (protected)

### Analytics
- `GET /api/analytics/topics` - Get topic analytics (protected)
- `GET /api/analytics/skill-profile` - Get skill profile (protected)
- `GET /api/analytics/company/:company` - Get company readiness (protected)
- `GET /api/analytics/trends` - Get progress trends (protected)

### Study Plans
- `POST /api/study-plans/generate` - Generate study plan (protected)
- `GET /api/study-plans` - Get user study plans (protected)
- `GET /api/study-plans/:id` - Get study plan details (protected)

### Tutor
- `POST /api/tutor/session` - Create tutor session (protected)
- `POST /api/tutor/message` - Send message to tutor (protected)
- `GET /api/tutor/sessions` - Get all sessions (protected)

### Community
- `GET /api/community/forum` - Get forum posts
- `POST /api/community/forum` - Create forum post (protected)
- `POST /api/community/peer-review` - Create peer review (protected)

### Users
- `GET /api/users/leaderboard` - Get leaderboard
- `GET /api/users/stats` - Get user stats (protected)
- `PUT /api/users/profile` - Update profile (protected)

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Development

### Backend Development
- Uses nodemon for auto-reload
- ES6 modules (import/export)
- MongoDB connection with Mongoose

### Frontend Development
- Vite for fast HMR
- React 19
- TailwindCSS for styling
- Context API for state management

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The build output will be in `frontend/dist/`

## Key Features Implementation

### Adaptive Engine
- Located in `backend/services/adaptiveEngine.js`
- Calculates skill levels based on performance
- Selects problems based on weakest topics
- Updates progress metrics automatically

### Code Analysis
- Located in `backend/services/codeAnalysis.js`
- Provides static analysis feedback
- Suggests improvements for code quality

### AI Tutor
- Located in `backend/services/aiTutorService.js`
- Rule-based system (can be replaced with OpenAI/Anthropic API)
- Supports Hinglish and English

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for DSA learners

