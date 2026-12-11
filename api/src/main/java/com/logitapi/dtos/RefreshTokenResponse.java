package com.logitapi.dtos;

import com.logitapi.entities.RefreshToken;
import com.logitapi.entities.User;

public record RefreshTokenResponse(String accessToken, String refreshToken) {
}
