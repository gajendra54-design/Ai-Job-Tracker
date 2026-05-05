# 🤖 AI-Powered Job Tracker

> A full-stack web app that uses LLM AI to analyze job descriptions, score your skill match, and generate personalized cover letters.

![CI](https://github.com/yourusername/ai-job-tracker/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 🌐 Live Demo
- **Frontend**: https://ai-job-tracker.vercel.app
- **API**: https://ai-job-tracker-api.railway.app

> *Add screenshots here after building*

---

## ✨ Features

- 🧠 **AI Skill Extraction** — paste any job description, LLM extracts required skills
- 📊 **Match Score** — see exactly how well your profile fits (0–100%)
- 📝 **Cover Letter Generator** — personalized AI cover letters in seconds
- 📋 **Application Tracker** — track status from SAVED → APPLIED → OFFERED
- 📈 **Dashboard Stats** — overview of your entire job search
- 🐳 **Docker Ready** — one command to run everything locally

---

## 🏗️ Architecture

```
┌─────────────────┐     REST API     ┌──────────────────────┐
│  React Frontend  │ ──────────────► │  Spring Boot Backend  │
│  (Vite + Tailwind)│ ◄────────────── │  (Java 17)           │
└─────────────────┘                  └──────────┬───────────┘
                                                │
                                  ┌─────────────┴──────────┐
                                  │                         │
                            ┌─────▼──────┐     ┌──────────▼──────┐
                            │ PostgreSQL  │     │    Groq API      │
                            │ (Database) │     │ (llama3-70b LLM) │
                            └────────────┘     └─────────────────┘
```

---

## 🚀 Quick Start (Local)

### Option 1 — Docker (Recommended)
```bash
git clone https://github.com/yourusername/ai-job-tracker
cd ai-job-tracker
echo "GROQ_API_KEY=your_key_here" > .env
docker-compose up --build
```
Open http://localhost:5173

### Option 2 — Manual
```bash
# Start PostgreSQL (needs to be running locally)
# Backend
cd backend
mvn spring-boot:run -Dspring-boot.run.arguments="--GROQ_API_KEY=your_key"

# Frontend
cd frontend
npm install && npm run dev
```

---

## ⚙️ Environment Variables

| Variable | Description | Required |
|---|---|---|
| `GROQ_API_KEY` | Get free key at console.groq.com | ✅ Yes |
| `DB_URL` | PostgreSQL connection URL | ✅ Yes |
| `DB_USERNAME` | Database username | ✅ Yes |
| `DB_PASSWORD` | Database password | ✅ Yes |
| `VITE_API_BASE_URL` | Backend URL for frontend | ✅ Yes |

---

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/jobs/analyze` | Analyze job description with AI |
| GET | `/api/jobs` | Get all tracked jobs |
| PATCH | `/api/jobs/{id}/status` | Update application status |
| POST | `/api/jobs/{id}/cover-letter` | Generate AI cover letter |
| DELETE | `/api/jobs/{id}` | Remove a job |
| GET | `/api/jobs/stats` | Dashboard statistics |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TailwindCSS |
| Backend | Spring Boot 3.2, Java 17, Lombok |
| AI | Groq API (llama3-70b-8192) |
| Database | PostgreSQL 16 |
| Container | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Deploy | Vercel + Railway |

---

## 📚 What I Learned Building This

- Integrating external LLM APIs (Groq) in a Spring Boot service
- Prompt engineering for reliable structured JSON output from LLMs
- Full-stack Docker containerization with multi-stage builds
- React state management for complex multi-panel UIs
- GitHub Actions CI/CD pipeline for Java + Node.js

---

## 🗺️ Future Improvements

- [ ] JWT authentication (multi-user support)
- [ ] Email notifications when match score > 80%
- [ ] LinkedIn job scraper integration
- [ ] Interview question generator per job
- [ ] Export application history to PDF

---

## 👨‍💻 Author

**Your Name** — Software Engineering Student, SLIIT  
[LinkedIn](https://linkedin.com/in/yourprofile) · [GitHub](https://github.com/yourusername)
