package com.logitapi.dtos;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateFoodRequest(
    @NotBlank String name,
    String brand,
    BigDecimal weight,
    @NotNull BigDecimal calories,
    BigDecimal protein,
    BigDecimal carbs,
    BigDecimal fat,
    BigDecimal rawWeight,
    BigDecimal cookedWeight,
    @NotNull Boolean isQuickFood
    ) {
}