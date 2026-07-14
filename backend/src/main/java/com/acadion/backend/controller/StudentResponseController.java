package com.acadion.backend.controller;

import com.acadion.backend.dto.ResponseSubmissionRequest;
import com.acadion.backend.entity.StudentResponse;
import com.acadion.backend.service.StudentResponseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.acadion.backend.dto.EvaluateResponseRequest;
import java.util.List;

@RestController
@RequestMapping("/api/responses")
@RequiredArgsConstructor
public class StudentResponseController {

    private final StudentResponseService studentResponseService;

    @PostMapping
    public StudentResponse submitResponse(
            @Valid @RequestBody ResponseSubmissionRequest request
    ) {

        return studentResponseService.submit(request);
    }

    @GetMapping("/paper/{paperId}")
    public List<StudentResponse> getByPaper(@PathVariable String paperId) {

        return studentResponseService.getByPaper(paperId);
    }
    @GetMapping
public List<StudentResponse> getAllResponses() {

    return studentResponseService
            .getAllResponses();
}

    @GetMapping("/student/{studentId}")
    public List<StudentResponse> getByStudent(@PathVariable String studentId) {

        return studentResponseService.getByStudent(studentId);
    }
    @PutMapping("/evaluate")
public StudentResponse evaluateResponse(
        @RequestBody EvaluateResponseRequest request
) {

    return studentResponseService
            .evaluateResponse(request);
}
}
