package com.talentbridge.backend.service;

import com.talentbridge.backend.config.JwtTokenProvider;
import com.talentbridge.backend.dto.LoginRequest;
import com.talentbridge.backend.dto.LoginResponse;
import com.talentbridge.backend.dto.RegisterRequest;
import com.talentbridge.backend.model.Role;
import com.talentbridge.backend.model.StudentProfile;
import com.talentbridge.backend.model.User;
import com.talentbridge.backend.repository.RoleRepository;
import com.talentbridge.backend.repository.StudentProfileRepository;
import com.talentbridge.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public LoginResponse authenticateUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User user = userRepository.findByUsername(userDetails.getUsername()).orElseThrow();

        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        return LoginResponse.builder()
                .token(jwt)
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .roles(roles)
                .build();
    }

    @Transactional
    public User registerUser(RegisterRequest registerRequest) {
        if (userRepository.existsByUsername(registerRequest.getUsername())) {
            throw new RuntimeException("Username is already taken!");
        }

        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Email address already in use!");
        }

        String roleName = registerRequest.getRole() != null ? registerRequest.getRole() : "ROLE_STUDENT";
        Role userRole = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("User Role " + roleName + " not found."));

        User user = User.builder()
                .username(registerRequest.getUsername())
                .email(registerRequest.getEmail())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .firstName(registerRequest.getFirstName())
                .lastName(registerRequest.getLastName())
                .isActive(true)
                .isVerified(false)
                .roles(Collections.singleton(userRole))
                .build();

        User savedUser = userRepository.save(user);

        // If register role is student, create empty profile
        if ("ROLE_STUDENT".equals(roleName)) {
            StudentProfile profile = StudentProfile.builder()
                    .user(savedUser)
                    .rollNumber("ROLL_" + savedUser.getId() + "_" + System.currentTimeMillis() % 10000)
                    .cgpa(BigDecimal.ZERO)
                    .tenthPercentage(BigDecimal.ZERO)
                    .twelfthPercentage(BigDecimal.ZERO)
                    .activeBacklogs(0)
                    .historyOfBacklogs(0)
                    .build();
            studentProfileRepository.save(profile);
        }

        return savedUser;
    }
}
