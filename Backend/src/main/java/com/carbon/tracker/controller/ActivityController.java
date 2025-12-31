package com.carbon.tracker.controller;

import com.carbon.tracker.dto.ActivityRequest;
import com.carbon.tracker.dto.ActivityResponse;
import com.carbon.tracker.service.ActivityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activity")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ActivityController {

    private final ActivityService activityService;

    @PostMapping("/save")
    public ResponseEntity<ActivityResponse> saveActivity(@RequestBody ActivityRequest request) {
        try {
            ActivityResponse response = activityService.saveActivity(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            // Return a friendly error message instead of 500
            return ResponseEntity
                    .badRequest()
                    .body(new ActivityResponse(null, request.getUserId(), request.getActivityDate(),
                            request.getTransport(), request.getElectricity(),
                            request.getFoodType(), request.getWater(), request.getScreenTime(),
                            request.getWaste(), 0.0, "Failed to save activity: " + e.getMessage()));
        }
    }
}
