package com.carbon.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class HistoryResponse {
    private Long id;
    private LocalDate activityDate;
    private String transport;
    private Double electricity;
    private String foodType;
    private Double water;
    private Integer screenTime;
    private Double waste;
    private Double totalCarbon;
}