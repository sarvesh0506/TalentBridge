-- TalentBridge AI - PostgreSQL Seed Data

-- 1. Insert Roles
INSERT INTO roles (name, description) VALUES
('ROLE_ADMIN', 'System Administrator with full permissions'),
('ROLE_PLACEMENT_OFFER', 'Placement Officer managing drives, eligibility, and stats'),
('ROLE_STUDENT', 'Student looking for placement opportunities'),
('ROLE_COMPANY', 'Company representative/admin'),
('ROLE_HR', 'Human Resource recruiter managing applicants & offers'),
('ROLE_INTERVIEWER', 'Technical/HR interviewer reviewing candidates'),
('ROLE_TRAINING_OFFICER', 'Training officer offering preparatory tests & study guides'),
('ROLE_DEPT_COORDINATOR', 'Department coordinator verifying students and departmental stats');

-- 2. Insert Departments & Courses
INSERT INTO departments (name, code, description) VALUES
('Computer Science and Engineering', 'CSE', 'Department of computer studies & programming'),
('Electronics and Communication Engineering', 'ECE', 'Department of circuits, signal processing, & communications'),
('Mechanical Engineering', 'ME', 'Department of design, dynamics, & thermals');

INSERT INTO courses (department_id, name, code, duration_years) VALUES
(1, 'Bachelor of Technology in CSE', 'BTECH-CSE', 4),
(1, 'Master of Technology in CSE', 'MTECH-CSE', 2),
(2, 'Bachelor of Technology in ECE', 'BTECH-ECE', 4),
(3, 'Bachelor of Technology in Mechanical', 'BTECH-ME', 4);

-- 3. Insert Batches
INSERT INTO batches (passing_year, academic_status) VALUES
(2025, 'GRADUATED'),
(2026, 'ACTIVE'),
(2027, 'ACTIVE');

-- 4. Insert Centralized Master Skills
INSERT INTO skills (name, category) VALUES
('Java', 'Backend'),
('Python', 'AI/Data Science'),
('JavaScript', 'Frontend'),
('React', 'Frontend'),
('Spring Boot', 'Backend'),
('Docker', 'DevOps'),
('Machine Learning', 'AI/Data Science'),
('PostgreSQL', 'Database'),
('System Design', 'Core Computer Science'),
('Communications', 'Soft Skills');

-- 5. Insert Users (Passwords are hashed for security - using bcrypt representation of 'password')
-- bcrypt('$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG') = 'password'
INSERT INTO users (username, email, password_hash, first_name, last_name, phone_number, is_active, is_verified) VALUES
('admin', 'admin@talentbridge.edu', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'System', 'Admin', '+1234567890', true, true),
('officer', 'po@talentbridge.edu', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'Sarah', 'Placement', '+1234567891', true, true),
('johndoe', 'john.doe@talentbridge.edu', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'John', 'Doe', '+1234567892', true, true),
('janesmith', 'jane.smith@talentbridge.edu', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'Jane', 'Smith', '+1234567893', true, true),
('google_hr', 'recruiter@google.com', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'David', 'Recruiter', '+1234567894', true, true),
('interviewer_alex', 'alex@talentbridge.edu', '$2a$12$R9h/lIPzNgbC6DU2.U0MSu9pXq0bX5C0V6a26/V89pLgZp4D2H2uG', 'Alex', 'Interviewer', '+1234567895', true, true);

-- Assign User Roles
INSERT INTO user_roles (user_id, role_id) VALUES
(1, 1), -- Admin
(2, 2), -- Placement Officer
(3, 3), -- Student (John Doe)
(4, 3), -- Student (Jane Smith)
(5, 5), -- HR (Google Recruiter)
(6, 6); -- Interviewer (Alex)

