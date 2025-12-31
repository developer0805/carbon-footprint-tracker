package com.carbon.tracker.service;

import com.carbon.tracker.dto.RewardsResponse;
import com.carbon.tracker.models.ActivityHistory;
import com.carbon.tracker.models.User;
import com.carbon.tracker.models.UserRewards;
import com.carbon.tracker.repository.ActivityHistoryRepository;
import com.carbon.tracker.repository.UserRepository;
import com.carbon.tracker.repository.UserRewardsRepository;
import com.carbon.tracker.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class RewardsService {

    private final UserRewardsRepository userRewardsRepository;
    private final UserRepository userRepository;
    private final ActivityHistoryRepository activityHistoryRepository;

    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    public void handleActivitySaved(ActivitySavedEvent event) {
        try {
            awardPoints(event.getUserId(), 10, "Logged daily activity");
        } catch (Exception e) {
            System.err.println("Failed to award points after activity save: " + e.getMessage());
        }
    }

    @Transactional
    public void awardPoints(Long userId, Integer points, String action) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserRewards rewards = userRewardsRepository.findByUserId(userId)
                .orElseGet(() -> {
                    UserRewards newRewards = new UserRewards();
                    newRewards.setUser(user);
                    newRewards.setTotalPoints(0);
                    newRewards.setLevel(1);
                    newRewards.setStreak(0);
                    newRewards.setBadges("Beginner");
                    return newRewards;
                });

        rewards.setTotalPoints(rewards.getTotalPoints() + points);

        int newLevel = (rewards.getTotalPoints() / 100) + 1;
        rewards.setLevel(newLevel);

        if (newLevel >= 10) {
            rewards.setBadges("Gold");
        } else if (newLevel >= 5) {
            rewards.setBadges("Silver");
        } else if (newLevel >= 2) {
            rewards.setBadges("Bronze");
        }

        userRewardsRepository.save(rewards);

        ActivityHistory history = new ActivityHistory();
        history.setUser(user);
        history.setActivity(action);
        history.setPointsEarned(points);
        history.setDate(LocalDateTime.now());
        history.setDescription(points + " points earned for " + action);
        activityHistoryRepository.save(history);
    }

    public RewardsResponse getRewards(Long userId) {
        UserRewards rewards = userRewardsRepository.findByUserId(userId)
                .orElseGet(() -> {
                    UserRewards newRewards = new UserRewards();
                    newRewards.setTotalPoints(0);
                    newRewards.setLevel(1);
                    newRewards.setStreak(0);
                    newRewards.setBadges("Beginner");
                    return newRewards;
                });

        return new RewardsResponse(
                rewards.getTotalPoints(),
                rewards.getLevel(),
                rewards.getStreak(),
                rewards.getBadges() != null ? rewards.getBadges() : "Beginner"
        );
    }
}