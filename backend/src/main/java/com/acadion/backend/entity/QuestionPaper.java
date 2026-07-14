package com.acadion.backend.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import org.springframework.data.annotation.Id;

import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

import java.util.ArrayList;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "question_papers")
public class QuestionPaper {

    @Id
    private String id;

    private String paperId;

    private String subject;

    private Integer internalNo;

    private String originalFileName;

    private String contentType;

    private LocalDateTime uploadedAt;

    // TOTAL EFFECTIVE MARKS
    private Double totalMarks;

    // TOTAL RAW MARKS
    private Double rawMarks;

    @Builder.Default
    private List<Question> questions =
            new ArrayList<>();

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Question {

        // Q1
        private String questionId;

        // Full Question
        private String text;

        // Module / Section
        // Example:
        // MODULE 1
        // PART A
        private String section;

        // Group Name
        // Example:
        // GROUP-A
        // OR-SET-1
        private String groupName;

        // true if optional
        private Boolean optionalQuestion;

        // Q1 parent
        // for Q1a, Q1b
        private String parentQuestion;

        // Attempt limit inside group
        // Example:
        // Answer any ONE
        private Integer maxAttempt;

        // THEORY / MCQ / SHORT
        private String questionType;

        // 10 marks
        private Double marks;

        // DBMS / SQL
        private String topic;

        @Builder.Default
        private List<String> options =
                new ArrayList<>();
    }
}