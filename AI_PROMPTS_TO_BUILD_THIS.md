# Master AI Prompt — AI-Powered Job Tracker
# Copy and paste each prompt section into Claude/ChatGPT when building each part.
# Each prompt is self-contained and builds on the previous one.

================================================================================
PROMPT 1 — PROJECT SETUP & SPRING BOOT SKELETON
================================================================================

You are a senior full-stack Java developer helping me build an AI-Powered Job Tracker app.

TECH STACK:
- Backend: Spring Boot 3.2, Java 17, Maven
- Database: PostgreSQL
- AI: Groq API (llama3-70b-8192 model) via REST
- Frontend: React + Vite + TailwindCSS
- Deploy: Docker + Docker Compose

PROJECT STRUCTURE:
- Users paste job descriptions
- AI extracts required skills and compares with user's profile
- Gives a match score (0-100%)
- Generates a personalized cover letter
- Tracks application status (SAVED → APPLIED → INTERVIEWING → OFFERED/REJECTED)

TASK: Create the complete Spring Boot project structure with:
1. pom.xml with all dependencies (Spring Web, Data JPA, PostgreSQL, Lombok, Validation)
2. application.properties with all config using env variables
3. Job.java entity with all fields (id, title, company, description, requiredSkills list, matchedSkills list, missingSkills list, matchScore, coverLetter, status enum, aiSummary, createdAt)
4. JobRepository interface extending JpaRepository
5. Main application class

Make sure the entity uses @ElementCollection for List<String> fields. Include all Lombok annotations.

================================================================================
PROMPT 2 — GROQ API INTEGRATION (MOST IMPORTANT PART)
================================================================================

You are a senior Java developer. I'm building an AI Job Tracker using Groq API.

My Spring Boot app needs a GroqService.java that:

1. Calls Groq API at https://api.groq.com/openai/v1/chat/completions
2. Uses model: llama3-70b-8192
3. Uses RestTemplate (not WebClient) for simplicity
4. Has a method: analyzeJob(String jobDescription, List<String> userSkills)
   - Sends a prompt asking the LLM to return ONLY a JSON object with:
     { requiredSkills, matchedSkills, missingSkills, matchScore, difficulty, aiSummary, studyRecommendations }
   - Parses the JSON response using ObjectMapper
   - Has proper error handling with fallback response
5. Has a method: generateCoverLetter(String jobTitle, String company, String description, List<String> skills, String applicantName, String tone)
   - Returns plain text cover letter

The API key comes from @Value("${groq.api.key}")
Use temperature: 0.3 for consistent JSON output.

Write the complete GroqService.java with full prompt templates, JSON parsing, and error handling.

================================================================================
PROMPT 3 — REST API LAYER
================================================================================

I have a Spring Boot Job Tracker with these classes already:
- Job.java (entity)
- JobRepository.java
- GroqService.java (calls Groq LLM)

Now create:

1. JobAnalysisRequest.java (DTO): fields - title, company, description, userSkills (List<String>)
2. JobService.java with methods:
   - analyzeAndSave(JobAnalysisRequest) → calls GroqService, builds Job entity, saves to DB, returns Job
   - getAllJobs() → returns all jobs ordered by createdAt desc
   - getJobById(Long id)
   - updateStatus(Long id, String status)
   - generateCoverLetter(Long jobId, String name, String tone, List<String> skills)
   - deleteJob(Long id)
   - getDashboardStats() → returns Map with total, applied, interviewing, offered, averageMatchScore counts
3. JobController.java with endpoints:
   - POST /api/jobs/analyze
   - GET /api/jobs
   - GET /api/jobs/{id}
   - PATCH /api/jobs/{id}/status
   - POST /api/jobs/{id}/cover-letter
   - DELETE /api/jobs/{id}
   - GET /api/jobs/stats
   Add @CrossOrigin(origins = "*") for now.

Include all proper annotations and exception handling.

================================================================================
PROMPT 4 — REACT FRONTEND SETUP
================================================================================

I'm building the frontend for an AI Job Tracker app. The Spring Boot backend runs at http://localhost:8080.

