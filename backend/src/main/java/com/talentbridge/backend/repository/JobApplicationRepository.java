package com.talentbridge.backend.repository;

import com.talentbridge.backend.model.JobApplication;
import com.talentbridge.backend.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByStudent(StudentProfile student);
    List<JobApplication> findByJobOpeningId(Long jobOpeningId);
    Optional<JobApplication> findByJobOpeningIdAndStudentId(Long jobOpeningId, Long studentId);
}
