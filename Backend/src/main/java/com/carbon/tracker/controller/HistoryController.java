package com.carbon.tracker.controller;

import com.carbon.tracker.dto.ApiResponse;
import com.carbon.tracker.dto.HistoryResponse;
import com.carbon.tracker.models.DailyActivity;
import com.carbon.tracker.repository.DailyActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class HistoryController {

    private final DailyActivityRepository activityRepository;

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<List<HistoryResponse>>> getHistory(@PathVariable Long userId) {
        List<DailyActivity> activities = activityRepository
                .findByUserIdOrderByActivityDateDesc(userId);

        List<HistoryResponse> history = activities.stream()
                .map(this::convertToHistoryResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "History retrieved successfully", history)
        );
    }

    private HistoryResponse convertToHistoryResponse(DailyActivity activity) {
        return new HistoryResponse(
                activity.getId(),
                activity.getActivityDate(),
                activity.getTransport(),
                activity.getElectricity(),
                activity.getFoodType(),
                activity.getWater(),
                activity.getScreenTime(),
                activity.getWaste(),
                activity.getTotalCarbon()
        );
    }
}