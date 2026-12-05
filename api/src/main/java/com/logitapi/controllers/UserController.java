package com.logitapi.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.logitapi.dtos.UpdateDailyCaloriesRequest;
import com.logitapi.dtos.UpdateDailyCaloriesResponse;
import com.logitapi.dtos.UserRequest;
import com.logitapi.dtos.UserResponse;
import com.logitapi.entities.User;
import com.logitapi.services.UserService;

import org.springframework.web.bind.annotation.RequestBody;
import jakarta.validation.Valid;

@RestController 
@RequestMapping("/api/users")
public class UserController {
    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @GetMapping
    public List<User> all() {
        return service.findAll();
    }

    @GetMapping("/daily-calories")
    public UpdateDailyCaloriesResponse getDailyCalories(Authentication auth) {
        return service.getDailyCalories(auth.getName());
    }

    @PutMapping("/daily-calories")
    public UpdateDailyCaloriesResponse updateDailyCalories(
            Authentication auth,
            @Valid @RequestBody UpdateDailyCaloriesRequest req) {
        return service.updateDailyCalories(auth.getName(), req.dailyCalories());
    }

    @PostMapping 
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse create(@Valid @RequestBody UserRequest req) {
        return service.create(req);
    }

}