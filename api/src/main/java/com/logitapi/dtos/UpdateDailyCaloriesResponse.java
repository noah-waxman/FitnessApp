package com.logitapi.dtos;

import com.logitapi.entities.User;

public record UpdateDailyCaloriesResponse(Integer dailyCalories) {
    public static UpdateDailyCaloriesResponse from(User u) {
        return new UpdateDailyCaloriesResponse(u.getTargetDailyCalories());
    }
}