-- 6. Insert Student Profiles & Academic Records
INSERT INTO student_profiles (user_id, roll_number, department_id, course_id, batch_id, cgpa, tenth_percentage, twelfth_percentage, active_backlogs, history_of_backlogs, gender, date_of_birth, address, skills_csv, resume_url) VALUES
(3, 'CS2022001', 1, 1, 2, 8.85, 92.40, 88.60, 0, 0, 'MALE', '2004-05-15', '123 Tech Lane, Silicon Valley', 'Java, Spring Boot, PostgreSQL, Docker', 'https://talentbridge.s3.amazonaws.com/resumes/john_doe_resume.pdf'),
(4, 'CS2022002', 1, 1, 2, 9.10, 95.00, 92.50, 0, 0, 'FEMALE', '2004-08-20', '456 Algo Way, Silicon Valley', 'Python, Machine Learning, JavaScript, React', 'https://talentbridge.s3.amazonaws.com/resumes/jane_smith_resume.pdf');

-- Connect Student Skills
INSERT INTO student_skills (student_id, skill_id, proficiency_level) VALUES
(1, 1, 'EXPERT'),       -- John -> Java
(1, 5, 'EXPERT'),       -- John -> Spring Boot
(1, 8, 'INTERMEDIATE'), -- John -> PostgreSQL
(1, 6, 'BEGINNER'),     -- John -> Docker
(2, 2, 'EXPERT'),       -- Jane -> Python
(2, 7, 'EXPERT'),       -- Jane -> Machine Learning
(2, 3, 'INTERMEDIATE'), -- Jane -> JavaScript
(2, 4, 'INTERMEDIATE'); -- Jane -> React

-- Connect Student Links
INSERT INTO student_links (student_id, linkedin_url, github_url, leetcode_url, hackerrank_url, portfolio_url) VALUES
(1, 'https://linkedin.com/in/johndoe', 'https://github.com/johndoe', 'https://leetcode.com/johndoe', 'https://hackerrank.com/johndoe', 'https://johndoe.dev'),
(2, 'https://linkedin.com/in/janesmith', 'https://github.com/janesmith', 'https://leetcode.com/janesmith', 'https://hackerrank.com/janesmith', 'https://janesmith.dev');

-- Insert Student Experiences
INSERT INTO student_experiences (student_id, company_name, role, description, location, start_date, end_date, is_current) VALUES
(1, 'TechCorp Solutions', 'Software Developer Intern', 'Worked on enterprise web applications using Spring Boot and Postgres.', 'San Francisco', '2025-05-01', '2025-07-31', false),
(2, 'DataLab AI', 'ML Engineering Intern', 'Built predictive analytics pipelines and tuned neural network models.', 'Remote', '2025-06-01', '2025-08-31', false);

-- Insert Student Projects
INSERT INTO student_projects (student_id, title, description, technologies_used, project_link, github_link, start_date, end_date) VALUES
(1, 'E-Commerce Platform', 'A highly scalable e-commerce site using microservices and Redis caching.', 'Java, Spring Boot, Redis, Docker', 'https://scalecard.example.com', 'https://github.com/johndoe/scaler', '2024-09-01', '2024-12-15'),
(2, 'Pneumonia Detector', 'A CNN model trained on Chest X-Rays to identify pneumonia cases.', 'Python, TensorFlow, Flask', 'https://healthai.example.com', 'https://github.com/janesmith/pneumonia', '2024-10-01', '2025-01-20');

-- 7. Insert Companies & Company HR
INSERT INTO companies (name, website, industry, tier, is_approved, description) VALUES
('Google', 'https://careers.google.com', 'Technology', 'DREAM', true, 'A multinational technology company focusing on search engine technology, online advertising, cloud computing, and computer software.'),
('Meta', 'https://careers.meta.com', 'Social Media / VR', 'DREAM', true, 'Building technologies that help people connect, find communities, and grow businesses.'),
('Infosys', 'https://www.infosys.com', 'IT Services', 'TIER_3', true, 'A global leader in next-generation digital services and consulting.');

INSERT INTO company_hr (user_id, company_id, designation, created_at) VALUES
(5, 1, 'Senior Recruiting Coordinator', CURRENT_TIMESTAMP);

-- 8. Insert Placement Drives & Job Openings
INSERT INTO placement_drives (name, company_id, start_date, end_date, status, coordinator_id, description) VALUES
('Google Elite Hiring Drive 2026', 1, '2026-08-01', '2026-08-15', 'UPCOMING', 2, 'Annual campus placement drive for Google Technical Roles');

