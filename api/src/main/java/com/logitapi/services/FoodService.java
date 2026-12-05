package com.logitapi.services;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.logitapi.dtos.CreateFoodRequest;
import com.logitapi.dtos.FoodResponse;
import com.logitapi.dtos.UserRequest;
import com.logitapi.dtos.UserResponse;
import com.logitapi.entities.Food;
import com.logitapi.entities.User;
import com.logitapi.repositories.FoodRepository;
import com.logitapi.repositories.UserRepository;

import jakarta.transaction.Transactional;

@Service 
public class FoodService {
    private final FoodRepository foodRepo;
    private final UserService userService;

    public FoodService(FoodRepository foodRepo, UserService userService) {
        this.foodRepo = foodRepo;
        this.userService = userService;
    }

    @Transactional
    public List<FoodResponse> findAllForUser(String email) {
        User u = userService.getByEmail(email);
        return foodRepo.findByUserId(u.getId()).stream().map(FoodResponse::from).toList();
    }

    @Transactional
    public FoodResponse findById(String email, Long id) {
        User u = userService.getByEmail(email);
        Food f = foodRepo.findByIdAndUserId(id, u.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Food not found"));
        return FoodResponse.from(f);
    }

    @Transactional
    public FoodResponse create(String email, CreateFoodRequest req) {
        User u = userService.getByEmail(email);
        Food f = new Food();
        f.setName(req.name());
        f.setUser(u);
        if (req.brand() != null && !req.brand().isBlank()) {
            f.setBrand(req.brand().trim());
        }
        if (req.weight() != null) {
            f.setWeight(req.weight());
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
        if (req.rawWeight() != null) {
            f.setRawWeight(req.rawWeight());
        }
        if (req.cookedWeight() != null) {
            f.setCookedWeight(req.cookedWeight());
        }
        f.setIsQuickFood(req.isQuickFood());

        return FoodResponse.from(foodRepo.save(f));
    }
}
