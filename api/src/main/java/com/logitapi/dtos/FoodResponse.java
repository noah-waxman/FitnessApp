package com.logitapi.dtos;

import java.math.BigDecimal;
import java.time.Instant;

import com.logitapi.entities.Food;

public record FoodResponse(
        Long id,
        Long userId,
        String name,
        String brand,
        BigDecimal weight,
        BigDecimal calories,
        BigDecimal protein,
        BigDecimal carbs,
        BigDecimal fat,
        BigDecimal rawWeight,
        BigDecimal cookedWeight,
        Boolean isQuickFood,
        Instant createdAt) {

    public static FoodResponse from(Food f) {
        return new FoodResponse(
                f.getId(),
                f.getUser().getId(),
                f.getName(),
                f.getBrand(),
                f.getWeight(),
                f.getCalories(),
                f.getProtein(),
                f.getCarbs(),
                f.getFat(),
                f.getRawWeight(),
                f.getCookedWeight(),
                f.getIsQuickFood(),
                f.getCreatedAt());
    }
}