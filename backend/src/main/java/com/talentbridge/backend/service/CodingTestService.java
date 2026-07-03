package com.talentbridge.backend.service;

import com.talentbridge.backend.model.CodingTest;
import com.talentbridge.backend.model.StudentProfile;
import com.talentbridge.backend.model.StudentTestSubmission;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.CodingTestRepository;
import com.talentbridge.backend.repository.StudentProfileRepository;
import com.talentbridge.backend.repository.StudentTestSubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CodingTestService {

    private final CodingTestRepository codingTestRepository;
    private final StudentTestSubmissionRepository submissionRepository;
    private final StudentProfileRepository studentProfileRepository;

    @Transactional(readOnly = true)
    public List<CodingTest> getAllTests() {
        return codingTestRepository.findAll();
    }

    @Transactional
    public StudentTestSubmission submitTest(User user, Long testId, Integer score, String code) {
        StudentProfile student = studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        CodingTest test = codingTestRepository.findById(testId)
                .orElseThrow(() -> new RuntimeException("Coding test not found"));

        StudentTestSubmission submission = StudentTestSubmission.builder()
                .codingTest(test)
                .student(student)
                .score(score)
                .isPlagiarized(false)
                .plagiarismPercentage(BigDecimal.ZERO)
                .totalTimeTakenSeconds(450) // Mock duration
                .evaluationStatus("COMPLETED")
                .submittedAt(LocalDateTime.now())
                .build();

        return submissionRepository.save(submission);
    }

    @Transactional(readOnly = true)
    public List<StudentTestSubmission> getSubmissionsForStudent(User user) {
        StudentProfile student = studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));
        return submissionRepository.findByStudentId(student.getId());
    }
}
