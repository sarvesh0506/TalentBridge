package com.talentbridge.backend.controller;

import com.talentbridge.backend.model.StudentProfile;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.UserRepository;
import com.talentbridge.backend.service.AIService;
import com.talentbridge.backend.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/students")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;
    private final UserRepository userRepository;
    private final AIService aiService;

    private User getUser(UserDetails userDetails) {
        return userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Current user not found"));
    }

    @GetMapping("/profile")
    public ResponseEntity<StudentProfile> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        User user = getUser(userDetails);
        return ResponseEntity.ok(studentService.getProfile(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<StudentProfile> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody StudentProfile updatedProfile) {
        User user = getUser(userDetails);
        return ResponseEntity.ok(studentService.updateProfile(user, updatedProfile));
    }

    @PostMapping("/resume/upload")
    public ResponseEntity<Map<String, String>> uploadResume(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam("file") MultipartFile file) {
        User user = getUser(userDetails);
        String url = studentService.uploadResume(user, file);
        
        Map<String, String> response = new HashMap<>();
        response.put("url", url);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> payload) {
        User user = getUser(userDetails);
        StudentProfile profile = studentService.getProfile(user);

        Map<String, Object> context = new HashMap<>();
        context.put("first_name", user.getFirstName());
        context.put("cgpa", profile.getCgpa());
        context.put("skills", List.of(profile.getSkillsCsv() != null ? profile.getSkillsCsv().split(",") : new String[]{}));

        String reply = aiService.getChatbotReply(payload.get("message"), context);
        Map<String, String> response = new HashMap<>();
        response.put("reply", reply);
        return ResponseEntity.ok(response);
    }
}
