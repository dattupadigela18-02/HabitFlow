package com.habitflow.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.habitflow.completion.HabitCompletion;

public interface HabitCompletionRepository extends JpaRepository<HabitCompletion, Long> {

    // Get completion records for one habit
    List<HabitCompletion> findByHabitId(Long habitId);

    // Prevent duplicate completion on same date
    boolean existsByHabitIdAndCompletionDate(Long habitId, LocalDate completionDate);

    // Get completion records for one date
    List<HabitCompletion> findByCompletionDate(LocalDate completionDate);

    // Count completed habits for one date
    long countByCompletionDateAndCompletedTrue(LocalDate completionDate);

    //Count completed habits for one date
    long countByCompletionDateBetweenAndCompletedTrue(
            LocalDate startDate,
            LocalDate endDate
    );

    //Get completion records between two dates
    List<HabitCompletion> findByCompletionDateBetween(
            LocalDate startDate,
            LocalDate endDate);

    boolean existsByHabitIdAndCompletionDateAndCompletedTrue(
            Long habitId,
            LocalDate completionDate
    );

    List<HabitCompletion> findByCompletionDateBetweenAndCompletedTrue(
            LocalDate startDate,
            LocalDate endDate
    );

    //Get only completed habits for a specific date
    List<HabitCompletion> findByCompletionDateAndCompletedTrue(
            LocalDate completionDate
    );
}