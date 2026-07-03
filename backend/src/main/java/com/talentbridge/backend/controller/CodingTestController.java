package com.talentbridge.backend.controller;

import com.talentbridge.backend.model.CodingTest;
import com.talentbridge.backend.model.StudentTestSubmission;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.UserRepository;
import com.talentbridge.backend.service.CodingTestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/tests")
@RequiredArgsConstructor
public class CodingTestController {

    private final CodingTestService codingTestService;
    private final UserRepository userRepository;

    private User getUser(UserDetails userDetails) {
        return userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Current user not found"));
    }

    @GetMapping
    public ResponseEntity<List<CodingTest>> getAllTests() {
        return ResponseEntity.ok(codingTestService.getAllTests());
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<StudentTestSubmission> submitTest(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id,
            @RequestBody Map<String, Object> payload) {
        User user = getUser(userDetails);
        Integer score = (Integer) payload.get("score");
        String code = (String) payload.get("code");
        return ResponseEntity.ok(codingTestService.submitTest(user, id, score, code));
    }

    @GetMapping("/submissions")
    public ResponseEntity<List<StudentTestSubmission>> getMySubmissions(@AuthenticationPrincipal UserDetails userDetails) {
        User user = getUser(userDetails);
        return ResponseEntity.ok(codingTestService.getSubmissionsForStudent(user));
    }
}
