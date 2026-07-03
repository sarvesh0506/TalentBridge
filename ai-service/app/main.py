import re
from typing import List, Optional
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import spacy
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

app = FastAPI(
    title="TalentBridge AI Service",
    description="Enterprise NLP & Analytics APIs for Resume Parsing, Semantic ATS Matching, and Career Chatbot",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load lightweight English NLP Model
try:
    nlp = spacy.load("en_core_web_sm")
except Exception:
    import subprocess
    subprocess.run(["python", "-m", "spacy", "download", "en_core_web_sm"])
    nlp = spacy.load("en_core_web_sm")

# Hardcoded skill bank for dictionary-based extraction
SKILL_BANK = [
    "java", "python", "javascript", "typescript", "c++", "c#", "ruby", "go", "rust", "php", "sql", "html", "css",
    "spring boot", "django", "flask", "fastapi", "nodejs", "react", "angular", "vue", "nextjs", "express",
    "postgresql", "mongodb", "mysql", "redis", "cassandra", "neo4j", "oracle", "sqlite",
    "docker", "kubernetes", "aws", "azure", "gcp", "jenkins", "git", "ci/cd", "terraform", "ansible",
    "machine learning", "deep learning", "nlp", "computer vision", "tensorflow", "pytorch", "keras", "scikit-learn",
    "pandas", "numpy", "tableau", "powerbi", "hadoop", "spark", "hive", "kafka",
    "system design", "microservices", "rest api", "graphql", "websockets", "agile", "scrum", "jira"
]

# Helper patterns for education and experience extraction
EDU_KEYWORDS = ["bachelor", "master", "b.tech", "m.tech", "b.sc", "m.sc", "bca", "mca", "phd", "university", "college", "school"]

# Models
class ParseRequest(BaseModel):
    text: str

class ScoreRequest(BaseModel):
    resume_text: str
    job_description: str

class GapAnalysisRequest(BaseModel):
    student_skills: List[str]
    job_requirements: List[str]

class ChatbotRequest(BaseModel):
    message: str
    student_context: Optional[dict] = None

class QuestionGenRequest(BaseModel):
    skills: List[str]
    job_title: str
    difficulty: Optional[str] = "MEDIUM"

@app.get("/health")
def health_check():
    return {"status": "UP", "service": "talentbridge-ai-service"}

@app.post("/api/v1/ai/parse")
def parse_resume(request: ParseRequest):
    """
    Parses resume text to extract skills, education terms, estimated experience years, and email/phones.
    """
    text = request.text
    doc = nlp(text.lower())
    
    # 1. Skill Extraction
    extracted_skills = []
    text_clean = text.lower()
    for skill in SKILL_BANK:
        # Match word boundaries to prevent substring overlaps (e.g. 'go' matching inside 'google')
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, text_clean):
            extracted_skills.append(skill.title())

    # 2. Contact Information
    emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', text)
    phones = re.findall(r'\b(?:\+?\d{1,3}[- ]?)?\(?\d{3}\)?[- ]?\d{3}[- ]?\d{4}\b', text)

    # 3. Education extraction
    education = []
    for line in text.split("\n"):
        line_lower = line.lower()
        if any(keyword in line_lower for keyword in EDU_KEYWORDS):
            education.append(line.strip())

    # 4. Experience estimation (search for year digits or terms like "years of experience")
    exp_years = 0
    exp_matches = re.findall(r'(\d+)\+?\s*(?:year|yr)s?\s+(?:of\s+)?experience', text_clean)
    if exp_matches:
        exp_years = max(int(m) for m in exp_matches)
    else:
        # Check date ranges (e.g. 2021-2024, 2022 to Present)
        ranges = re.findall(r'\b(20\d{2})\s*[-–]\s*(20\d{2}|present|current)\b', text_clean)
        for start, end in ranges:
            start_yr = int(start)
            end_yr = 2026 if end in ['present', 'current'] else int(end)
            exp_years += max(0, end_yr - start_yr)

    return {
        "skills": list(set(extracted_skills)),
        "emails": list(set(emails)),
        "phones": list(set(phones)),
        "education": education[:3],
        "estimated_experience_years": min(exp_years, 15)
    }

