package com.habitflow.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.cglib.core.Local;
import org.springframework.web.bind.annotation.*;

import com.habitflow.completion.HabitCompletion;
import com.habitflow.service.HabitCompletionService;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/completions")
@CrossOrigin(origins = "http://localhost:5173")
public class HabitCompletionController {

    private final HabitCompletionService habitCompletionService;

    public HabitCompletionController(HabitCompletionService habitCompletionService) {
        this.habitCompletionService = habitCompletionService;
    }

    // GET - Get all completion records
    @GetMapping
    public List<HabitCompletion> getAllCompletions() {
        return habitCompletionService.getAllCompletions();
    }

    // POST - Create a completion record
    @PostMapping
    public HabitCompletion createCompletion(
            @RequestBody HabitCompletion completion) {

        return habitCompletionService.createCompletion(completion);
    }

    //Get - Get completions for a specific habit
    @GetMapping("/habit/{habitId}")
    public List<HabitCompletion> getCompletionsByHabitId(@PathVariable Long habitId){
        return habitCompletionService.getCompletionsByHabitId(habitId);
    }

    // Get - Get completion records for a specific date
    @GetMapping("/date/{completionDate}")
    public List<HabitCompletion> getCompletionsByDate(
            @PathVariable LocalDate completionDate){

        return habitCompletionService.getCompletionsByDate(completionDate);
    }

    // GET - Get completed habits for a week
    @GetMapping("/weekly")
    public List<HabitCompletion> getWeeklyCompletions(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){

        return habitCompletionService.getWeeklyCompletions(
                startDate,
                endDate);
    }

    //GET - Get completed Habits for a month
    @GetMapping("/monthly")
    public List<HabitCompletion> getMonthlyCompletions(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getMonthlyCompletions(
                startDate,
                endDate);
    }

    //GET - Get completed habits for a specific date
    @GetMapping("/daily")
    public List<HabitCompletion> getDailyCompletions(
            @RequestParam LocalDate completionDate){

        return habitCompletionService.getDailyCompletions(
                completionDate);
    }

    // GET - Count completed habits for a specific date
    @GetMapping("/count/{completionDate}")
    public long getCompletedHabitsCount(
            @PathVariable LocalDate completionDate) {

        return habitCompletionService.getCompletedHabitsCount(completionDate);
    }

    //Get - Get current streak for a habit
    @GetMapping("/streak/{habitId}")
    public int getCurrentStreak(@PathVariable Long habitId){
        return habitCompletionService.getCurrentStreak(habitId);
    }

    //Get - get Longest streak for a habit
    @GetMapping("/longest-streak/{habitId}")
    public int getLongestStreak(@PathVariable Long habitId){
        return habitCompletionService.getLongestStreak(habitId);
    }

    //Get - Count completed habits between two dates
    @GetMapping("/weekly-count")
    public long getWeeklyCompletionCount(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getWeeklyCompletionCount(
                startDate,
                endDate
        );
    }

    //GET - Count completed habits for a month
    @GetMapping("monthly-count")
    public long getMonthlyCompletionCount(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getMonthlyCompletionCount(
                startDate,
                endDate);
    }

    //GET- Get completion records between two dates
    @GetMapping("/between-dates")
    public List<HabitCompletion> getCompletionsBetweenDates(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getCompletionsBetweenDates(
                startDate,
                endDate);
    }

    //GET - Get only completed records between two dates
    @GetMapping("/completed-between")
    public List<HabitCompletion> getCompletedCompletionsBetweenDates(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getCompletedCompletionsBetweenDates(
                startDate,
                endDate);
    }
    //GET - Get completed records for ahabit between two dates
    @GetMapping("/habit-between")
    public List<HabitCompletion> gethabitCompletionsBetweenDates(
            @RequestParam Long habitId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getHabitCompletionsBetweenDates(
                habitId,
                startDate,
                endDate);
    }

    //GET - Get complete history for a habit
    @GetMapping("/history/{habitId}")
    public List<HabitCompletion> getCompletionHistory(
            @PathVariable Long habitId){
        return habitCompletionService.getCompletionHistory(habitId);
    }

    //GET -Get completion percentage for a habit
    @GetMapping("/percentage/{habitId}")
    public double getCompletionPercentage(
            @PathVariable Long habitId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){

        return habitCompletionService.getCompletionPercentage(
                habitId,
                startDate,
                endDate);
    }

    //GET - Check whether a habit is completed on a specific date
    @GetMapping("/status/{habitId}")
    public boolean isHabitCompleted(
            @PathVariable Long habitId,
            @RequestParam LocalDate completionDate){
        return habitCompletionService.isHabitCompleted(
                habitId,
                completionDate);
    }

    //GET - Get total completed records for a habit
    @GetMapping("/total/{habitId}")
    public long getTotalCompletionsForHabit(
            @PathVariable Long habitId){
        return habitCompletionService.getTotalCompletionsForHabit(habitId);
    }

    //GET - Get completed records for a habit within a date range
    @GetMapping("/habit-weekly")
    public List<HabitCompletion> getHabitWeeklyCompletion(
            @RequestParam Long habitId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate){
        return habitCompletionService.getHabitCompletionsBetweenDates(
                habitId,
                startDate,
                endDate);
    }

    //GET - Get summary statistics for a habit
    @GetMapping("/summary/{habitId}")
    public java.util.Map<String, Object> getHabitSummary(
            @PathVariable Long habitId){
        return habitCompletionService.getHabitSummary(habitId);
    }

    //PATCH - Toggle habit completion
    @PatchMapping("/toggle/{habitId}")
    public HabitCompletion toggleCompletion(
            @PathVariable Long habitId,
            @RequestParam LocalDate completionDate){
        return habitCompletionService.toggleCompletion(
                habitId,
                completionDate);
    }

    //Delete - Delete a completion record
    @DeleteMapping("/{id}")
    public void deleteCompletion(@PathVariable Long id){
        habitCompletionService.deleteCompletion(id);
    }
}