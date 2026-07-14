package com.acadion.backend.service.parser;

import com.acadion.backend.entity.QuestionPaper;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AiQuestionParserService {

    public List<QuestionPaper.Question> parseQuestions(
            String text
    ) {

        List<QuestionPaper.Question> questions =
                new ArrayList<>();

        if (
                text == null
                        || text.isBlank()
        ) {

            return questions;
        }

        String[] lines =
                text.split("\\r?\\n");

        Pattern questionPattern =
                Pattern.compile(
                        "^(Q\\d+[a-zA-Z]?)\\s*[\\.|\\)|:]?\\s*(.*)",
                        Pattern.CASE_INSENSITIVE
                );

        QuestionPaper.Question currentQuestion =
                null;

        StringBuilder builder =
                new StringBuilder();

        for (String line : lines) {

            line = line.trim();

            if (line.isEmpty()) {
                continue;
            }

            Matcher matcher =
                    questionPattern.matcher(line);

            // ===========================
            // NEW QUESTION
            // ===========================

            if (matcher.find()) {

                // SAVE PREVIOUS QUESTION

                if (
                        currentQuestion != null
                ) {

                    currentQuestion.setText(
                            builder.toString().trim()
                    );

                    questions.add(
                            currentQuestion
                    );
                }

                String questionId =
                        matcher.group(1);

                String questionText =
                        matcher.group(2);

                Double marks =
                        extractMarks(
                                questionText
                        );

                currentQuestion =

                        QuestionPaper.Question
                                .builder()

                                .questionId(
                                        questionId
                                )

                                .text("")

                                .section(
                                        "GENERAL"
                                )

                                .groupName(
                                        null
                                )

                                .optionalQuestion(
                                        false
                                )

                                .parentQuestion(
                                        null
                                )

                                .maxAttempt(
                                        1
                                )

                                .questionType(
                                        "THEORY"
                                )

                                .marks(
                                        marks
                                )

                                .topic(
                                        "General"
                                )

                                .options(
                                        new ArrayList<>()
                                )

                                .build();

                builder =
                        new StringBuilder();

                builder.append(
                        questionText
                );

                builder.append(" ");
            }

            // ===========================
            // CONTINUATION
            // ===========================

            else {

                builder.append(line);

                builder.append(" ");
            }
        }

        // ===========================
        // SAVE LAST QUESTION
        // ===========================

        if (
                currentQuestion != null
        ) {

            currentQuestion.setText(
                    builder.toString().trim()
            );

            questions.add(
                    currentQuestion
            );
        }

        return questions;
    }

    // ====================================
    // EXTRACT MARKS
    // ====================================

    private Double extractMarks(
            String text
    ) {

        Pattern pattern =
                Pattern.compile(
                        "(\\d+)\\s*marks?",
                        Pattern.CASE_INSENSITIVE
                );

        Matcher matcher =
                pattern.matcher(text);

        if (
                matcher.find()
        ) {

            return Double.parseDouble(
                    matcher.group(1)
            );
        }

        return 0.0;
    }
}