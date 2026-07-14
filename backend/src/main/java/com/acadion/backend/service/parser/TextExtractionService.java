package com.acadion.backend.service.parser;

import lombok.RequiredArgsConstructor;

import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.pdfbox.pdmodel.PDDocument;

import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Service
@RequiredArgsConstructor
public class TextExtractionService {

    private final OcrService ocrService;

    public String extractText(
            MultipartFile file
    ) throws IOException {

        String fileName =
                file.getOriginalFilename();

        if (fileName == null) {

            return "";
        }

        fileName =
                fileName.toLowerCase();

        // ===================================
        // PDF FILE
        // ===================================

        if (
                fileName.endsWith(".pdf")
        ) {

            PDDocument document =
                    PDDocument.load(
                            file.getInputStream()
                    );

            PDFTextStripper stripper =
                    new PDFTextStripper();

            String text =
                    stripper.getText(
                            document
                    );

            document.close();

            // If scanned PDF → OCR fallback

            if (
                    text == null ||
                    text.isBlank()
            ) {

                return ocrService
                        .extractTextFromPdf(
                                file
                        );
            }

            return text;
        }

        // ===================================
        // DOCX FILE
        // ===================================

        if (
                fileName.endsWith(".docx")
        ) {

            XWPFDocument document =
                    new XWPFDocument(
                            file.getInputStream()
                    );

            XWPFWordExtractor extractor =
                    new XWPFWordExtractor(
                            document
                    );

            String text =
                    extractor.getText();

            extractor.close();

            document.close();

            return text;
        }

        // ===================================
        // IMAGE FILE
        // ===================================

        if (
                file.getContentType() != null
                        &&
                        file.getContentType()
                                .startsWith("image")
        ) {

            return ocrService
                    .extractTextFromImage(
                            file
                    );
        }

        return "";
    }
}