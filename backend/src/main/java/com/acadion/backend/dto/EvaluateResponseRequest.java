package com.acadion.backend.dto;

import lombok.Data;

@Data
public class EvaluateResponseRequest {

    private String responseId;

    private String questionId;

    private Double marksObtained;

    private String feedback;

    private String evaluatedBy;
}