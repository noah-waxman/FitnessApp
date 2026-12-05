package com.logitapi.controllers;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.logitapi.dtos.CreateFoodLogEntryRequest;
import com.logitapi.dtos.FoodLogEntryResponse;
import com.logitapi.services.FoodLogEntryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/food_log_entries")
public class FoodLogEntryController {
    private final FoodLogEntryService foodLogEntryService;

    public FoodLogEntryController(FoodLogEntryService foodLogEntryService) {
        this.foodLogEntryService = foodLogEntryService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FoodLogEntryResponse create(Authentication auth, @Valid @RequestBody CreateFoodLogEntryRequest req) {
        return foodLogEntryService.create(auth.getName(), req);
    }

    @GetMapping
    public List<FoodLogEntryResponse> getByDate(
            Authentication auth,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return foodLogEntryService.findByUserAndDate(auth.getName(), date);
    }
}