Create a complete React + Vite + TailwindCSS project with:

1. src/services/api.js — axios-based API service with functions:
   analyzeJob, getAllJobs, getJob, updateJobStatus, generateCoverLetter, deleteJob, getDashboardStats

2. src/App.jsx — with React Router routes:
   - / → Dashboard
   - /analyze → Analyze page
   - Include a Navbar component

3. src/components/Navbar.jsx — simple top nav with links to Dashboard and Analyze

Design should be clean, modern, minimal. Use Tailwind utility classes only. 
White background, blue accents, rounded cards.

================================================================================
PROMPT 5 — ANALYZE PAGE (MOST COMPLEX)
================================================================================

Build the Analyze.jsx React page for my AI Job Tracker. This is the core page.

LEFT SIDE — Input Panel:
- Text inputs for Job Title, Company
- Large textarea for job description
- "My Skills" section: shows skills as removable blue badges, input to add new skills, default skills: ['Java', 'Spring Boot', 'React', 'JavaScript', 'MySQL', 'Git', 'Docker']
- "Analyze Job" button that calls analyzeJob(title, company, description, userSkills)
- Show loading spinner while API processes

RIGHT SIDE — Results Panel (shows after analysis):
- Match Score card: large percentage number, color-coded (green 70+, amber 40-69, red <40), progress bar
- AI summary text (2 sentences from backend)
- Two columns: "You have" (green badges) and "Missing skills" (red badges)
- "What to study" section if studyRecommendations exists (purple section)
- "Generate Cover Letter" button → calls generateCoverLetter API, shows result in expandable text area with "Copy" button

Use useState for all state. Show error messages gracefully.

================================================================================
PROMPT 6 — DASHBOARD PAGE
================================================================================

Build the Dashboard.jsx React page for my AI Job Tracker.

TOP STATS ROW (5 cards):
- Total Tracked, Applied, Interviewing, Offered (from /api/jobs/stats)
- Average Match Score with % sign

FILTER TABS: ALL | SAVED | APPLIED | INTERVIEWING | OFFERED | REJECTED (pill buttons)

JOB CARDS GRID (3 columns on desktop):
Each JobCard.jsx shows:
- Job title + company
- Match score badge (color-coded)
- Small match progress bar
- AI summary (2 lines max, truncated)
- Top 3 matched skills (green) + top 2 missing skills (red strikethrough)
- Status dropdown (select with color-coded options, calls PATCH /api/jobs/{id}/status)
- "remove" button that calls DELETE

On mount: fetch getAllJobs() AND getDashboardStats() in parallel using Promise.all.

Empty state: show a nice message with link to /analyze page.

================================================================================
PROMPT 7 — DOCKERIZE THE PROJECT
================================================================================

I have a Spring Boot backend and React+Vite frontend. Help me Dockerize both.

1. backend/Dockerfile:
   - Multi-stage: maven:3.9-eclipse-temurin-17 to build JAR
   - Runtime: eclipse-temurin:17-jre-jammy
   - Expose port 8080

2. frontend/Dockerfile:
   - Multi-stage: node:20-alpine to build
   - Runtime: nginx:alpine to serve static files
   - Copy nginx.conf to serve React SPA (handle client-side routing)
   - Expose port 80

3. docker-compose.yml:
   - postgres:16-alpine with health check
   - backend: depends on postgres with condition: service_healthy
   - frontend: depends on backend
   - Read GROQ_API_KEY from .env file using ${GROQ_API_KEY}
   - Use named volume for postgres data

4. nginx.conf for React SPA routing (try_files $uri /index.html)

One command to run everything: docker-compose up --build

================================================================================
PROMPT 8 — README FOR GITHUB PORTFOLIO
================================================================================

Write a professional, impressive GitHub README.md for my AI-Powered Job Tracker project.

PROJECT DETAILS:
- Stack: React, Spring Boot, PostgreSQL, Groq LLM (llama3), Docker
- Features: AI skill extraction, match scoring, cover letter generation, application tracking
- Deployed on: Vercel (frontend) + Railway (backend)

