package com.logitapi.dtos;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

import com.logitapi.entities.MealType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateFoodLogEntryRequest(
    @NotBlank String name,
    String brand,
    BigDecimal amount,
    @NotNull BigDecimal calories,
    BigDecimal protein,
    BigDecimal carbs,
    BigDecimal fat,
    LocalDate logDate,
    @NotNull MealType mealType
    ) {
}