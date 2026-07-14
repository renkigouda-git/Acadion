package com.acadion.backend.service;

import com.acadion.backend.dto.CreateQuestionPaperRequest;
import com.acadion.backend.entity.QuestionPaper;
import com.acadion.backend.repository.QuestionPaperRepository;

import com.acadion.backend.service.parser.AiQuestionParserService;
import com.acadion.backend.service.parser.TextExtractionService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

import java.time.LocalDateTime;
import java.time.Year;

import java.util.*;

@Service
@RequiredArgsConstructor
public class QuestionPaperService {

    private final QuestionPaperRepository
            questionPaperRepository;

    private final TextExtractionService
            textExtractionService;

    private final AiQuestionParserService
            aiQuestionParserService;

    // =====================================
    // UPLOAD PAPER
    // =====================================

    public QuestionPaper uploadPaper(
            MultipartFile file,
            String paperId,
            String subject,
            Integer internalNo
    ) throws IOException {

        // =================================
        // EXTRACT TEXT
        // =================================

        String extractedText =
                textExtractionService
                        .extractText(file);

        // =================================
        // PARSE QUESTIONS
        // =================================

        List<QuestionPaper.Question>
                questions =

                aiQuestionParserService
                        .parseQuestions(
                                extractedText
                        );

        // =================================
        // SAFE PAPER ID
        // =================================

        String safePaperId =
                hasText(paperId)

                        ? paperId.trim()

                        : generatePaperId(
                                subject,
                                internalNo
                        );

        if (
                questionPaperRepository
                        .existsByPaperId(
                                safePaperId
                        )
        ) {

            safePaperId =
                    safePaperId
                            + "-"
                            + UUID.randomUUID()
                            .toString()
                            .substring(0, 6);
        }

        // =================================
        // CALCULATE MARKS
        // =================================

        double rawMarks =

                questions.stream()

                        .mapToDouble(question ->

                                question.getMarks() == null

                                        ? 0

                                        : question.getMarks()
                        )

                        .sum();

        double effectiveMarks =
                calculateEffectiveMarks(
                        questions
                );

        // =================================
        // CREATE PAPER
        // =================================

        QuestionPaper paper =

                QuestionPaper.builder()

                        .paperId(
                                safePaperId
                        )

                        .subject(
                                hasText(subject)

                                        ? subject.trim()

                                        : "General"
                        )

                        .internalNo(
                                internalNo
                        )

                        .originalFileName(
                                file.getOriginalFilename()
                        )

                        .contentType(
                                file.getContentType()
                        )

                        .uploadedAt(
                                LocalDateTime.now()
                        )

                        .rawMarks(
                                rawMarks
                        )

                        .totalMarks(
                                effectiveMarks
                        )

                        .questions(
                                questions
                        )

                        .build();

        return questionPaperRepository
                .save(paper);
    }

    // =====================================
    // GET ALL PAPERS
    // =====================================

    public List<QuestionPaper> getAllPapers() {

        return questionPaperRepository
                .findAll();
    }

    // =====================================
    // GET SINGLE PAPER
    // =====================================

    public QuestionPaper getPaper(
            String paperId
    ) {

        return questionPaperRepository

                .findByPaperId(
                        paperId
                )

                .orElseThrow(() ->

                        new IllegalArgumentException(
                                "Question paper not found"
                        )
                );
    }

    // =====================================
    // CREATE MANUAL PAPER
    // =====================================

    public QuestionPaper createPaper(
            CreateQuestionPaperRequest request
    ) {

        List<QuestionPaper.Question> questions =

                request.getQuestions()

                        .stream()

                        .map(question ->

                                QuestionPaper.Question
                                        .builder()

                                        .questionId(
                                                question.getQuestionId()
                                        )

                                        .text(
                                                question.getText()
                                        )

                                        .section(
                                                question.getSection()
                                        )

                                        .groupName(
                                                question.getGroupName()
                                        )

                                        .optionalQuestion(
                                                question.getOptionalQuestion()
                                        )

                                        .parentQuestion(
                                                question.getParentQuestion()
                                        )

                                        .maxAttempt(
                                                question.getMaxAttempt()
                                        )

                                        .questionType(
                                                question.getQuestionType()
                                        )

                                        .marks(
                                                question.getMarks()
                                        )

                                        .topic(
                                                question.getTopic()
                                        )

                                        .options(
                                                question.getOptions()
                                        )

                                        .build()

                        )

                        .toList();

        double rawMarks =

                questions.stream()

                        .mapToDouble(question ->

                                question.getMarks() == null

                                        ? 0

                                        : question.getMarks()
                        )

                        .sum();

        double effectiveMarks =
                calculateEffectiveMarks(
                        questions
                );

        QuestionPaper paper =

                QuestionPaper.builder()

                        .paperId(
                                request.getPaperId()
                        )

                        .subject(
                                request.getSubject()
                        )

                        .internalNo(
                                request.getInternalNo()
                        )

                        .uploadedAt(
                                LocalDateTime.now()
                        )

                        .rawMarks(
                                rawMarks
                        )

                        .totalMarks(
                                effectiveMarks
                        )

                        .questions(
                                questions
                        )

                        .build();

        return questionPaperRepository
                .save(paper);
    }

