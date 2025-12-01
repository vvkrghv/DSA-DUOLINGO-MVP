# Testing Guide - DSA Duolingo MVP

## Step 1: Seed the Database

First, populate the database with sample problems:

```bash
cd backend
npm run seed
```

This will create:
- 5 sample problems (Two Sum, Best Time to Buy/Sell Stock, Valid Parentheses, Maximum Subarray, Binary Tree Inorder)
- A test user (test@example.com / password123)

## Step 2: Start the Backend Server

```bash
cd backend
npm run dev
```

You should see:
- ✅ MongoDB Connected
- 🚀 Server running on port 5000

## Step 3: Start the Frontend Server

Open a **new terminal**:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port)

## Step 4: Testing Checklist

### ✅ Authentication
1. **Register a New User**
   - Go to `/register`
   - Fill in: username, email, password, full name
   - Should redirect to dashboard after registration

2. **Login**
   - Go to `/login`
   - Use test credentials: `test@example.com` / `password123`
   - Or use your newly registered account
   - Should redirect to dashboard

3. **Protected Routes**
   - Try accessing `/practice` without logging in
   - Should redirect to login page

### ✅ Dashboard
1. **View Stats**
   - After login, you should see:
     - Total Problems attempted
     - Solved count
     - Accuracy percentage
     - Current streak
     - XP and Level

2. **Quick Actions**
   - Click "Next Problem" → should go to practice
   - Click "View Analytics" → should show analytics page
   - Click "Generate Study Plan" → should show study plan page

### ✅ Practice (Problem Solving)
1. **Browse Problems**
   - Go to `/practice`
   - See list of problems
   - Filter by topic, difficulty, or search

2. **Solve a Problem**
   - Click on any problem (e.g., "Two Sum")
   - See problem description (English/Hinglish)
   - View examples
   - Use hints (click "Hints" button)
   - Write code in the editor
   - Click "Run" to test locally
   - Click "Submit" to submit solution
   - See test results and feedback

3. **Code Feedback**
   - After submission, check:
     - Test case results (passed/failed)
     - Code quality score
     - Suggestions for improvement
     - XP earned

### ✅ Analytics
1. **Topic Analytics**
   - Go to `/analytics`
   - View topic-wise performance
   - See accuracy, attempts, average time
   - Check skill levels (beginner/intermediate/advanced/expert)
   - View mastery scores

2. **Skill Profile**
   - See strongest topics
   - See weakest topics
   - View progress trends

### ✅ Study Plan
1. **Generate Plan**
   - Go to `/study-plan`
   - Select plan type (Daily/Weekly)
   - Set duration (e.g., 7 days)
   - Click "Generate Study Plan"
   - See scheduled problems for each day

2. **Track Progress**
   - View daily/weekly schedule
   - See completion status
   - Track XP targets

### ✅ Leaderboard
1. **View Rankings**
   - Go to `/leaderboard`
   - See top users by XP, Streak, or Level
   - Check your ranking

### ✅ Profile
1. **View Profile**
   - Go to `/profile`
   - See your statistics
   - View gamification stats (XP, Level, Streak, Badges)

2. **Update Profile**
   - Click "Edit"
   - Change full name
   - Change language preference (English/Hinglish)
   - Click "Save"

### ✅ Community
1. **Forum Posts**
   - Go to `/community`
   - View existing posts
   - Create a new post
   - Add comments
   - Upvote/downvote posts

### ✅ AI Tutor
1. **Chat with Tutor**
   - Go to `/tutor`
   - Start a new session
   - Ask questions like:
     - "What is two pointers technique?"
     - "Give me a hint for this problem"
     - "Explain dynamic programming"
   - Switch between English and Hinglish

### ✅ Localization
1. **Language Switching**
   - Click language dropdown in navbar
   - Switch between English and Hinglish
   - All UI text should change
   - Problem descriptions should change
   - AI tutor responses should change

## Step 5: Test Adaptive Features

1. **Solve Multiple Problems**
   - Solve 2-3 easy problems correctly
   - Check analytics - should show improved mastery
   - Get next problem - should adapt difficulty

2. **Use Hints**
   - Solve a problem using hints
   - Check that XP is reduced
   - See hint usage in analytics

3. **Track Streak**
   - Solve a problem today
   - Check streak increases
   - Dashboard should show streak 🔥

## Step 6: Test Error Handling

1. **Invalid Login**
   - Try wrong password
   - Should show error message

2. **Code Submission Errors**
   - Submit code with syntax errors
   - Should show runtime error
   - Submit wrong solution
   - Should show test case failures

## Expected Behavior

### ✅ Working Features
- User registration and login
- JWT authentication
- Problem browsing and solving
- Code submission with test execution
- Analytics dashboard
- Study plan generation
- Leaderboard
- Community forum
- AI tutor chatbot
- Language switching (English/Hinglish)
- Gamification (XP, levels, streaks)

### ⚠️ Known Limitations (MVP)
- Code execution is simplified (basic JavaScript only)
- AI tutor uses rule-based responses (not real AI API)
- Offline mode not fully implemented
- CP platform sync not implemented
- Peer review UI basic

## Troubleshooting

### Backend Issues
- **MongoDB not connecting**: Check if MongoDB is running
- **Port 5000 in use**: Change PORT in `.env`
- **JWT errors**: Check JWT_SECRET in `.env`

### Frontend Issues
- **API errors**: Check `VITE_API_URL` in frontend `.env`
- **CORS errors**: Backend CORS is enabled, should work
- **Blank page**: Check browser console for errors

### Database Issues
- **No data**: Run `npm run seed` in backend
- **Connection errors**: Verify MongoDB Compass connection

## Next Steps After Testing

1. Add more problems via seed script or API
2. Test with multiple users
3. Check MongoDB Compass to see data
4. Review analytics as you solve more problems
5. Test study plan completion

---

Happy Testing! 🚀

