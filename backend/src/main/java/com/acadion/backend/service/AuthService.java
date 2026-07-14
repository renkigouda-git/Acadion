package com.acadion.backend.service;

import com.acadion.backend.dto.LoginRequest;
import com.acadion.backend.dto.RegisterRequest;
import com.acadion.backend.entity.User;
import com.acadion.backend.mail.EmailSenderService;
import com.acadion.backend.repository.UserRepository;
import com.acadion.backend.security.JwtUtil;
import com.acadion.backend.util.OtpUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    private final EmailSenderService emailSenderService;

    private final JwtUtil jwtUtil;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    // REGISTER
    public String register(RegisterRequest request) {

        // Check existing email
        if (userRepository.existsByEmail(request.getEmail())) {

            return "Email already registered";
        }

        // Generate OTP
        String otp = OtpUtil.generateOtp();

        // Create User
        User user = User.builder()

                .name(request.getName())
                .email(request.getEmail())

                .password(
                        passwordEncoder.encode(
                                request.getPassword()
                        )
                )

                // Role selected during registration
                .role(request.getRole())

                // Verification & approval
                .verified(false)
                .approved(false)
                .banned(false)

                // OTP
                .otp(otp)
                .otpExpiry(
                        LocalDateTime.now().plusMinutes(10)
                )

                // Student fields
                .usn(request.getUsn())
                .semester(request.getSemester())
                .studentDepartment(
                        request.getStudentDepartment()
                )

                // Teacher fields
                .employeeId(request.getEmployeeId())
                .designation(request.getDesignation())
                .teacherDepartment(
                        request.getTeacherDepartment()
                )

                .createdAt(LocalDateTime.now())

                .build();

        // Save user
        userRepository.save(user);

        // Send OTP Email
        emailSenderService.sendOtpEmail(
                request.getEmail(),
                otp
        );

        return "Registration successful. OTP sent to email.";
    }

    // VERIFY OTP
    public String verifyOtp(String email, String otp) {

        User user = userRepository.findByEmail(email)
                .orElse(null);

        // User not found
        if (user == null) {

            return "User not found";
        }

        // Invalid OTP
        if (!user.getOtp().equals(otp)) {

            return "Invalid OTP";
        }

        // OTP Expired
        if (user.getOtpExpiry()
                .isBefore(LocalDateTime.now())) {

            return "OTP expired";
        }

        // Verify account
        user.setVerified(true);

        // Clear OTP
        user.setOtp(null);
        user.setOtpExpiry(null);

        // Save updated user
        userRepository.save(user);

        return "Email verified successfully. Wait for admin approval.";
    }

    // LOGIN
    public String login(LoginRequest request) {

        User user = userRepository.findByEmail(
                request.getEmail()
        ).orElse(null);

        // User not found
        if (user == null) {

            return "User not found";
        }

        // Email not verified
        if (!user.isVerified()) {

            return "Please verify your email first";
        }

        // Admin approval pending
        // USER REJECTED
if (user.isRejected()) {

    return "Your registration was rejected by admin";
}

// APPROVAL PENDING
if (!user.isApproved()) {

    return "Waiting for admin approval";
}

        // Banned account
        if (user.isBanned()) {

            return "Your account is banned";
        }

        // Password check
        boolean passwordMatch =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatch) {

            return "Invalid password";
        }

        // Generate JWT Token
        String token = jwtUtil.generateToken(

        user.getEmail(),

        user.getRole().name(),

        user.getName(),

        user.getUsn()
);
        return token;
    }
}