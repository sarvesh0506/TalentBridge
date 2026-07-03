package com.talentbridge.backend.repository;

import com.talentbridge.backend.model.CodingTest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CodingTestRepository extends JpaRepository<CodingTest, Long> {
}
