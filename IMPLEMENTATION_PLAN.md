# AI-Powered Job Tracker — Full Implementation Plan

## Project Overview
A full-stack web app where users paste job descriptions and get:
- AI-extracted required skills
- Match score against their profile
- AI-generated cover letter
- Application tracking dashboard

---

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React + Vite + TailwindCSS |
| Backend | Spring Boot 3.x (Java 17) |
| Database | PostgreSQL |
| AI/LLM | Groq API (llama3-70b-8192) |
| Container | Docker + Docker Compose |
| Deploy | Vercel (frontend) + Railway (backend) |
| CI/CD | GitHub Actions |

---

## Project Structure

```
ai-job-tracker/
├── backend/                        # Spring Boot API
│   ├── src/main/java/com/jobtracker/
│   │   ├── controller/
│   │   │   ├── JobController.java
│   │   │   └── UserController.java
│   │   ├── service/
│   │   │   ├── JobService.java
│   │   │   ├── GroqService.java
│   │   │   └── CoverLetterService.java
│   │   ├── model/
│   │   │   ├── Job.java
│   │   │   └── UserProfile.java
│   │   ├── repository/
│   │   │   ├── JobRepository.java
│   │   │   └── UserProfileRepository.java
│   │   ├── dto/
│   │   │   ├── JobAnalysisRequest.java
│   │   │   └── JobAnalysisResponse.java
│   │   └── config/
│   │       └── CorsConfig.java
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/                       # React App
│   ├── src/
│   │   ├── components/
│   │   │   ├── JobInputForm.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── SkillMatchBar.jsx
│   │   │   ├── CoverLetterModal.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Analyze.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── .github/workflows/ci.yml
```

---

## Phase 1: Backend Setup (Week 1)

### Step 1 — Spring Boot Project
1. Go to https://start.spring.io
2. Select: Spring Web, Spring Data JPA, PostgreSQL Driver, Lombok
3. Java 17, Maven, Spring Boot 3.2.x
4. Group: com.jobtracker, Artifact: backend

### Step 2 — Database Schema
```sql
CREATE TABLE user_profiles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100),
    skills TEXT[],
    experience_years INT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE jobs (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200),
    company VARCHAR(200),
    description TEXT,
    required_skills TEXT[],
    match_score INT,
    status VARCHAR(50) DEFAULT 'SAVED',
    cover_letter TEXT,
    user_profile_id BIGINT REFERENCES user_profiles(id),
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Step 3 — Groq API Integration
- Sign up at https://console.groq.com
- Get free API key
- Model: llama3-70b-8192 (free tier)

---

## Phase 2: Frontend Setup (Week 2)

### Step 1 — Create React App
```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install axios react-router-dom tailwindcss
```

### Step 2 — Key Pages
1. Dashboard — shows all tracked jobs with status
2. Analyze — paste job description, get AI analysis
3. Profile — user skills input

---

## Phase 3: Docker + Deploy (Week 3)

### Dockerize
```bash
docker-compose up --build
```

### Deploy
- Frontend → Vercel (connect GitHub repo)
- Backend → Railway (connect GitHub repo, add env vars)
- Database → Railway PostgreSQL plugin

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/jobs/analyze | Analyze job description with AI |
| GET | /api/jobs | Get all tracked jobs |
| POST | /api/jobs | Save a job |
| DELETE | /api/jobs/{id} | Delete a job |
| POST | /api/jobs/{id}/cover-letter | Generate cover letter |
| GET | /api/profile | Get user profile |
| PUT | /api/profile | Update user skills |

---

## Environment Variables

### Backend (.env)
```
GROQ_API_KEY=your_groq_api_key_here
DB_URL=jdbc:postgresql://localhost:5432/jobtracker
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:8080
```

---

## GitHub Portfolio Checklist
- [ ] Clean README with screenshots
- [ ] Architecture diagram
- [ ] Live demo link (Vercel + Railway)
- [ ] Postman collection for API
- [ ] Docker one-command setup
- [ ] GitHub Actions CI badge
