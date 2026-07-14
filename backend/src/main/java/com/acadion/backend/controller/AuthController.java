package com.acadion.backend.controller;

import com.acadion.backend.dto.LoginRequest;
import com.acadion.backend.dto.RegisterRequest;
import com.acadion.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.acadion.backend.dto.VerifyOtpRequest;
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // REGISTER API
    @PostMapping("/register")
    public String register(
            @Valid @RequestBody RegisterRequest request
    ) {

        return authService.register(request);
    }

    // LOGIN API
    @PostMapping("/login")
    public String login(
            @Valid @RequestBody LoginRequest request
    ) {

        return authService.login(request);
    }
    @PostMapping("/verify-otp")
public String verifyOtp(
        @Valid @RequestBody VerifyOtpRequest request
) {

    return authService.verifyOtp(
            request.getEmail(),
            request.getOtp()
    );
}
}