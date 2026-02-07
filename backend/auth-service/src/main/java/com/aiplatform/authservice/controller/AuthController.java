package com.aiplatform.authservice.controller;

import com.aiplatform.authservice.dto.AuthResponse;
import com.aiplatform.authservice.dto.LoginRequest;
import com.aiplatform.authservice.dto.VerifyOtpRequest;
import com.aiplatform.authservice.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174" })
public class AuthController {

    private final AuthService authService;
    private final com.aiplatform.authservice.service.PasswordResetService passwordResetService;

    /**
     * Step 1: Validate credentials and send OTP
     * POST /auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.initiateLogin(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Step 2: Verify OTP and get JWT token
     * POST /auth/verify-otp
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<AuthResponse> verifyOtp(@Valid @RequestBody VerifyOtpRequest request) {
        AuthResponse response = authService.verifyOtpAndLogin(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Forgot Password - Send reset link
     * POST /auth/forgot-password
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<AuthResponse> forgotPassword(
            @Valid @RequestBody com.aiplatform.authservice.dto.ForgotPasswordRequest request) {
        passwordResetService.initiatePasswordReset(request.getEmail());
        return ResponseEntity.ok(AuthResponse.builder()
                .success(true)
                .message("If this email exists, a password reset link has been sent.")
                .build());
    }

    /**
     * Reset Password - Set new password
     * POST /auth/reset-password
     */
    @PostMapping("/reset-password")
    public ResponseEntity<AuthResponse> resetPassword(
            @Valid @RequestBody com.aiplatform.authservice.dto.ResetPasswordRequest request) {
        boolean success = passwordResetService.resetPassword(request.getToken(), request.getNewPassword());
        if (success) {
            return ResponseEntity.ok(AuthResponse.builder()
                    .success(true)
                    .message("Password reset successful. You can now login with your new password.")
                    .build());
        } else {
            return ResponseEntity.ok(AuthResponse.builder()
                    .success(false)
                    .message("Invalid or expired reset link. Please request a new one.")
                    .build());
        }
    }

    /**
     * Validate Reset Token
     * GET /auth/validate-reset-token?token=xxx
     */
    @GetMapping("/validate-reset-token")
    public ResponseEntity<AuthResponse> validateResetToken(@RequestParam String token) {
        boolean isValid = passwordResetService.isValidToken(token);
        return ResponseEntity.ok(AuthResponse.builder()
                .success(isValid)
                .message(isValid ? "Token is valid" : "Invalid or expired token")
                .build());
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Auth Service is running");
    }
}
