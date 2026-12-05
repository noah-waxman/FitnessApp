package com.logitapi.dtos;

import java.math.BigDecimal;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UpdateDailyCaloriesRequest(
    @NotNull @Min(500) @Max(10000) Integer dailyCalories
) {}
