package com.acadion.backend.controller;

import com.acadion.backend.entity.User;
import com.acadion.backend.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    // PENDING USERS
    @GetMapping("/pending-users")
    public List<User> getPendingUsers() {

        return adminService.getPendingUsers();
    }

    // APPROVE USER
    @PostMapping("/approve")
    public String approveUser(
            @RequestParam String email
    ) {

        return adminService.approveUser(email);
    }

    // REJECT USER
    @DeleteMapping("/reject")
    public String rejectUser(
            @RequestParam String email
    ) {

        return adminService.rejectUser(email);
    }

    // GET STUDENTS
    @GetMapping("/students")
    public List<User> getStudents() {

        return adminService.getStudents();
    }

    // GET TEACHERS
    @GetMapping("/teachers")
    public List<User> getTeachers() {

        return adminService.getTeachers();
    }
}