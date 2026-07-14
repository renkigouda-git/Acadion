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
@Document(collection = "student_responses")
public class StudentResponse {

    @Id
    private String id;

    private String usn;

    private String paperId;

    private LocalDateTime submittedAt;

    private Double totalMarks;

    private Double maxMarks;

    private Double predictedScore;

    private String riskLevel;
    private boolean evaluationCompleted;

private String evaluatedBy;

private LocalDateTime evaluatedAt;
    @Builder.Default
    private List<ResponseAnswer> responses = new ArrayList<>();

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ResponseAnswer {

        private String questionId;

        private String answer;

        private Double marksObtained;

        private Double maxMarks;

        private String topic;
        private String feedback;

private boolean evaluated;
    }
}
