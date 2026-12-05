package com.logitapi.services;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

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
import com.logitapi.entities.User;
import com.logitapi.repositories.FoodLogEntryRepository;
import com.logitapi.repositories.FoodRepository;
import com.logitapi.repositories.UserRepository;

import jakarta.transaction.Transactional;

@Service 
public class FoodLogEntryService {
    private final FoodLogEntryRepository foodLogEntryRepo;
    private final UserService userService;

    public FoodLogEntryService(FoodLogEntryRepository foodLogEntryRepo, UserService userService) {
        this.foodLogEntryRepo = foodLogEntryRepo;
        this.userService = userService;
    }

    @Transactional
    public List<FoodLogEntryResponse> findByUserAndDate(String email, LocalDate date) {
        User u = userService.getByEmail(email);
        return foodLogEntryRepo.findByUserIdAndLogDate(u.getId(), date)
                .stream()
                .map(FoodLogEntryResponse::from)
                .toList();
    }

    @Transactional
    public FoodLogEntryResponse create(String email, CreateFoodLogEntryRequest req) {
        User u = userService.getByEmail(email);
        FoodLogEntry f = new FoodLogEntry();
        f.setName(req.name());
        f.setUser(u);
        if (req.brand() != null && !req.brand().isBlank()) {
            f.setBrand(req.brand().trim());
        }
        if (req.amount() != null) {
            f.setAmount(req.amount());
        }
        f.setCalories(req.calories());
        if (req.protein() != null) {
            f.setProtein(req.protein());
        }
        if (req.carbs() != null) {
            f.setCarbs(req.carbs());
        }
        if (req.fat() != null) {
            f.setFat(req.fat());
        }
        f.setLogDate(req.logDate());
        f.setMealType(req.mealType());

        return FoodLogEntryResponse.from(foodLogEntryRepo.save(f));
    }
}
