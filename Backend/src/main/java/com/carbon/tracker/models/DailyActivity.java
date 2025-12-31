package com.carbon.tracker.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "daily_activities",
        uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "activity_date"}))
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DailyActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "activity_date", nullable = false)
    private LocalDate activityDate;

    @Column
    private String transport;

    @Column
    private Double electricity;

    @Column(name = "food_type")
    private String foodType;

    @Column
    private Double water;

    @Column(name = "screen_time")
    private Integer screenTime;

    @Column
    private Double waste;

    @Column(name = "total_carbon", nullable = false)
    private Double totalCarbon = 0.0;
}