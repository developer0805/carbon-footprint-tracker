package com.carbon.tracker.service;

import com.carbon.tracker.dto.DashboardResponse;
import com.carbon.tracker.models.DailyActivity;
import com.carbon.tracker.repository.DailyActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final DailyActivityRepository activityRepository;

    public DashboardResponse getDashboardData(Long userId) {
        List<Map<String, Object>> weeklyData = new ArrayList<>();

        // Get data for the last 7 days
        for (int i = 6; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);

            Double carbon = activityRepository.findByUserIdAndActivityDate(userId, date)
                    .map(DailyActivity::getTotalCarbon)
                    .orElse(0.0);

            // Get day of week (1=Monday, 7=Sunday)
            int dayOfWeek = date.getDayOfWeek().getValue();

            Map<String, Object> dayData = new HashMap<>();
            dayData.put("day", dayOfWeek); // Send actual day of week
            dayData.put("carbon", Math.round(carbon * 10.0) / 10.0);
            dayData.put("date", date.toString()); // Optional: for debugging
            weeklyData.add(dayData);
        }

        double weeklyCarbon = weeklyData.stream()
                .mapToDouble(day -> (Double) day.get("carbon"))
                .sum(); // Changed from average to sum for total weekly

        double todayCarbon = activityRepository.findByUserIdAndActivityDate(userId, LocalDate.now())
                .map(DailyActivity::getTotalCarbon)
                .orElse(0.0);

        List<String> GREEN_TIPS = Arrays.asList(
                "Use public transport to reduce your carbon footprint",
                "Switch to renewable energy sources",
                "Reduce meat consumption for a greener planet",
                "Use reusable bags and containers",
                "Plant trees to offset your carbon emissions"
        );
        String greenTip = GREEN_TIPS.get(new Random().nextInt(GREEN_TIPS.size()));

        return new DashboardResponse(
                Math.round(todayCarbon * 10.0) / 10.0,
                Math.round(weeklyCarbon * 10.0) / 10.0,
                weeklyData,
                greenTip
        );
    }
}