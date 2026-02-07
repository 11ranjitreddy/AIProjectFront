package com.aiplatform.authservice.service;

import com.aiplatform.authservice.entity.OtpRecord;
import com.aiplatform.authservice.repository.OtpRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class OtpService {

    private final OtpRepository otpRepository;
    private final EmailService emailService;

    @Value("${otp.expiration-minutes:5}")
    private int expirationMinutes;

    @Value("${otp.length:6}")
    private int otpLength;

    private final SecureRandom secureRandom = new SecureRandom();

    @Transactional
    public String generateAndSendOtp(String email) {
        // Generate random OTP
        String otp = generateOtp();

        // Save OTP record
        OtpRecord otpRecord = OtpRecord.builder()
                .email(email)
                .otp(otp)
                .createdAt(LocalDateTime.now())
                .expiresAt(LocalDateTime.now().plusMinutes(expirationMinutes))
                .used(false)
                .build();

        otpRepository.save(otpRecord);
        log.info("Generated OTP for email: {}", email);

        // Send OTP via email (AWS SES)
        emailService.sendOtpEmail(email, otp);

        return otp;
    }

    @Transactional
    public boolean verifyOtp(String email, String otp) {
        Optional<OtpRecord> otpRecordOpt = otpRepository
                .findTopByEmailAndUsedFalseOrderByCreatedAtDesc(email);

        if (otpRecordOpt.isEmpty()) {
            log.warn("No valid OTP found for email: {}", email);
            return false;
        }

        OtpRecord otpRecord = otpRecordOpt.get();

        // Check if OTP matches
        if (!otpRecord.getOtp().equals(otp)) {
            log.warn("OTP mismatch for email: {}", email);
            return false;
        }

        // Check if OTP is expired
        if (LocalDateTime.now().isAfter(otpRecord.getExpiresAt())) {
            log.warn("OTP expired for email: {}", email);
            return false;
        }

        // Mark OTP as used
        otpRecord.setUsed(true);
        otpRepository.save(otpRecord);
        log.info("OTP verified successfully for email: {}", email);

        return true;
    }

    private String generateOtp() {
        StringBuilder otp = new StringBuilder();
        for (int i = 0; i < otpLength; i++) {
            otp.append(secureRandom.nextInt(10));
        }
        return otp.toString();
    }
}
