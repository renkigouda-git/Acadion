package com.acadion.backend.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id;

    private String name;

    private String email;

    private String password;

    private Role role;

    private boolean verified;
private boolean approved;
    private boolean banned;

    // OTP
    private String otp;

    private LocalDateTime otpExpiry;

    // Student Details
    private String usn;

    private Integer semester;

    private String studentDepartment;

    // Teacher Details
    private String employeeId;

    private String designation;

    private String teacherDepartment;

    private LocalDateTime createdAt;
    private LocalDateTime approvedAt;

private LocalDateTime rejectedAt;

private String rejectionReason;

private boolean rejected;

}