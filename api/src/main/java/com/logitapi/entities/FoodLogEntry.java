package com.logitapi.entities;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table (name = "food_log_entries")
@Getter 
@Setter 
@NoArgsConstructor 
public class FoodLogEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotBlank
    @Column(nullable = false)
    private String name;

    @Column(nullable = true)
    private String brand;

    @Column(nullable = true)
    private BigDecimal amount;

    @NotNull 
    @Column(nullable = false)
    private BigDecimal calories;

    @Column(nullable = true)
    private BigDecimal protein;

    @Column(nullable = true)
    private BigDecimal carbs;

    @Column(nullable = true)
    private BigDecimal fat;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MealType mealType;

    @NotNull
    @Column(nullable = false)
    private LocalDate logDate;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;
}