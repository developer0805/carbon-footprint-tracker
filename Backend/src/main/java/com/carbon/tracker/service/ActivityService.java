package com.carbon.tracker.service;

import com.carbon.tracker.dto.ActivityRequest;
import com.carbon.tracker.dto.ActivityResponse;
import com.carbon.tracker.models.DailyActivity;
import com.carbon.tracker.models.User;
import com.carbon.tracker.repository.DailyActivityRepository;
import com.carbon.tracker.repository.UserRepository;
import com.carbon.tracker.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class ActivityService {

    private final DailyActivityRepository activityRepository;
    private final UserRepository userRepository;
    private final CarbonCalculationService carbonCalculationService;
    private final ApplicationEventPublisher eventPublisher;

    @Transactional
    public ActivityResponse saveActivity(ActivityRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        LocalDate activityDate = request.getActivityDate() != null ? request.getActivityDate() : LocalDate.now();

        DailyActivity activity = activityRepository
                .findByUserIdAndActivityDate(user.getId(), activityDate)
                .orElse(new DailyActivity());

        activity.setUser(user);
        activity.setActivityDate(activityDate);
        activity.setTransport(request.getTransport());
        activity.setElectricity(request.getElectricity() != null ? request.getElectricity() : 0.0);
        activity.setFoodType(request.getFoodType());
        activity.setWater(request.getWater() != null ? request.getWater() : 0.0);
        activity.setScreenTime(request.getScreenTime() != null ? request.getScreenTime() : 0);
        activity.setWaste(request.getWaste() != null ? request.getWaste() : 0.0);

        double totalCarbon = carbonCalculationService.calculateTotalCarbon(activity);
        activity.setTotalCarbon(totalCarbon);

        DailyActivity savedActivity = activityRepository.save(activity);

        // Publish event AFTER transaction commits
        eventPublisher.publishEvent(new ActivitySavedEvent(user.getId()));

        return new ActivityResponse(
                savedActivity.getId(),
                user.getId(),
                activityDate,
                savedActivity.getTransport(),
                savedActivity.getElectricity(),
                savedActivity.getFoodType(),
                savedActivity.getWater(),
                savedActivity.getScreenTime(),
                savedActivity.getWaste(),
                savedActivity.getTotalCarbon(),
                "Activity saved successfully"
        );
    }
}