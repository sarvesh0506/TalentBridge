package com.talentbridge.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    @Column(name = "roll_number", unique = true, nullable = false, length = 50)
    private String rollNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id")
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "batch_id")
    private Batch batch;

    @Builder.Default
    private BigDecimal cgpa = BigDecimal.ZERO;

    @Column(name = "tenth_percentage")
    @Builder.Default
    private BigDecimal tenthPercentage = BigDecimal.ZERO;

    @Column(name = "twelfth_percentage")
    @Builder.Default
    private BigDecimal twelfthPercentage = BigDecimal.ZERO;

    @Column(name = "active_backlogs")
    @Builder.Default
    private Integer activeBacklogs = 0;

    @Column(name = "history_of_backlogs")
    @Builder.Default
    private Integer historyOfBacklogs = 0;

    @Column(length = 20)
    private String gender;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    private String address;

    @Column(name = "skills_csv")
    private String skillsCsv;

    @Column(name = "resume_url")
    private String resumeUrl;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
