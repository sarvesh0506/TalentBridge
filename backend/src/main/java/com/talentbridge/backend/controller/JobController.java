package com.talentbridge.backend.controller;

import com.talentbridge.backend.model.JobApplication;
import com.talentbridge.backend.model.JobOpening;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.UserRepository;
import com.talentbridge.backend.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;
    private final UserRepository userRepository;

    private User getUser(UserDetails userDetails) {
        return userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Current user not found"));
    }

    @GetMapping
    public ResponseEntity<List<JobOpening>> getAllOpenings() {
        return ResponseEntity.ok(jobService.getAllOpenings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobOpening> getOpeningById(@PathVariable Long id) {
        return jobService.getOpeningById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<JobOpening> createOpening(@RequestBody JobOpening opening) {
        return ResponseEntity.ok(jobService.createOpening(opening));
    }

    @PostMapping("/{id}/apply")
    public ResponseEntity<JobApplication> applyToJob(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        User user = getUser(userDetails);
        return ResponseEntity.ok(jobService.applyToJob(user, id));
    }

    @GetMapping("/applications")
    public ResponseEntity<List<JobApplication>> getMyApplications(@AuthenticationPrincipal UserDetails userDetails) {
        User user = getUser(userDetails);
        return ResponseEntity.ok(jobService.getApplicationsForStudent(user));
    }

    @GetMapping("/{id}/applications")
    public ResponseEntity<List<JobApplication>> getJobApplications(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.getApplicationsForJob(id));
    }

    @PutMapping("/applications/{applicationId}")
    public ResponseEntity<JobApplication> updateApplicationStatus(
            @PathVariable Long applicationId,
            @RequestParam String status,
            @RequestParam(required = false) String notes) {
        return ResponseEntity.ok(jobService.updateApplicationStatus(applicationId, status, notes));
    }
}
