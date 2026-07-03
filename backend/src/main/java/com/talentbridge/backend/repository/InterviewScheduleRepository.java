package com.talentbridge.backend.repository;

import com.talentbridge.backend.model.InterviewSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InterviewScheduleRepository extends JpaRepository<InterviewSchedule, Long> {
    List<InterviewSchedule> findByJobApplicationStudentId(Long studentId);
}
