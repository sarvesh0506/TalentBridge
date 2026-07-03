# TalentBridge AI - Enterprise Placement & Recruitment Platform

TalentBridge AI is an enterprise-grade placement management and recruitment ATS ecosystem designed to connect Students, Placement Officers, Companies, HR recruiters, and Technical Interviewers. This document details the technical layouts, directory structures, schema groups, API endpoints, AI models, and deployment configurations.

---

## 1. Technical Architecture & Domain Design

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

- **Nginx Gateway**: Manages reverse-proxy mappings, forwards REST actions, handles WebSocket connection handshakes, and serves Vite frontend bundles.
- **Frontend Client (React 19)**: Built with Vite, Tailwind CSS v3, and Framer Motion, presenting specialized views corresponding to authenticated user roles.
- **Core Backend (Spring Boot 3 + Java 21)**: Implements domain-driven patterns, Spring Security (JWT authentication, role guards), Spring Data JPA, and WebSocket brokers.
- **AI NLP Service (FastAPI + Python 3.10)**: Executes CPU-optimized NLP models (spaCy parser engines, scikit-learn TF-IDF matrices, regex engines) for CV scoring and career advisors.
- **Data Layers**: PostgreSQL 15 (transaction logs), Redis 7 (cache management), and MinIO (S3-compatible document repository for PDF resumes).

---

## 2. File Mappings & Folder Directory

```
TalentBridge/
├── README.md               # Detailed Workspace Guide
├── docker-compose.yml      # Multi-container Compose configuration
├── database/
│   ├── init.sql            # PostgreSQL DDL script initializing 55 tables
│   └── seed.sql            # Sample database records injection
├── gateway/
│   └── nginx.conf          # Nginx Reverse Proxy and WebSocket configuration
├── ai-service/
│   ├── app/
│   │   └── main.py         # FastAPI main script (Parser, ATS similarity, Chatbot)
│   ├── Dockerfile
│   └── requirements.txt    # Python NLP dependencies
├── backend/
│   ├── src/main/java/com/talentbridge/backend/
│   │   ├── BackendApplication.java  # Main Boot Application
│   │   ├── config/                  # SecurityConfig, JwtTokenProvider, MinioConfig, etc.
│   │   ├── security/                # UserDetails mappings and loaders
│   │   ├── model/                   # JPA Entities mapping database tables
│   │   ├── repository/              # Spring Data JPA Repository interfaces
│   │   ├── service/                 # Core service components (Auth, Student, Job, AI)
│   │   └── controller/              # REST APIs (Auth, Student, Jobs, Coding Tests)
│   ├── src/main/resources/
│   │   ├── application.yml          # Default configuration properties
│   │   └── application-docker.yml   # Docker Compose profile properties
│   ├── Dockerfile
│   └── pom.xml                      # Maven Dependencies
└── frontend/
    ├── src/
    │   ├── context/        # AuthContext managing session states
    │   ├── components/     # Navbar, Sidebar common elements
    │   ├── pages/          # Dashboards (Student, PO, Company, Admin)
    │   ├── App.tsx         # Route mappings and Guards
    │   └── main.tsx        # React entrypoint
    ├── Dockerfile
    ├── tailwind.config.js  # Styling tokens configuration
    ├── postcss.config.js
    ├── vite.config.ts      # Server host binding properties
    └── package.json        # Node dependencies
```

---

## 3. Database Schema Blueprint (55 Tables)

The database schema is organized into normalized relational groupings:

### Relational Groupings
1. **User & Auth**: `users`, `roles`, `user_roles`, `refresh_tokens`, `otp_verifications`, `password_resets`, `user_sessions`, `audit_logs` (tracking entity modifications).
2. **Academic Divisions**: `departments`, `courses`, `batches` (graduation years), `academic_terms` (semester configurations), `department_coordinators`.
3. **Student Profile**: `student_profiles`, `student_education` (level history), `student_projects`, `skills` (master catalogue), `student_skills` (proficiency associations), `student_certificates`, `student_experiences`, `student_links` (LinkedIn, GitHub), `resumes` (versions metadata), `student_readiness` (predictive dashboard summaries).
4. **Company & Jobs**: `companies`, `company_hr` (representatives), `job_openings`, `job_eligibility` (CGPA restrictions), `job_branches` (branch boundaries), `placement_drives`, `job_applications` (tracking status pipelines), `offer_letters`, `student_verifications` (document checklists), `company_reviews` (student interview logs).
5. **Interview Panel**: `interviewers`, `meeting_rooms` (URLs mappings), `interview_schedules` (time ranges), `interview_panels` (assigned recruiters), `interview_feedbacks`, `candidate_rankings` (weighted aggregates), `availability_slots`.
6. **Online Assessment**: `coding_tests`, `test_questions`, `test_options` (MCQ choices), `student_test_registrations`, `student_test_submissions`, `test_testcases` (hidden unit assertions).
7. **Communication Channels**: `notifications` (delivery queues), `email_templates` (HTML templates), `sms_logs`, `announcements` (board broadcasts), `chat_messages` (chatbot session history), `system_settings`.

