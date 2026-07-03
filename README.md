# TalentBridge AI - Enterprise Placement & Recruitment Platform

TalentBridge AI is a complete, production-ready enterprise recruitment cell ecosystem that integrates Students, Placement Officers, HR Recruiter Panels, Companies, Interviewers, and System Administrators into one AI-powered unified platform.

---

## Option 1: Run with Docker (Recommended)

To start the entire cluster in production-ready multi-container orchestrated mode:

1. Make sure **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** is installed and running.
2. Run the following command from the repository root:
   ```bash
   docker compose up -d --build
   ```
3. Nginx will spin up and map port `80` on localhost. Access the application by opening:
   `http://localhost`

---

## Option 2: Run Locally (Without Docker)

If Docker is not installed, you can spin up the microservices manually:

### 1. Database Setup
1. Open your PostgreSQL terminal and run:
   ```sql
   CREATE DATABASE talentbridge;
   ```
2. Import the database schemas and seed records:
   ```bash
   psql -U postgres -d talentbridge -f database/init.sql
   psql -U postgres -d talentbridge -f database/seed.sql
   ```

### 2. AI NLP Service (FastAPI)
```bash
cd ai-service
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 3. Core Backend (Spring Boot 3)
```bash
cd backend
mvn spring-boot:run
```

### 4. Web Client (React 19)
```bash
cd frontend
npm install
npm run dev
```
Access the client directly at `http://localhost:5173`.

---

## Seed Accounts (Available Logins)

The system automatically initializes and seeds PostgreSQL database records for testing:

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

Please read the detailed developer guide in the **[docs/README.md](file:///c:/Users/SARVESHKUMAR%20S/OneDrive/Documents/Downloads/TalentBridge/docs/README.md)** file.
