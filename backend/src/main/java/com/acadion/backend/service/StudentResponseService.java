package com.acadion.backend.service;

import com.acadion.backend.dto.EvaluateResponseRequest;
import com.acadion.backend.dto.PredictionResult;
import com.acadion.backend.dto.ResponseSubmissionRequest;
import com.acadion.backend.entity.QuestionPaper;
import com.acadion.backend.entity.StudentResponse;
import com.acadion.backend.repository.StudentResponseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentResponseService {

    private final QuestionPaperService questionPaperService;

    private final StudentResponseRepository studentResponseRepository;

    private final PredictionService predictionService;

    public StudentResponse submit(
        ResponseSubmissionRequest request
) {

    QuestionPaper paper =
            questionPaperService
                    .getPaper(
                            request.getPaperId()
                    );

    boolean alreadySubmitted =

            studentResponseRepository
                    .existsByUsnAndPaperId(                            request.getUsn(),
                            request.getPaperId()
                    );

    if (alreadySubmitted) {

        throw new RuntimeException(
                "Exam already submitted"
        );
    }

    List<StudentResponse.ResponseAnswer>
            answers =
            new ArrayList<>();

    double totalMarks = 0.0;

    double maxMarks = 0.0;

    for (
            ResponseSubmissionRequest.AnswerRequest
                    answerRequest
                    : request.getResponses()
    ) {

        QuestionPaper.Question question =

                paper.getQuestions()

                        .stream()

                        .filter(item ->

                                item.getQuestionId()
                                        .equalsIgnoreCase(
                                                answerRequest.getQuestionId()
                                        )
                        )

                        .findFirst()

                        .orElse(null);

        double questionMax =

                question == null
                        || question.getMarks() == null

                        ? 5.0

                        : question.getMarks();

        double marksObtained =

                answerRequest
                        .getMarksObtained() == null

                        ? autoScore(
                                answerRequest.getAnswer(),
                                questionMax
                        )

                        : Math.max(
                                0.0,
                                Math.min(
                                        questionMax,
                                        answerRequest.getMarksObtained()
                                )
                        );

        totalMarks += marksObtained;

        maxMarks += questionMax;

        answers.add(

                StudentResponse.ResponseAnswer
                        .builder()

                        .questionId(
                                answerRequest.getQuestionId()
                        )

                        .answer(
                                answerRequest.getAnswer()
                        )

                        .marksObtained(
                                round(marksObtained)
                        )

                        .maxMarks(
                                questionMax
                        )

                        .topic(
                                question == null
                                        ? paper.getSubject()
                                        : question.getTopic()
                        )

                        .build()
        );
    }

    StudentResponse response =

            StudentResponse.builder()

                    .usn(
    request.getUsn()
)

                    .paperId(
                            request.getPaperId()
                    )

                    .responses(
                            answers
                    )

                    .submittedAt(
                            LocalDateTime.now()
                    )

                    .totalMarks(
                            round(totalMarks)
                    )

                    .maxMarks(
                            round(maxMarks)
                    )

                    .build();

    PredictionResult prediction =

            predictionService
                    .predictFromResponses(
                            response
                    );

    response.setPredictedScore(
            prediction.getPredictedScore()
    );

    response.setRiskLevel(
            prediction.getRiskLevel()
    );

    return studentResponseRepository
            .save(response);
}

    public List<StudentResponse> getByPaper(String paperId) {

        return studentResponseRepository.findByPaperId(paperId);
    }

    public List<StudentResponse> getByStudent(String usn) {

    return studentResponseRepository
            .findByUsnOrderBySubmittedAtAsc(usn);
}

    private double autoScore(String answer, double maxMarks) {

        if (answer == null || answer.trim().isEmpty()) {
            return 0.0;
        }

        String[] words = answer.trim().split("\\s+");
        double completionRatio = Math.min(1.0, words.length / 45.0);

        return maxMarks * completionRatio;
    }

    private double round(double value) {

        return Math.round(value * 100.0) / 100.0;
    }
    public StudentResponse evaluateResponse(
        EvaluateResponseRequest request
) {

    StudentResponse response =
            studentResponseRepository
                    .findById(request.getResponseId())
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Response not found"
                            )
                    );

    for (StudentResponse.ResponseAnswer answer
            : response.getResponses()) {

        if (answer.getQuestionId()
                .equals(request.getQuestionId())) {

            answer.setMarksObtained(
                    request.getMarksObtained()
            );

            answer.setFeedback(
                    request.getFeedback()
            );

            answer.setEvaluated(true);
        }
    }

    double totalMarks = response.getResponses()
            .stream()
            .mapToDouble(item ->
                    item.getMarksObtained() == null
                            ? 0
                            : item.getMarksObtained()
            )
            .sum();

    response.setTotalMarks(totalMarks);

    response.setEvaluationCompleted(true);

    response.setEvaluatedBy(
            request.getEvaluatedBy()
    );

    response.setEvaluatedAt(
            LocalDateTime.now()
    );

    PredictionResult prediction =
            predictionService
                    .predictFromResponses(response);

    response.setPredictedScore(
            prediction.getPredictedScore()
    );

    response.setRiskLevel(
            prediction.getRiskLevel()
    );

    return studentResponseRepository
            .save(response);
}
public List<StudentResponse> getAllResponses() {

    return studentResponseRepository.findAll();
}
}
