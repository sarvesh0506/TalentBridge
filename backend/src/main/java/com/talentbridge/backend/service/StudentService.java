package com.talentbridge.backend.service;

import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.model.ObjectMetadata;
import com.amazonaws.services.s3.model.PutObjectRequest;
import com.talentbridge.backend.model.StudentProfile;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.io.InputStream;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentProfileRepository studentProfileRepository;
    private final AmazonS3 s3Client;

    @Value("${aws.s3.bucket-name}")
    private String bucketName;

    @Transactional(readOnly = true)
    public StudentProfile getProfile(User user) {
        return studentProfileRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Student profile not found for user: " + user.getUsername()));
    }

    @Transactional
    public StudentProfile updateProfile(User user, StudentProfile updatedData) {
        StudentProfile existing = getProfile(user);
        existing.setCgpa(updatedData.getCgpa());
        existing.setTenthPercentage(updatedData.getTenthPercentage());
        existing.setTwelfthPercentage(updatedData.getTwelfthPercentage());
        existing.setActiveBacklogs(updatedData.getActiveBacklogs());
        existing.setHistoryOfBacklogs(updatedData.getHistoryOfBacklogs());
        existing.setGender(updatedData.getGender());
        existing.setAddress(updatedData.getAddress());
        existing.setSkillsCsv(updatedData.getSkillsCsv());
        return studentProfileRepository.save(existing);
    }

    @Transactional
    public String uploadResume(User user, MultipartFile file) {
        StudentProfile profile = getProfile(user);
        String s3Key = "resumes/" + UUID.randomUUID() + "_" + file.getOriginalFilename();

        try {
            // Verify if bucket exists, otherwise create it
            if (!s3Client.doesBucketExistV2(bucketName)) {
                s3Client.createBucket(bucketName);
            }

            ObjectMetadata metadata = new ObjectMetadata();
            metadata.setContentType(file.getContentType());
            metadata.setContentLength(file.getSize());

            try (InputStream inputStream = file.getInputStream()) {
                s3Client.putObject(new PutObjectRequest(bucketName, s3Key, inputStream, metadata));
            }

            // Retrieve object public URL (or local MinIO proxy URL)
            String fileUrl = s3Client.getUrl(bucketName, s3Key).toString();
            profile.setResumeUrl(fileUrl);
            studentProfileRepository.save(profile);

            return fileUrl;
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload resume to storage: " + e.getMessage(), e);
        }
    }
}