---

## 4. REST API Endpoint Mappings

### Authentication (`/api/v1/auth`)
- `POST /register`: Registers new user profiles. Automatically creates empty student cards for `ROLE_STUDENT`.
  - *Payload*: `{ username, email, password, firstName, lastName, role }`
- `POST /login`: Authenticates credentials and yields standard JWT tokens.
  - *Payload*: `{ username, password }`
  - *Response*: `{ token, id, username, email, roles[] }`

### Student Actions (`/api/v1/students`)
- `GET /profile`: Retrieves the active profile data (CGPA, backlogs, S3 resume path).
- `PUT /profile`: Updates profile parameters (CGPA, backlogs, skills tags, address).
- `POST /resume/upload`: Uploads a PDF resume into the S3 bucket and triggers AI parser tasks.
- `POST /chat`: Routes query parameters to the AI Careers Advisor.
  - *Payload*: `{ message: "Am I eligible?" }`
  - *Response*: `{ reply: "Your CGPA is 8.85, making you highly eligible..." }`

### Recruitment Drives (`/api/v1/jobs`)
- `GET /`: Lists active job openings.
- `GET /{id}`: Details of specific openings and package LPA limits.
- `POST /`: Publishes a new opening (Officer/HR privilege).
- `POST /{id}/apply`: Registers user application for specific jobs.
  - *Checks*: Enforces minimum CGPA constraints and active backlog caps.
- `GET /applications`: Lists applications registered by the logged-in student.
- `PUT /applications/{applicationId}`: Shortlists or Rejects application entries (HR privilege).

### Assessments (`/api/v1/tests`)
- `GET /`: Lists active coding evaluations.
- `POST /{id}/submit`: Evaluates test solutions. Saves submission scores.
  - *Payload*: `{ score: 85, code: "public class..." }`
- `GET /submissions`: History of student programming assessments.

---

## 5. Machine Learning NLP Integrations

The FastAPI AI service exposes endpoints supporting in-context intelligence actions:
- **Resume Parser (`/api/v1/ai/parse`)**: Utilizes **spaCy** token lookups against precompiled dictionaries to extract skills, certificates, email paths, and calculate estimated experience years.
- **ATS Scorer (`/api/v1/ai/score`)**: Vectorizes documents using **scikit-learn's TF-IDF** and runs Cosine Similarity comparisons to return match percentages.
- **Skill-Gap Analyzer (`/api/v1/ai/gap-analysis`)**: Highlights missing requirements and maps custom search links to Coursera/Udemy resources.
- **Advisor chatbot (`/api/v1/ai/chatbot`)**: A rules-driven bot answering career questions using profile records context.

---

## 6. Deployment Configurations

### Option A: Running with Docker (Recommended)

Ensure **Docker Desktop** is open and active on your system. From the project root, run:

```bash
docker compose up -d --build
```

Access the portal by opening **`http://localhost`** in your browser.

### Option B: Running Locally (Without Docker)

If you do not have Docker, run each component manually:

#### A. Database Initialization
Verify PostgreSQL is active on port `5432` with username/password `postgres`, and run:
```bash
psql -U postgres -c "CREATE DATABASE talentbridge;"
psql -U postgres -d talentbridge -f database/init.sql
psql -U postgres -d talentbridge -f database/seed.sql
```

#### B. Run Python NLP Service
```bash
cd ai-service
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

#### C. Run Spring Boot Core
```bash
cd backend
mvn spring-boot:run
```

#### D. Run React Client
```bash
cd frontend
npm install
npm run dev
```
Navigate your browser to `http://localhost:5173`.

---

## 7. Mock Accounts for Testing

Log in immediately with these seed credentials (Password: `password`):
- **Placement Officer (PO)**: `officer`
- **Student Candidate**: `johndoe`
- **Google Recruiter (HR)**: `google_hr`
- **System Administrator**: `admin`
