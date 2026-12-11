package com.logitapi.services;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.logitapi.dtos.CreateFoodLogEntryRequest;
import com.logitapi.dtos.CreateFoodRequest;
import com.logitapi.dtos.FoodLogEntryResponse;
import com.logitapi.dtos.FoodResponse;
import com.logitapi.dtos.UserRequest;
import com.logitapi.dtos.UserResponse;
import com.logitapi.entities.Food;
import com.logitapi.entities.FoodLogEntry;
import com.logitapi.entities.RefreshToken;
import com.logitapi.entities.User;
import com.logitapi.repositories.FoodLogEntryRepository;
import com.logitapi.repositories.FoodRepository;
import com.logitapi.repositories.RefreshTokenRepository;
import com.logitapi.repositories.UserRepository;

import jakarta.transaction.Transactional;

@Service 
public class RefreshTokenService {
    private final UserService userService;
    private final RefreshTokenRepository refreshTokenRepo;

    public RefreshTokenService( UserService userService, RefreshTokenRepository refreshTokenRepo) {
        this.userService = userService;
        this.refreshTokenRepo = refreshTokenRepo;
    }

    public RefreshToken create(String email) {
        User u = userService.getByEmail(email);
        RefreshToken rt = new RefreshToken();
        rt.setUser(u);
        rt.setToken(UUID.randomUUID().toString());
        rt.setExpiresAt(Instant.now().plus(7, ChronoUnit.DAYS));
        return refreshTokenRepo.save(rt);
    }

    public RefreshToken verify(String token) {
        RefreshToken rt = refreshTokenRepo.findByToken(token)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Refresh token invalid"));
        if (rt.getExpiresAt().isBefore(Instant.now())) {
            refreshTokenRepo.delete(rt);
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Refresh token expired");
        }
        return rt;
    }
}
