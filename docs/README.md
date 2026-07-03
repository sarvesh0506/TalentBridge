# TalentBridge AI - Enterprise Placement & Recruitment Platform

TalentBridge AI is a complete, production-ready enterprise recruitment cell ecosystem that integrates Students, Placement Officers, HR Recruiter Panels, Companies, Interviewers, and System Administrators into one AI-powered unified platform.

---

## System Architecture

```
                                  +---------------------------------------+
                                  |     Browser client / React 19 UI      |
                                  +---------------------------------------+
                                                      |
                                                 HTTPS / WSS
                                                      v
                                  +---------------------------------------+
                                  |         Nginx Gateway Proxy           |
                                  +---------------------------------------+
                                    /                 |                 \
                            /api/v1/ai/*          /api/v1/*             /ws/*
                                  /                   |                   \
                                 v                    v                    v
    +---------------------------------+  +-------------------------------+  +--------------------------+
    |   AI NLP Service (FastAPI)      |  |  Core Backend (Spring Boot 3) |  |   WebSocket / STOMP      |
    +---------------------------------+  +-------------------------------+  +--------------------------+
                    |                                    |
                    v                                    v
            PostgreSQL DB / Redis                PostgreSQL / MinIO S3
```

---

## Tech Stack Overview

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v3, Framer Motion, Axios.
- **Backend**: Java 21, Spring Boot 3.2, Spring Security (JWT authentication), JPA Hibernate, PostgreSQL, WebSocket STOMP.
- **AI Engine**: Python 3.10, FastAPI, spaCy (for keyword matching), Scikit-Learn (TF-IDF semantic analysis).
- **Caching**: Redis.
- **Object Storage**: MinIO (S3-compatible).
- **Gateway**: Nginx Reverse Proxy.

---

## Setup & Running the Cluster

### Option A: Running with Docker (Recommended)

1. Make sure **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** is installed and running.
2. Run the following command from the repository root:
   ```bash
   docker compose up -d --build
   ```
3. Nginx will spin up and map port `80` on localhost. Access the application by opening:
   `http://localhost`

### Option B: Running Locally (Without Docker)

If you don't have Docker installed, compile and run the layers manually:

1. **Database Schema & Seeds**:
   Create a database named `talentbridge` on port `5432` with username/password `postgres`, and run:
   ```bash
   psql -U postgres -d talentbridge -f database/init.sql
   psql -U postgres -d talentbridge -f database/seed.sql
   ```
2. **FastAPI AI Module**:
   ```bash
   cd ai-service
   pip install -r requirements.txt
   python -m spacy download en_core_web_sm
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```
3. **Spring Boot Backend**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
4. **React Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Access client at `http://localhost:5173`.

---

## Seed Accounts (Available Logins)

The database seed initializes standard login roles for testing:

- **System Administrator**:
  - Username: `admin`
  - Password: `password`
- **Placement Officer (PO)**:
  - Username: `officer`
  - Password: `password`
- **Student Candidate 1**:
  - Username: `johndoe`
  - Password: `password`
- **Company HR Recruiter**:
  - Username: `google_hr`
  - Password: `password`

---

## Features Verification Walkthrough

1. **Authentication**: Sign in using `johndoe` (Student). You will be redirected to the Student Dashboard.
2. **Profile & Resume Upload**: Go to **Academic Profile**. Upload a resume PDF. The backend uploads it to local MinIO storage and automatically triggers the Python NLP parser which updates profile skill tags.
3. **Browse Drives**: Go to **Placement Drives**. Apply for Google Associate Software Engineer. The system checks CGPA/backlog eligibility before recording your application.
4. **Online Assessments**: Go to **Coding Practice**. Select a challenge, write code in the code area, and submit to receive instant scores.
5. **AI Advisor**: Go to **AI Advisor**. Chat with the Career Advisor chatbot about your resume or eligibility status.
6. **HR Decisions**: Logout and log in as `google_hr` (HR). You will see John's application, and you can shortlist or reject them.