@app.post("/api/v1/ai/score")
def score_resume_ats(request: ScoreRequest):
    """
    Semantic match calculator using TF-IDF and Cosine Similarity.
    """
    res_text = request.resume_text
    jd_text = request.job_description

    if not res_text.strip() or not jd_text.strip():
        return {"match_percentage": 0.0, "matched_keywords": [], "missing_keywords": []}

    # Vectorize and calculate cosine similarity
    vectorizer = TfidfVectorizer(stop_words='english')
    try:
        tfidf = vectorizer.fit_transform([res_text, jd_text])
        sim = cosine_similarity(tfidf[0:1], tfidf[1:2])[0][0]
        match_percentage = round(float(sim) * 100, 2)
    except Exception:
        match_percentage = 50.0 # Fallback

    # Keyword extraction
    res_doc = nlp(res_text.lower())
    jd_doc = nlp(jd_text.lower())

    # Simple keyword extraction (nouns/adjectives that match skills)
    jd_keywords = set([token.text for token in jd_doc if token.text in SKILL_BANK])
    res_keywords = set([token.text for token in res_doc if token.text in SKILL_BANK])

    matched = list(jd_keywords.intersection(res_keywords))
    missing = list(jd_keywords.difference(res_keywords))

    # Boost match score if keywords are highly matched
    if jd_keywords:
        keyword_ratio = len(matched) / len(jd_keywords)
        match_percentage = round((match_percentage * 0.6) + (keyword_ratio * 40), 2)

    return {
        "match_percentage": min(match_percentage, 100.0),
        "matched_keywords": [m.title() for m in matched],
        "missing_keywords": [m.title() for m in missing]
    }

@app.post("/api/v1/ai/gap-analysis")
def skill_gap_analysis(request: GapAnalysisRequest):
    """
    Identifies missing skills from student profile and suggests training path resources.
    """
    student_set = set(s.lower() for s in request.student_skills)
    job_set = set(j.lower() for j in request.job_requirements)

    missing = list(job_set.difference(student_set))
    
    recommendations = {}
    for skill in missing:
        # Provide basic mock tutorial links for missing skills
        recommendations[skill.title()] = f"https://www.coursera.org/search?query={skill}"

    return {
        "missing_skills": [m.title() for m in missing],
        "recommendations": recommendations,
        "readiness_index": round((len(job_set - set(missing)) / len(job_set)) * 100, 2) if job_set else 100.0
    }

@app.post("/api/v1/ai/chatbot")
def career_chatbot(request: ChatbotRequest):
    """
    RAG-inspired dynamic career helper chatbot.
    """
    msg = request.message.lower()
    ctx = request.student_context or {}
    student_name = ctx.get("first_name", "Student")
    cgpa = ctx.get("cgpa", 0.0)
    skills = ctx.get("skills", [])

    # Dynamic rules
    if "resume" in msg:
        reply = f"Hello {student_name}! To build an ATS-friendly resume, focus on adding quantitative results (e.g. 'improved performance by 20%'). Make sure to list: {', '.join(skills[:3])} prominently."
    elif "eligible" in msg or "eligibility" in msg:
        if cgpa < 8.0:
            reply = f"With a CGPA of {cgpa}, you meet eligibility for general recruitment. Some Dream companies (like Google) require 8.0+ or 8.5+. Focus on coding tests to boost your readiness profile!"
        else:
            reply = f"Great news! Your CGPA of {cgpa} makes you highly eligible for top-tier hiring drives. Be sure your resume matches the job descriptions!"
    elif "interview" in msg:
        reply = "I recommend practicing LeetCode medium questions and reviewing Object-Oriented Design. You can trigger mock interview modules right in the dashboard."
    elif "jobs" in msg or "recommend" in msg:
        reply = f"Based on your skill profile in {', '.join(skills[:3])}, I recommend applying for Software Engineer and full-stack developer drives. Let me know if you want to run a profile analysis."
    else:
        reply = f"Hi {student_name}, I'm your TalentBridge AI Career advisor. I can help with resume refinement suggestions, mock interviews, eligibility queries, or skill path recommendation lists. Ask me anything!"

    return {"reply": reply}

@app.post("/api/v1/ai/generate-questions")
def generate_questions(request: QuestionGenRequest):
    """
    Generate customized technical coding/conceptual questions for interviews.
    """
    questions = []
    
    # Generate mock questions based on skills
    for skill in request.skills[:3]:
        if skill.lower() in ["java", "spring boot"]:
            questions.append({
                "topic": skill,
                "question": "Explain the difference between Optimistic locking and Pessimistic locking in Spring Boot JPA.",
                "sample_answer": "Optimistic locking checks for version conflicts on commit; Pessimistic locking locks the database row immediately."
            })
            questions.append({
                "topic": skill,
                "question": "What is garbage collection in Java, and how does G1 Collector function?",
                "sample_answer": "G1 GC splits the heap into regions and performs incremental collections to achieve predictable pauses."
            })
        elif skill.lower() in ["python", "machine learning"]:
            questions.append({
                "topic": skill,
                "question": "Explain L1 and L2 regularization and their main differences.",
                "sample_answer": "L1 (Lasso) adds absolute weights leading to sparse feature selection; L2 (Ridge) adds squared weights."
            })
        else:
            questions.append({
                "topic": skill,
                "question": f"Explain key architecture patterns for building a scaling system in {skill}.",
                "sample_answer": "Requires proper modularity, horizontal clustering, and stateless endpoints."
            })

    if not questions:
        questions.append({
            "topic": "General Coding",
            "question": f"Design a rate limiter application suitable for a backend running {request.job_title}.",
            "sample_answer": "Use Token bucket or sliding window algorithm inside a Redis cache layer."
        })

    return {"job_title": request.job_title, "difficulty": request.difficulty, "questions": questions}