README must include:
1. Eye-catching title with emoji
2. Live demo badge + GitHub Actions CI badge (use placeholder URLs)
3. Screenshot placeholder section (with instruction to add screenshots)
4. Feature list with emojis
5. Architecture diagram (ASCII art) showing React → Spring Boot → PostgreSQL + Groq API
6. Getting started (local dev without Docker + with Docker)
7. Environment variables table
8. API endpoints table
9. Project structure tree
10. What I learned / skills demonstrated section
11. Future improvements section
12. Author section with LinkedIn/GitHub links

Make it stand out for Sri Lankan IT employers. Mention it as a portfolio project.

================================================================================
PROMPT 9 — ADD UNIT TESTS
================================================================================

Add unit tests to my Spring Boot AI Job Tracker to make it more portfolio-worthy.

Write tests for:

1. GroqServiceTest.java (using Mockito):
   - Test analyzeJob() with mocked RestTemplate returns correct parsed response
   - Test that fallback response is returned when API throws exception
   - Test JSON extraction helper works with markdown-wrapped JSON

2. JobServiceTest.java (using Mockito + @ExtendWith):
   - Test analyzeAndSave() correctly maps analysis response to Job entity
   - Test getDashboardStats() returns correct counts
   - Test updateStatus() throws exception for invalid job ID

3. JobControllerTest.java (using @WebMvcTest + MockMvc):
   - Test POST /api/jobs/analyze returns 200 with job body
   - Test GET /api/jobs returns list
   - Test GET /api/jobs/stats returns stats map

Use @MockBean for service layer, arrange-act-assert pattern, descriptive test names.

================================================================================
PROMPT 10 — FIX COMMON ERRORS
================================================================================

I'm building a Spring Boot + React AI Job Tracker. Help me fix these common issues:

ISSUE 1 — CORS error in browser:
My React app on localhost:5173 can't call Spring Boot on localhost:8080.
Fix: Add proper CORS config as a Spring @Configuration class (not just @CrossOrigin).

ISSUE 2 — JSON parsing from Groq:
Groq sometimes wraps JSON in markdown code blocks like ```json {...} ```.
Fix: Write a robust extractJSON() method that handles both raw JSON and markdown-wrapped JSON.

ISSUE 3 — PostgreSQL Array columns:
@ElementCollection for List<String> is showing errors about missing join table.
Fix: Correct @CollectionTable and @Column setup for ElementCollection in PostgreSQL.

ISSUE 4 — React environment variables:
VITE_API_BASE_URL is undefined at runtime in Docker.
Fix: Correct way to handle env vars in Vite + Docker (build-time vs runtime).

ISSUE 5 — Docker networking:
Frontend container can't reach backend container.
Fix: Correct service names in docker-compose and nginx proxy_pass config.

Provide working code fixes for each issue.

================================================================================
HOW TO USE THESE PROMPTS
================================================================================

ORDER TO FOLLOW:
1. Use Prompt 1 first — get skeleton running
2. Use Prompt 2 — get Groq working (test with Postman before frontend)
3. Use Prompt 3 — get REST API working
4. Use Prompt 4 — set up React
5. Use Prompt 5 — build Analyze page (core feature)
6. Use Prompt 6 — build Dashboard
7. Use Prompt 7 — Dockerize
8. Use Prompt 8 — write README for GitHub
9. Use Prompt 9 — add tests
10. Use Prompt 10 — fix errors as they come up

TIPS:
- After each prompt, TEST before moving to the next
- Use Postman to test backend APIs before building frontend
- Get a free Groq API key at: https://console.groq.com
- Deploy backend to Railway (free tier): https://railway.app
- Deploy frontend to Vercel (free): https://vercel.com
- Estimated total time: 2-3 weeks for a clean implementation

WHAT TO SHOW IN PORTFOLIO:
- Live URL (Vercel + Railway)
- GitHub repo with green CI badge
- Postman collection for APIs
- Architecture diagram in README
- Demo video (record with Loom — free)
================================================================================
