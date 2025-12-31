package com.carbon.tracker.controller;

import com.carbon.tracker.dto.RewardsResponse;
import com.carbon.tracker.service.RewardsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rewards")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class RewardsController {

    private final RewardsService rewardsService;

    @GetMapping("/{userId}")
    public ResponseEntity<RewardsResponse> getRewards(@PathVariable Long userId) {
        return ResponseEntity.ok(rewardsService.getRewards(userId));
    }
}