package com.aiplatform.authservice.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.ses.SesClient;
import software.amazon.awssdk.services.ses.model.*;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class EmailService {

    @Value("${aws.region}")
    private String awsRegion;

    @Value("${aws.ses.from-email}")
    private String fromEmail;

    @Value("${aws.ses.mock-mode:true}")
    private boolean mockMode;

    public void sendOtpEmail(String toEmail, String otp) {
        if (mockMode) {
            // In mock mode, just log the OTP (for development/testing)
            log.info("===========================================");
            log.info("MOCK EMAIL - OTP for {}: {}", toEmail, otp);
            log.info("===========================================");
            return;
        }

        try {
            SesClient sesClient = SesClient.builder()
                    .region(Region.of(awsRegion))
                    .credentialsProvider(DefaultCredentialsProvider.create())
                    .build();

            String subject = "AI Enterprise Platform - Your Verification Code";
            String htmlBody = buildOtpEmailHtml(otp);
            String textBody = "Your OTP verification code is: " + otp + ". This code will expire in 5 minutes.";

            SendEmailRequest request = SendEmailRequest.builder()
                    .destination(Destination.builder()
                            .toAddresses(toEmail)
                            .build())
                    .message(Message.builder()
                            .subject(Content.builder()
                                    .charset("UTF-8")
                                    .data(subject)
                                    .build())
                            .body(Body.builder()
                                    .html(Content.builder()
                                            .charset("UTF-8")
                                            .data(htmlBody)
                                            .build())
                                    .text(Content.builder()
                                            .charset("UTF-8")
                                            .data(textBody)
                                            .build())
                                    .build())
                            .build())
                    .source(fromEmail)
                    .build();

            SendEmailResponse response = sesClient.sendEmail(request);
            log.info("OTP email sent successfully to {}. MessageId: {}", toEmail, response.messageId());

        } catch (SesException e) {
            log.error("Failed to send OTP email to {}: {}", toEmail, e.awsErrorDetails().errorMessage());
            throw new RuntimeException("Failed to send OTP email", e);
        }
    }

    public void sendPasswordResetEmail(String toEmail, String resetLink) {
        if (mockMode) {
            log.info("===========================================");
            log.info("MOCK EMAIL - Password Reset for {}", toEmail);
            log.info("Reset Link: {}", resetLink);
            log.info("===========================================");
            return;
        }

        try {
            SesClient sesClient = SesClient.builder()
                    .region(Region.of(awsRegion))
                    .credentialsProvider(DefaultCredentialsProvider.create())
                    .build();

            String subject = "AI Enterprise Platform - Reset Your Password";
            String htmlBody = buildPasswordResetEmailHtml(resetLink);
            String textBody = "Click this link to reset your password: " + resetLink
                    + ". This link will expire in 1 hour.";

            SendEmailRequest request = SendEmailRequest.builder()
                    .destination(Destination.builder()
                            .toAddresses(toEmail)
                            .build())
                    .message(Message.builder()
                            .subject(Content.builder()
                                    .charset("UTF-8")
                                    .data(subject)
                                    .build())
                            .body(Body.builder()
                                    .html(Content.builder()
                                            .charset("UTF-8")
                                            .data(htmlBody)
                                            .build())
                                    .text(Content.builder()
                                            .charset("UTF-8")
                                            .data(textBody)
                                            .build())
                                    .build())
                            .build())
                    .source(fromEmail)
                    .build();

            SendEmailResponse response = sesClient.sendEmail(request);
            log.info("Password reset email sent to {}. MessageId: {}", toEmail, response.messageId());

        } catch (SesException e) {
            log.error("Failed to send password reset email to {}: {}", toEmail, e.awsErrorDetails().errorMessage());
            throw new RuntimeException("Failed to send password reset email", e);
        }
    }

    private String buildPasswordResetEmailHtml(String resetLink) {
        return """
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
                        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; }
                        .header { text-align: center; color: #3b82f6; }
                        .btn { display: inline-block; background: #3b82f6; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; }
                        .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1 class="header">AI Enterprise Platform</h1>
                        <p>Hello,</p>
                        <p>We received a request to reset your password. Click the button below:</p>
                        <p style="text-align: center; margin: 30px 0;">
                            <a href="%s" class="btn">Reset Password</a>
                        </p>
                        <p>This link will expire in <strong>1 hour</strong>.</p>
                        <p>If you didn't request this, please ignore this email.</p>
                        <div class="footer">
                            <p>&copy; 2024 AI Enterprise Platform. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
                """
                .formatted(resetLink);
    }

    private String buildOtpEmailHtml(String otp) {
        return """
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; }
                        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; }
                        .header { text-align: center; color: #3b82f6; }
                        .otp-box { background: #f0f7ff; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0; }
                        .otp-code { font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #1e40af; }
                        .footer { text-align: center; color: #666; font-size: 12px; margin-top: 20px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1 class="header">AI Enterprise Platform</h1>
                        <p>Hello,</p>
                        <p>Your verification code is:</p>
                        <div class="otp-box">
                            <span class="otp-code">%s</span>
                        </div>
                        <p>This code will expire in <strong>5 minutes</strong>.</p>
                        <p>If you didn't request this code, please ignore this email.</p>
                        <div class="footer">
                            <p>&copy; 2024 AI Enterprise Platform. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
                """
                .formatted(otp);
    }
}
