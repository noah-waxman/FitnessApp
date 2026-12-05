package com.logitapi.dtos;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

import com.logitapi.entities.Food;
import com.logitapi.entities.FoodLogEntry;
import com.logitapi.entities.MealType;

public record FoodLogEntryResponse(
        Long id,
        Long userId,
        String name,
        String brand,
        BigDecimal amount,
        BigDecimal calories,
        BigDecimal protein,
        BigDecimal carbs,
        BigDecimal fat,
        LocalDate logDate,
        MealType mealType,
        Instant createdAt) {

    public static FoodLogEntryResponse from(FoodLogEntry f) {
        return new FoodLogEntryResponse(
                f.getId(),
                f.getUser().getId(),
                f.getName(),
                f.getBrand(),
                f.getAmount(),
                f.getCalories(),
                f.getProtein(),
                f.getCarbs(),
                f.getFat(),
                f.getLogDate(),
                f.getMealType(),
                f.getCreatedAt());
    }
}