    // =====================================
    // UPDATE PAPER
    // =====================================

    public QuestionPaper updatePaper(
            String paperId,
            CreateQuestionPaperRequest request
    ) {

        QuestionPaper paper =
                getPaper(paperId);

        List<QuestionPaper.Question> updatedQuestions =

                request.getQuestions()

                        .stream()

                        .map(question ->

                                QuestionPaper.Question
                                        .builder()

                                        .questionId(
                                                question.getQuestionId()
                                        )

                                        .text(
                                                question.getText()
                                        )

                                        .section(
                                                question.getSection()
                                        )

                                        .groupName(
                                                question.getGroupName()
                                        )

                                        .optionalQuestion(
                                                question.getOptionalQuestion()
                                        )

                                        .parentQuestion(
                                                question.getParentQuestion()
                                        )

                                        .maxAttempt(
                                                question.getMaxAttempt()
                                        )

                                        .questionType(
                                                question.getQuestionType()
                                        )

                                        .marks(
                                                question.getMarks()
                                        )

                                        .topic(
                                                question.getTopic()
                                        )

                                        .options(
                                                question.getOptions()
                                        )

                                        .build()

                        )

                        .toList();

        double rawMarks =

                updatedQuestions.stream()

                        .mapToDouble(question ->

                                question.getMarks() == null

                                        ? 0

                                        : question.getMarks()
                        )

                        .sum();

        double effectiveMarks =
                calculateEffectiveMarks(
                        updatedQuestions
                );

        paper.setSubject(
                request.getSubject()
        );

        paper.setInternalNo(
                request.getInternalNo()
        );

        paper.setQuestions(
                updatedQuestions
        );

        paper.setRawMarks(
                rawMarks
        );

        paper.setTotalMarks(
                effectiveMarks
        );

        return questionPaperRepository
                .save(paper);
    }

    // =====================================
    // DELETE PAPER
    // =====================================

    public String deletePaper(
            String paperId
    ) {

        QuestionPaper paper =
                getPaper(paperId);

        questionPaperRepository
                .delete(paper);

        return "Paper deleted successfully";
    }

    // =====================================
    // EFFECTIVE MARKS CALCULATION
    // =====================================

    private double calculateEffectiveMarks(
            List<QuestionPaper.Question> questions
    ) {

        double total = 0;

        Set<String> processedGroups =
                new HashSet<>();

        for (
                QuestionPaper.Question question
                        : questions
        ) {

            String group =
                    question.getGroupName();

            if (
                    group == null
                            || group.isEmpty()
            ) {

                total +=

                        question.getMarks() == null

                                ? 0

                                : question.getMarks();

                continue;
            }

            if (
                    processedGroups.contains(
                            group
                    )
            ) {
                continue;
            }

            processedGroups.add(
                    group
            );

            List<QuestionPaper.Question>
                    groupQuestions =

                    questions.stream()

                            .filter(item ->

                                    group.equals(
                                            item.getGroupName()
                                    )
                            )

                            .toList();

            int maxAttempt =

                    groupQuestions.get(0)
                            .getMaxAttempt() == null

                            ? 1

                            : groupQuestions.get(0)
                                    .getMaxAttempt();

            double groupTotal =

                    groupQuestions.stream()

                            .mapToDouble(item ->

                                    item.getMarks() == null

                                            ? 0

                                            : item.getMarks()
                            )

                            .boxed()
.sorted(Comparator.reverseOrder())
.mapToDouble(Double::doubleValue)
                            .limit(maxAttempt)

                            .sum();

            total += groupTotal;
        }

        return total;
    }

    // =====================================
    // GENERATE PAPER ID
    // =====================================

    private String generatePaperId(
            String subject,
            Integer internalNo
    ) {

        String subjectPart =

                hasText(subject)

                        ? subject.trim()

                        .toUpperCase()

                        .replaceAll(
                                "[^A-Z0-9]+",
                                "-"
                        )

                        : "GENERAL";

        int internalPart =

                internalNo == null

                        ? 1

                        : internalNo;

        return Year.now()
                + "-INT"
                + internalPart
                + "-"
                + subjectPart;
    }

    // =====================================
    // TEXT CHECK
    // =====================================

    private boolean hasText(
            String value
    ) {

        return value != null
                &&
                !value.trim().isEmpty();
    }
}