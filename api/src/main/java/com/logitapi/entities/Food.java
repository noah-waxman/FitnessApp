package com.logitapi.entities;

import java.math.BigDecimal;
import java.time.Instant;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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
@Table (name = "foods")
@Getter 
@Setter 
@NoArgsConstructor 
public class Food {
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
    private BigDecimal weight;

    @NotNull 
    @Column(nullable = false)
    private BigDecimal calories;

    @Column(nullable = true)
    private BigDecimal protein;

    @Column(nullable = true)
    private BigDecimal carbs;

    @Column(nullable = true)
    private BigDecimal fat;

    @Column(nullable = true)
    private BigDecimal rawWeight;

    @Column(nullable = true)
    private BigDecimal cookedWeight;

    @NotNull
    @Column(nullable = false)
    private Boolean isQuickFood;

    @CreationTimestamp
    @Column(nullable = false, updatable = true)
    private Instant createdAt;
}