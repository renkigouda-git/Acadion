package com.acadion.backend.controller;

import com.acadion.backend.entity.QuestionPaper;
import com.acadion.backend.service.QuestionPaperService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.acadion.backend.dto.CreateQuestionPaperRequest;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/papers")
@RequiredArgsConstructor
public class QuestionPaperController {

    private final QuestionPaperService questionPaperService;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public QuestionPaper uploadPaper(
            @RequestParam("file") MultipartFile file,
            @RequestParam(required = false) String paperId,
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) Integer internalNo
    ) throws IOException {

        return questionPaperService.uploadPaper(file, paperId, subject, internalNo);
    }

    @GetMapping
    public List<QuestionPaper> getPapers() {

        return questionPaperService.getAllPapers();
    }

    @GetMapping("/{paperId}")
    public QuestionPaper getPaper(@PathVariable String paperId) {

        return questionPaperService.getPaper(paperId);
    }
    @PutMapping("/{paperId}")
public QuestionPaper updatePaper(

        @PathVariable String paperId,

        @RequestBody
        CreateQuestionPaperRequest request
) {

    return questionPaperService
            .updatePaper(
                    paperId,
                    request
            );
}
@DeleteMapping("/{paperId}")
public String deletePaper(
        @PathVariable String paperId
) {

    return questionPaperService
            .deletePaper(paperId);
}
    @PostMapping("/create")
public QuestionPaper createPaper(
        @RequestBody
        CreateQuestionPaperRequest request
) {

    return questionPaperService
            .createPaper(request);
}
}
