# Task Management App (MERN Stack)

A full-stack task management application with JWT authentication, task CRUD, status tracking, and filtering.

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt password hashing

---

## Project Structure
```
task-management-app/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User.js, Task.js (Mongoose schemas)
│   ├── middleware/auth.js     # JWT verification middleware
│   ├── routes/                 # authRoutes.js, taskRoutes.js
│   └── server.js              # Express app entry point
└── frontend/
    └── src/
        ├── api/api.js          # Axios instance w/ auth interceptor
        ├── context/AuthContext.js
        ├── pages/               # Login, Register, Dashboard
        └── components/         # Navbar, TaskCard, TaskForm
```

---

## Setup Instructions

### 1. MongoDB
Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and get your connection string. (Or run MongoDB locally.)

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: add your MONGO_URI and a JWT_SECRET (any random string)
npm run dev
```
Backend runs on `http://localhost:5000`.

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```
Frontend runs on `http://localhost:3000`.

### 4. Try it
Register a user → log in → create tasks → filter by status → edit/delete.

---

## Deploying (for your demo link)
- **Backend:** Render or Railway (free tier). Set `MONGO_URI` and `JWT_SECRET` as environment variables there.
- **Frontend:** Vercel or Netlify. Set `REACT_APP_API_URL` to your deployed backend URL + `/api`.
- **Database:** MongoDB Atlas free tier (already cloud-hosted).

---

## Interview Talking Points

**Architecture summary (30-second pitch):**
"A MERN task manager with JWT-based auth. Each user's tasks are scoped to their account at the database query level, not just the UI. Tasks have a status field (`To Do` / `In Progress` / `Done`) representing a simple state machine, plus priority and due dates."

**Why these tech choices:**
- **MongoDB over SQL:** Task documents are self-contained and don't need complex joins — a good fit for a document model. (Be ready to also argue the counterpoint: relational would give you stronger integrity constraints, e.g. enforcing valid status transitions at the DB level.)
- **JWT over sessions:** Stateless auth, no server-side session store needed, scales horizontally more easily.
- **Context API over Redux:** App state is small (just auth) — Redux would be overkill here. This is a good "why I *didn't* over-engineer" answer.

**LLD angle — map this to your own project:**
- **User** (1) → (many) **Task** — one-to-many relationship, enforced via `user` reference field on Task
- Status is a constrained enum — this is your "state machine" talking point. Ask yourself: *what design pattern would formalize allowed transitions?* (Answer: **State pattern** — each status could be a class with an `allowedTransitions()` method, instead of just an enum with no transition rules. Good self-aware answer if asked "what would you improve.")
- The auth middleware (`protect`) is a textbook **decorator/middleware pattern** — intercepts the request, attaches `req.user`, and only calls `next()` if valid. Great one to walk through live.

**Technical decisions to defend:**
1. Password hashing happens in a Mongoose `pre('save')` hook, not in the route handler — keeps the model self-contained and hash logic can't be forgotten.
2. Tasks are always queried with `{ user: req.user._id }` — this is the actual authorization boundary, not just hiding tasks in the UI. Worth explicitly calling out: **never trust the client to filter by user**.
3. Filtering is done server-side via query param (`?status=`), not by fetching everything and filtering in React — better for scale.

**Known limitations (say this proactively — shows self-awareness):**
- No pagination yet (fine for a demo, would matter at scale)
- No input validation library (e.g. Joi/Zod) — currently manual checks
- No refresh tokens — JWT expires and user must re-login (a real product would need refresh token rotation)

**What you'd improve with more time:**
- Add the State pattern for status transitions
- Add pagination + search
- Add optimistic UI updates instead of refetching after every action
- Add tests (currently none — be honest about this if asked)

---

## Quick local demo checklist (before your interview)
- [ ] `npm install` works cleanly in both folders
- [ ] `.env` files filled in with real Mongo URI + JWT secret
- [ ] Backend and frontend both running, register/login works end-to-end
- [ ] Create, edit, delete, and status-change all work
- [ ] Deployed version live and tested (don't rely on localhost during the actual interview)
