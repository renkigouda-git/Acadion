package com.acadion.backend.service;

import com.acadion.backend.entity.Role;
import com.acadion.backend.entity.User;
import com.acadion.backend.mail.EmailSenderService;
import com.acadion.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;

    private final EmailSenderService emailSenderService;

    // PENDING USERS
    public List<User> getPendingUsers() {

        return userRepository
                .findByVerifiedTrueAndApprovedFalse();
    }

    // APPROVE USER
    public String approveUser(String email) {

    User user = userRepository
            .findByEmail(email)
            .orElse(null);

    if (user == null) {

        return "User not found";
    }

    // APPROVE USER
    user.setApproved(true);

    // REMOVE REJECT STATUS
    user.setRejected(false);

    // SAVE APPROVED TIME
    user.setApprovedAt(
            LocalDateTime.now()
    );

    userRepository.save(user);

    // SEND EMAIL
    emailSenderService.sendApprovalEmail(
            user.getEmail()
    );

    return "User approved successfully";
}

    public String rejectUser(
        String email
) {

    User user = userRepository
            .findByEmail(email)
            .orElse(null);

    if (user == null) {

        return "User not found";
    }

    // SET REJECT STATUS
    user.setRejected(true);

    // SAVE REJECT TIME
    user.setRejectedAt(
            LocalDateTime.now()
    );

    // SAVE REASON
    user.setRejectionReason(
            "Invalid or incomplete details"
    );

    // SEND REJECTION EMAIL
    emailSenderService.sendRejectEmail(
            user.getEmail()
    );

    // DELETE USER
    userRepository.delete(user);

    return "User rejected successfully";
}

    // GET STUDENTS
    public List<User> getStudents() {

        return userRepository
                .findByApprovedTrueAndRole(
                        Role.STUDENT
                );
    }

    // GET TEACHERS
    public List<User> getTeachers() {

        return userRepository
                .findByApprovedTrueAndRole(
                        Role.TEACHER
                );
    }
}