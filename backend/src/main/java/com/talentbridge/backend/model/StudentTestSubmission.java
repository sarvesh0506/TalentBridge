package com.talentbridge.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_test_submissions", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"coding_test_id", "student_id"})
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentTestSubmission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "coding_test_id", nullable = false)
    private CodingTest codingTest;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private StudentProfile student;

    @Builder.Default
    private Integer score = 0;

    @Column(name = "is_plagiarized")
    @Builder.Default
    private Boolean isPlagiarized = false;

    @Column(name = "plagiarism_percentage")
    @Builder.Default
    private BigDecimal plagiarismPercentage = BigDecimal.ZERO;

    @Column(name = "submitted_at", updatable = false)
    private LocalDateTime submittedAt;

    @Column(name = "total_time_taken_seconds")
    @Builder.Default
    private Integer totalTimeTakenSeconds = 0;

    @Column(name = "evaluation_status")
    @Builder.Default
    private String evaluationStatus = "PENDING";

    @PrePersist
    protected void onCreate() {
        submittedAt = LocalDateTime.now();
    }
}
