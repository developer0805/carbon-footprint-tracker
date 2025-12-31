package com.carbon.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RewardsResponse {
    private Integer totalPoints;
    private Integer level;
    private Integer streak;
    private String badges;
}