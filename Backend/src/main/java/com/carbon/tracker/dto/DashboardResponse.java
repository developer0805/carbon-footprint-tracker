package com.carbon.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse {
    private Double todayCarbon;
    private Double weeklyCarbon;
    private List<Map<String, Object>> weeklyData;
    private String greenTip;
}