INSERT INTO job_openings (company_id, title, description, requirements, location, package_lpa, employment_type, status) VALUES
(1, 'Associate Software Engineer', 'Design and implement core software systems. Collaborate with cross-functional teams to build the future of Google Search.', 'Excellent coding skills in C++, Java, or Python. Understanding of data structures and algorithms.', 'Bangalore, India', 32.50, 'FULL_TIME', 'OPEN'),
(1, 'Machine Learning Resident', 'Work alongside researchers to train massive deep learning models for NLP and Vision applications.', 'Familiarity with PyTorch, JAX, NumPy, Pandas, and neural networks architecture.', 'Bangalore, India', 40.00, 'FULL_TIME', 'OPEN');

-- Eligibility Criteria
INSERT INTO job_eligibility (job_opening_id, min_cgpa, max_active_backlogs, max_history_backlogs, allowed_batches_csv) VALUES
(1, 8.00, 0, 2, '2026'),
(2, 8.50, 0, 1, '2026');

-- Map allowed branches (CSE ECE)
INSERT INTO job_branches (job_opening_id, department_id) VALUES
(1, 1), -- CSE for ASE
(1, 2), -- ECE for ASE
(2, 1); -- CSE only for ML Resident

-- 9. Insert Job Applications
INSERT INTO job_applications (job_opening_id, student_id, status, ai_rank, ats_match_percentage) VALUES
(1, 1, 'APPLIED', 1, 85.00),  -- John applied to Associate Software Engineer
(2, 2, 'APPLIED', 1, 92.50);  -- Jane applied to ML Resident

-- 10. Coding Test Setup
INSERT INTO coding_tests (title, description, duration_minutes, passing_score, created_by) VALUES
('Google CSE Screening Test 2026', 'Online assessment covering Data Structures, Algorithms, and System concepts.', 90, 60, 2);

INSERT INTO test_questions (coding_test_id, title, problem_statement, type, difficulty, points) VALUES
(1, 'Reverse a Linked List', 'Given the head of a singly linked list, reverse the list, and return its head.', 'PROGRAMMING', 'EASY', 20),
(1, 'Merge K Sorted Lists', 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.', 'PROGRAMMING', 'HARD', 50),
(1, 'ACID Properties MCQ', 'Which of the following describes the Durability property in ACID?', 'MCQ', 'EASY', 10);

INSERT INTO test_options (question_id, option_text, is_correct) VALUES
(3, 'Transactions must be complete or fail fully.', false),
(3, 'Concurrent transactions leave the database in the same state.', false),
(3, 'Committed data persists even during a system crash.', true),
(3, 'Constraints are checked before and after transactions.', false);

-- 11. Availability & Interviews Setup
INSERT INTO interviewers (user_id, specialization, years_experience) VALUES
(6, 'Algorithms & Distributed Systems', 8);

INSERT INTO meeting_rooms (room_name, provider, meeting_url) VALUES
('Google Meet Room A', 'GOOGLE_MEET', 'https://meet.google.com/abc-defg-hij'),
('Teams Room 1', 'TEAMS', 'https://teams.microsoft.com/l/meetup-join/123');

-- 12. Email Templates
INSERT INTO email_templates (name, subject, body_html) VALUES
('OFFER_LETTER_ISSUED', 'Congratulations! Placement Offer from {company_name}', '<p>Dear {student_name},</p><p>We are thrilled to inform you that you have received an offer for the position of <strong>{job_title}</strong> at <strong>{company_name}</strong> with a package of {salary_lpa} LPA.</p><p>Please review and accept your offer letter in the TalentBridge portal before the deadline.</p><p>Regards,<br>Placement Cell</p>'),
('INTERVIEW_SCHEDULED', 'Interview Scheduled - Round {round_number} for {company_name}', '<p>Dear {student_name},</p><p>Your interview for the <strong>{job_title}</strong> opening has been scheduled on {start_time} for Round {round_number}.</p><p>Meeting Link: <a href="{meeting_url}">{meeting_url}</a></p><p>Best of luck!</p>');

-- 13. System Settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('allow_student_registration', 'true', 'Enable/disable student signup form'),
('max_resume_file_size_mb', '5', 'Maximum allowed resume upload size'),
('smtp_server', 'smtp.talentbridge.edu', 'Institutional SMTP configuration');
