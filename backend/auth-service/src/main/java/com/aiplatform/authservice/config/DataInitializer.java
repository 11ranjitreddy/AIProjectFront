package com.aiplatform.authservice.config;

import com.aiplatform.authservice.entity.User;
import com.aiplatform.authservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Create demo users if they don't exist

        if (!userRepository.existsByEmail("student@college.edu")) {
            User student = User.builder()
                    .name("Alex Student")
                    .email("student@college.edu")
                    .password(passwordEncoder.encode("student123"))
                    .role(User.Role.STUDENT)
                    .department("Computer Science")
                    .phone("+91 98765 43210")
                    .active(true)
                    .build();
            userRepository.save(student);
            log.info("Created demo student user: student@college.edu");
        }

        if (!userRepository.existsByEmail("admin@college.edu")) {
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@college.edu")
                    .password(passwordEncoder.encode("admin123"))
                    .role(User.Role.ADMIN)
                    .department("Placement Cell")
                    .phone("+91 99999 88888")
                    .active(true)
                    .build();
            userRepository.save(admin);
            log.info("Created demo admin user: admin@college.edu");
        }

        log.info("Data initialization completed. Demo users ready.");
    }
}
