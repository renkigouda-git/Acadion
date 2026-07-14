package com.acadion.backend.service.parser;

import lombok.RequiredArgsConstructor;

import net.sourceforge.tess4j.Tesseract;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;

import java.awt.image.BufferedImage;

import java.io.File;
import java.io.IOException;

@Service
@RequiredArgsConstructor
public class OcrService {

    private final Tesseract tesseract =
            new Tesseract();

    // =========================================
    // OCR FOR IMAGE FILE
    // =========================================

    public String extractTextFromImage(
            MultipartFile file
    ) {

        try {

            File tempFile =
                    File.createTempFile(
                            "ocr-image",
                            ".png"
                    );

            file.transferTo(tempFile);

            String text =
                    tesseract.doOCR(
                            tempFile
                    );

            tempFile.delete();

            return text;

        } catch (Exception e) {

            e.printStackTrace();

            return "";
        }
    }

    // =========================================
    // OCR FOR SCANNED PDF
    // =========================================

    public String extractTextFromPdf(
            MultipartFile file
    ) {

        StringBuilder extractedText =
                new StringBuilder();

        try {

            PDDocument document =
                    PDDocument.load(
                            file.getInputStream()
                    );

            PDFRenderer renderer =
                    new PDFRenderer(
                            document
                    );

            for (
                    int page = 0;
                    page < document.getNumberOfPages();
                    page++
            ) {

                BufferedImage image =
                        renderer.renderImageWithDPI(
                                page,
                                300
                        );

                File tempImage =
                        File.createTempFile(
                                "pdf-page",
                                ".png"
                        );

                ImageIO.write(
                        image,
                        "png",
                        tempImage
                );

                String pageText =
                        tesseract.doOCR(
                                tempImage
                        );

                extractedText
                        .append(pageText)
                        .append("\n");

                tempImage.delete();
            }

            document.close();

        } catch (Exception e) {

            e.printStackTrace();
        }

        return extractedText.toString();
    }
}