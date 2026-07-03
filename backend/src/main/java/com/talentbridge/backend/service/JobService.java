package com.talentbridge.backend.service;

import com.talentbridge.backend.model.JobApplication;
import com.talentbridge.backend.model.JobOpening;
import com.talentbridge.backend.model.StudentProfile;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.JobApplicationRepository;
import com.talentbridge.backend.repository.JobOpeningRepository;
import com.talentbridge.backend.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobOpeningRepository jobOpeningRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final NotificationService notificationService;

    @Transactional(readOnly = true)
    public List<JobOpening> getAllOpenings() {
        return jobOpeningRepository.findByStatus("OPEN");
    }

    @Transactional(readOnly = true)
    public Optional<JobOpening> getOpeningById(Long id) {
        return jobOpeningRepository.findById(id);
    }

    @Transactional
    public JobOpening createOpening(JobOpening opening) {
        return jobOpeningRepository.save(opening);
    }

    @Transactional
    public JobApplication applyToJob(User user, Long jobOpeningId) {
        StudentProfile student = studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found for user: " + user.getUsername()));

        JobOpening opening = jobOpeningRepository.findById(jobOpeningId)
                .orElseThrow(() -> new RuntimeException("Job opening not found with ID: " + jobOpeningId));

        // Check Eligibility (CGPA and Backlogs)
        // Hardcoded check based on job details (usually reads from job_eligibility table)
        // For standard seeds, let's enforce a default CGPA criteria (e.g. 7.0)
        if (student.getCgpa().compareTo(new BigDecimal("7.00")) < 0) {
            throw new RuntimeException("CGPA is below the minimum required eligibility (7.00)");
        }
        if (student.getActiveBacklogs() > 0) {
            throw new RuntimeException("You cannot apply with active backlogs");
        }

        JobApplication application = JobApplication.builder()
                .jobOpening(opening)
                .student(student)
                .status("APPLIED")
                .atsMatchPercentage(new BigDecimal("75.00")) // Initial estimation
                .build();

        JobApplication saved = jobApplicationRepository.save(application);

        // Notify Student
        notificationService.sendNotification(user, 
                "Application Submitted", 
                "Successfully applied to " + opening.getTitle() + " at " + opening.getCompany().getName(), 
                "IN_APP");

        return saved;
    }

    @Transactional(readOnly = true)
    public List<JobApplication> getApplicationsForStudent(User user) {
        StudentProfile student = studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));
        return jobApplicationRepository.findByStudent(student);
    }

    @Transactional(readOnly = true)
    public List<JobApplication> getApplicationsForJob(Long jobOpeningId) {
        return jobApplicationRepository.findByJobOpeningId(jobOpeningId);
    }

    @Transactional
    public JobApplication updateApplicationStatus(Long applicationId, String status, String notes) {
        JobApplication application = jobApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);
        application.setStatusNotes(notes);
        JobApplication saved = jobApplicationRepository.save(application);

        // Notify Student
        notificationService.sendNotification(application.getStudent().getUser(),
                "Application Status Update",
                "Your application for " + application.getJobOpening().getTitle() + " was marked: " + status,
                "IN_APP");

        return saved;
    }
}
