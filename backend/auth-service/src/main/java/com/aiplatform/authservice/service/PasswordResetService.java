package com.aiplatform.authservice.service;

import com.aiplatform.authservice.entity.PasswordResetToken;
import com.aiplatform.authservice.entity.User;
import com.aiplatform.authservice.repository.PasswordResetRepository;
import com.aiplatform.authservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final PasswordResetRepository passwordResetRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.frontend-url:http://localhost:5173}")
    private String frontendUrl;

    @Transactional
    public boolean initiatePasswordReset(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            log.warn("Password reset requested for non-existent email: {}", email);
            // Return true anyway to prevent email enumeration attacks
            return true;
        }

        // Generate unique token
        String token = UUID.randomUUID().toString();

        // Save token
        PasswordResetToken resetToken = PasswordResetToken.builder()
                .token(token)
                .email(email)
                .createdAt(LocalDateTime.now())
                .expiresAt(LocalDateTime.now().plusHours(1)) // 1 hour validity
                .used(false)
                .build();

        passwordResetRepository.save(resetToken);
        log.info("Generated password reset token for email: {}", email);

        // Build reset link
        String resetLink = frontendUrl + "/reset-password?token=" + token;

        // Send email
        emailService.sendPasswordResetEmail(email, resetLink);

        return true;
    }

    @Transactional
    public boolean resetPassword(String token, String newPassword) {
        Optional<PasswordResetToken> tokenOpt = passwordResetRepository.findByTokenAndUsedFalse(token);

        if (tokenOpt.isEmpty()) {
            log.warn("Invalid or used password reset token: {}", token);
            return false;
        }

        PasswordResetToken resetToken = tokenOpt.get();

        // Check if token is expired
        if (LocalDateTime.now().isAfter(resetToken.getExpiresAt())) {
            log.warn("Expired password reset token: {}", token);
            return false;
        }

        // Find user
        Optional<User> userOpt = userRepository.findByEmail(resetToken.getEmail());
        if (userOpt.isEmpty()) {
            log.error("User not found for password reset: {}", resetToken.getEmail());
            return false;
        }

        // Update password
        User user = userOpt.get();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        // Mark token as used
        resetToken.setUsed(true);
        passwordResetRepository.save(resetToken);

        log.info("Password reset successful for: {}", user.getEmail());
        return true;
    }

    public boolean isValidToken(String token) {
        Optional<PasswordResetToken> tokenOpt = passwordResetRepository.findByTokenAndUsedFalse(token);

        if (tokenOpt.isEmpty()) {
            return false;
        }

        PasswordResetToken resetToken = tokenOpt.get();
        return !LocalDateTime.now().isAfter(resetToken.getExpiresAt());
    }
}
