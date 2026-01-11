LearnSmart AI - Project Overview
1. Introduction
LearnSmart AI is a modern EdTech platform designed to personalize the learning experience. It combines structured learning paths, video courses, skill assessments, and certificate generation into a unified dashboard. The platform emphasizes a premium user interface with glassmorphism effects and rigorous user engagement features.

2. Technology Stack
Frontend:

HTML5 & CSS3: Custom-built responsive design with "Glassmorphism" aesthetics.
JavaScript (Vanilla): Client-side logic for dynamic content, API interactions, and user session management.
FontAwesome: For UI icons.
Google Fonts: Usage of 'Segoe UI' and others for typography.
Backend:

Node.js & Express: server-side logic and API routing.
MongoDB: Database for storing questions, certificates, and subjects.
Mongoose: ODM for data modeling.
Cors & Dotenv: Middleware for security and configuration.
3. Project Structure
Core Pages (Frontend)
File	Description
landing.html
Entry Point. Captures user name and initializes session.
index.html
Main Dashboard. Central hub for stats, skill assessments (quizzes), and navigation.
learningpath.html
Learning Hub. Displays career paths and links to specific workflows.
courses.html
Video Learning. features curated video playlists for different subjects.
certificates.html
Achievement Hub. Displays earned certificates and allows verification.
assignments.html
Practice Area. dedicated page for coding assignments and practice questions.
Feature Pages
File	Description
dailytask.html
Manages daily learning tasks and checklists.
progressanalysis.html
Visualizes detailed learning metrics and charts.
resources.html
Library of external study materials and docs.
emotion.html
AI-driven emotion detection module integration.
Helper Files
*Workflow.html (e.g., 
CLangWorkflow.html
): Specific curriculum visualizations linked from 
learningpath.html
.
frontend-api.js
: Centralized script for handling API calls (
fetchQuestions
, 
saveCertificate
).
session.js
: Manages user persistence across pages (localStorage).
Backend
server.js
: Main server entry point.
routes/: API endpoints (
questions.js
, 
certificates.js
).
models/: Database schemas (
Question.js
, 
Certificate.js
, 
Subject.js
).
4. Full User Workflow (The Journey)
Onboarding (
landing.html
)

User arrives at the landing page.
Enters their name to "Get Started".
Name is saved to localStorage, and user is redirected to the dashboard.
Dashboard (
index.html
)

Overview: User sees a personalized greeting, stats (Time Spent, Points), and quick actions.
Skill Assessment: User selects subjects (e.g., JavaScript, Python) and takes a generated quiz.
Certification: Upon passing a quiz, a certificate is generated, saved to the database, and displayed dynamically.
Learning (
learningpath.html
 & 
courses.html
)

User navigates to Learning Paths to see structured roadmaps.
Clicking a path (e.g., "C Programming") opens the specific *Workflow.html.
User visits Courses to watch video tutorials and track video completion.
Practice & Tracking

Daily Tasks: User manages their daily to-do list in 
dailytask.html
.
Progress: User reviews their growth charts in 
progressanalysis.html
.
Resources: User accesses supplementary reading in 
resources.html
.
Validation (
certificates.html
)

User views their collection of earned certificates.
Each certificate has a unique ID that can be digitally verified via the backend API.




Backend Structure Documentation
1. Overview
The backend is a Node.js/Express application that connects to a MongoDB database. It is designed to be lightweight, handling only essential functions like serving questions for assessments and managing user certificates.

2. Directory Structure
backend/
├── config/              # Configuration files
├── middleware/          # Custom middleware (auth, error handling)
├── models/              # Mongoose Database Schemas
│   ├── Certificate.js   # Stores user certificates and scores
│   ├── Question.js      # Stores assessment questions
│   └── Subject.js       # (Utility) For Subject management
├── routes/              # API Route Handlers
│   ├── certificates.js  # Certificate CRUD operations
│   └── questions.js     # Question fetching logic
├── seeds/               # Database seeding scripts
├── .env                 # Environment variables (PORT, MONGO_URI)
└── server.js            # Main application entry point
3. Core Components
entry Point (
server.js
)
Initializes the Express app.
Connects to MongoDB using mongoose.
Sets up middleware (CORS, JSON parsing).
Mounts the API routes:
/api/questions -> 
routes/questions.js
/api/certificates -> 
routes/certificates.js
Starts the server on port 5000 (default).
Models (Database Schemas)
Question (
models/Question.js
)

Fields: subject (String), questionText (String), options (Array of 4 Strings), correctAnswer (Number index 0-3), difficulty (Enum: easy, medium, hard).
Purpose: Stores the bank of questions used for skill assessments.
Index: Compound index on { subject: 1, difficulty: 1 } for fast random sampling.
Certificate (
models/Certificate.js
)

Fields: userId (String), subject (String), score (Number), grade (String), certificateType (Enum), certificateId (Unique String), 
date
 (Date).
Purpose: Records proof of completion for users.
API Routes
Questions API (
routes/questions.js
)
GET /api/questions
Query Params: subject (required), count (default 10), difficulty.
Logic: Uses MongoDB aggregation $sample to return random unique questions for a test session.
POST /api/questions
Body: Question object.
Purpose: Add a single question to the database.
POST /api/questions/bulk
Body: Array of Question objects.
Purpose: Bulk import questions (used by seed scripts).
Certificates API (
routes/certificates.js
)
POST /api/certificates
Body: { userId, subject, score, grade, certificateType }.
Purpose: Generates and saves a new certificate upon test completion.
GET /api/certificates/:userId
Purpose: Retrieves all certificates for a specific user to display on the dashboard.
GET /api/certificates/verify/:certificateId
Purpose: Public endpoint to validate if a certificate ID is authentic.
DELETE /api/certificates/:certificateId
Purpose: Removes a certificate (Admin/Debug function).
4. Setup & Running
Prerequisites: Node.js installed, MongoDB URI valid in 
.env
.
Install dependencies: npm install inside /backend.
Start Server: node server.js or npm start.
Seed Data: Use node seed-expanded.js to populate the database with initial questions.