package com.acadion.backend.controller;

import com.acadion.backend.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/paper/{paperId}")
    public Map<String, Object> paperAnalytics(@PathVariable String paperId) {

        return analyticsService.paperAnalytics(paperId);
    }

    @GetMapping("/student/{studentId}")
    public Map<String, Object> studentTrend(@PathVariable String studentId) {

        return analyticsService.studentTrend(studentId);
    }
}
