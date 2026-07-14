package com.acadion.backend.dto;

import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
public class CreateQuestionPaperRequest {

    private String paperId;

    private String subject;

    private Integer internalNo;

    private Double totalMarks;

    private Double rawMarks;

    private List<QuestionData> questions =
            new ArrayList<>();

    @Data
    public static class QuestionData {

        // Q1
        private String questionId;

        // Full question
        private String text;

        // MODULE 1 / PART A
        private String section;

        // GROUP-A
        private String groupName;

        // Optional question
        private Boolean optionalQuestion;

        // Parent Question
        // Q1 for Q1a
        private String parentQuestion;

        // Answer any ONE
        private Integer maxAttempt;

        // THEORY / MCQ
        private String questionType;

        // Marks
        private Double marks;

        // Topic
        private String topic;

        private List<String> options =
                new ArrayList<>();
    }
}