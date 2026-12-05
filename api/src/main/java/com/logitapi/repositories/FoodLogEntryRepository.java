package com.logitapi.repositories;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.logitapi.entities.FoodLogEntry;

public interface FoodLogEntryRepository extends JpaRepository<FoodLogEntry, Long> {
    List<FoodLogEntry> findByUserIdAndLogDate(Long userId, LocalDate logDate);
}