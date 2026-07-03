package com.talentbridge.backend.repository;

import com.talentbridge.backend.model.StudentTestSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentTestSubmissionRepository extends JpaRepository<StudentTestSubmission, Long> {
    List<StudentTestSubmission> findByStudentId(Long studentId);
    Optional<StudentTestSubmission> findByCodingTestIdAndStudentId(Long codingTestId, Long studentId);
}
