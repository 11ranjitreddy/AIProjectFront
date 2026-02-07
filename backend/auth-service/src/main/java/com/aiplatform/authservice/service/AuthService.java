package com.aiplatform.authservice.service;

import com.aiplatform.authservice.dto.AuthResponse;
import com.aiplatform.authservice.dto.LoginRequest;
import com.aiplatform.authservice.dto.VerifyOtpRequest;
import com.aiplatform.authservice.entity.User;
import com.aiplatform.authservice.repository.UserRepository;
import com.aiplatform.authservice.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;
        private final OtpService otpService;
        private final JwtUtil jwtUtil;

        /**
         * Login Flow:
         * - If email is NOT verified: Send OTP for verification
         * - If email IS verified: Issue JWT directly (no OTP needed)
         */
        public AuthResponse initiateLogin(LoginRequest request) {
                Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

                if (userOpt.isEmpty()) {
                        log.warn("Login attempt for non-existent user: {}", request.getEmail());
                        return AuthResponse.builder()
                                        .success(false)
                                        .message("Invalid credentials")
                                        .build();
                }

                User user = userOpt.get();

                if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                        log.warn("Invalid password for user: {}", request.getEmail());
                        return AuthResponse.builder()
                                        .success(false)
                                        .message("Invalid credentials")
                                        .build();
                }

                if (!user.isActive()) {
                        log.warn("Login attempt for inactive user: {}", request.getEmail());
                        return AuthResponse.builder()
                                        .success(false)
                                        .message("Account is deactivated")
                                        .build();
                }

                // Check if email is already verified
                if (user.isEmailVerified()) {
                        // Direct login - no OTP needed!
                        log.info("Email verified user logging in directly: {}", user.getEmail());
                        return issueTokenAndRespond(user, "Login successful");
                }

                // Email not verified - send OTP for first-time verification
                otpService.generateAndSendOtp(user.getEmail());
                log.info("OTP sent for first-time email verification: {}", user.getEmail());

                return AuthResponse.builder()
                                .success(true)
                                .requiresOtp(true)
                                .message("Please verify your email. OTP sent to your email address.")
                                .build();
        }

        /**
         * Verify OTP and mark email as verified, then issue JWT
         */
        @Transactional
        public AuthResponse verifyOtpAndLogin(VerifyOtpRequest request) {
                // Verify OTP
                boolean isValid = otpService.verifyOtp(request.getEmail(), request.getOtp());

                if (!isValid) {
                        return AuthResponse.builder()
                                        .success(false)
                                        .message("Invalid or expired OTP")
                                        .build();
                }

                // Get user
                Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
                if (userOpt.isEmpty()) {
                        return AuthResponse.builder()
                                        .success(false)
                                        .message("User not found")
                                        .build();
                }

                User user = userOpt.get();

                // Mark email as verified (for future direct login)
                if (!user.isEmailVerified()) {
                        user.setEmailVerified(true);
                        userRepository.save(user);
                        log.info("Email verified for user: {}", user.getEmail());
                }

                return issueTokenAndRespond(user, "Email verified! Login successful");
        }

        /**
         * Helper: Generate JWT and build success response
         */
        private AuthResponse issueTokenAndRespond(User user, String message) {
                // Generate JWT token
                String token = jwtUtil.generateToken(
                                user.getEmail(),
                                user.getRole().name(),
                                user.getId());

                // Build user DTO
                AuthResponse.UserDto userDto = AuthResponse.UserDto.builder()
                                .id(user.getId())
                                .name(user.getName())
                                .email(user.getEmail())
                                .role(user.getRole().name().toLowerCase())
                                .department(user.getDepartment())
                                .build();

                log.info("User logged in successfully: {}", user.getEmail());

                return AuthResponse.builder()
                                .success(true)
                                .message(message)
                                .token(token)
                                .user(userDto)
                                .build();
        }
}
