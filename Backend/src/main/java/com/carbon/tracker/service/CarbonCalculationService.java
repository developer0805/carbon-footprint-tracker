package com.carbon.tracker.service;

import com.carbon.tracker.models.DailyActivity;
import org.springframework.stereotype.Service;

@Service
public class CarbonCalculationService {

    private static final double CAR_FACTOR = 0.21;
    private static final double BIKE_FACTOR = 0.0;
    private static final double PUBLIC_TRANSPORT_FACTOR = 0.089;
    private static final double WALK_FACTOR = 0.0;

    private static final double ELECTRICITY_FACTOR = 0.92;

    private static final double MEAT_FACTOR = 7.26;
    private static final double VEGETARIAN_FACTOR = 2.5;
    private static final double VEGAN_FACTOR = 1.5;

    private static final double WATER_FACTOR = 0.0003;
    private static final double SCREEN_TIME_FACTOR = 0.1;
    private static final double WASTE_FACTOR = 0.5;

    public double calculateTotalCarbon(DailyActivity activity) {
        double totalCarbon = 0.0;

        if (activity.getTransport() != null) {
            totalCarbon += calculateTransportCarbon(activity.getTransport());
        }

        if (activity.getElectricity() != null) {
            totalCarbon += activity.getElectricity() * ELECTRICITY_FACTOR;
        }

        if (activity.getFoodType() != null) {
            totalCarbon += calculateFoodCarbon(activity.getFoodType());
        }

        if (activity.getWater() != null) {
            totalCarbon += activity.getWater() * WATER_FACTOR;
        }

        if (activity.getScreenTime() != null) {
            totalCarbon += (activity.getScreenTime() / 60.0) * SCREEN_TIME_FACTOR;
        }

        if (activity.getWaste() != null) {
            totalCarbon += activity.getWaste() * WASTE_FACTOR;
        }

        return Math.round(totalCarbon * 100.0) / 100.0;
    }

    private double calculateTransportCarbon(String transport) {
        double distance = 10.0;

        return switch (transport.toLowerCase()) {
            case "car" -> distance * CAR_FACTOR;
            case "bike", "bicycle" -> BIKE_FACTOR;
            case "public", "bus", "train" -> distance * PUBLIC_TRANSPORT_FACTOR;
            case "walk", "walking" -> WALK_FACTOR;
            default -> 0.0;
        };
    }

    private double calculateFoodCarbon(String foodType) {
        return switch (foodType.toLowerCase()) {
            case "meat", "non-veg" -> MEAT_FACTOR;
            case "vegetarian", "veg" -> VEGETARIAN_FACTOR;
            case "vegan" -> VEGAN_FACTOR;
            default -> VEGETARIAN_FACTOR;
        };
    }
}