package com.habitflow.service;

import java.time.LocalDate;
import java.util.List;
import com.habitflow.habit.Habit;

import org.springframework.cglib.core.Local;
import org.springframework.stereotype.Service;
import com.habitflow.repository.HabitRepository;

import com.habitflow.completion.HabitCompletion;
import com.habitflow.repository.HabitCompletionRepository;

@Service
public class HabitCompletionService {

    private final HabitCompletionRepository habitCompletionRepository;
    private final HabitRepository habitRepository;

    public HabitCompletionService(
            HabitCompletionRepository habitCompletionRepository,
            HabitRepository habitRepository) {

        this.habitCompletionRepository = habitCompletionRepository;
        this.habitRepository = habitRepository;
    }

    // Get all completion records
    public List<HabitCompletion> getAllCompletions() {
        return habitCompletionRepository.findAll();
    }

    // Create a completion record
    public HabitCompletion createCompletion(HabitCompletion completion) {

        Habit habit = habitRepository
                .findById(completion.getHabitId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Habit not found"));

        if (completion.getCompletionDate()
                .isBefore(habit.getStartDate())) {

            throw new IllegalArgumentException(
                    "Completion date cannot be before habit start date");
        }

        if(completion.getCompletionDate()
                .isAfter(LocalDate.now())){
            throw new IllegalArgumentException(
                    "Completion date cannot be in the future");
        }

        if(!habit.isActive()){
            throw new IllegalArgumentException(
                    "Cannot complete an inactive habit");
        }

        boolean alreadyCompleted =
                habitCompletionRepository.existsByHabitIdAndCompletionDate(
                        completion.getHabitId(),
                        completion.getCompletionDate()
                );

        if (alreadyCompleted) {
            throw new IllegalArgumentException(
                    "Habit is already completed for this date"
            );
        }

        return habitCompletionRepository.save(completion);
    }

    // Get completion records for a specific habit
    public List<HabitCompletion> getCompletionsByHabitId(Long habitId) {
        return habitCompletionRepository.findByHabitId(habitId);
    }

    // Get completion records for a specific date
    public List<HabitCompletion> getCompletionsByDate(LocalDate completionDate) {
        return habitCompletionRepository.findByCompletionDate(completionDate);
    }

    // Delete a completion record
    public void deleteCompletion(Long id) {
        habitCompletionRepository.deleteById(id);
    }

    // Count completed habits for a specific date
    public long getCompletedHabitsCount(LocalDate completionDate) {
        return habitCompletionRepository
                .countByCompletionDateAndCompletedTrue(completionDate);
    }

    //Count completed habits between two dates
    public long getWeeklyCompletionCount(
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository
                .countByCompletionDateBetweenAndCompletedTrue(
                        startDate,
                        endDate);
    }

    //Count completed habits for a month
    public long getMonthlyCompletionCount(
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository
                .countByCompletionDateBetweenAndCompletedTrue(
                        startDate,
                        endDate);
    }

    //Get completion records between two dates
    public List<HabitCompletion> getCompletionsBetweenDates(
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository.findByCompletionDateBetween(
                startDate,
                endDate);
    }

    //Get only completed records between two dates
    public List<HabitCompletion> getCompletedCompletionsBetweenDates(
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository
                .findByCompletionDateBetweenAndCompletedTrue(
                        startDate,
                        endDate);
    }

    //Get completed records for a specific habit between two dates
    public List<HabitCompletion> getHabitCompletionsBetweenDates(
            Long habitId,
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository
                .findByHabitId(habitId)
                .stream()
                .filter(HabitCompletion::isCompleted)
                .filter(completion ->
                        !completion.getCompletionDate().isBefore(startDate)
                && !completion.getCompletionDate().isAfter(endDate))
                .toList();
    }

    //Get weekly completed records
    public List<HabitCompletion> getWeeklyCompletions(
        LocalDate startDate,
                LocalDate endDate){
        return habitCompletionRepository
                .findByCompletionDateBetweenAndCompletedTrue(
                        startDate, endDate);
    }

    //GET monthly completed records
    public List<HabitCompletion> getMonthlyCompletions(
            LocalDate startDate,
            LocalDate endDate){
        return habitCompletionRepository
                .findByCompletionDateBetweenAndCompletedTrue(
                        startDate,
                        endDate);
    }

    // Get daily completion summary
    public List<HabitCompletion> getDailyCompletions(
            LocalDate completionDate) {

        return habitCompletionRepository
                .findByCompletionDateAndCompletedTrue(completionDate);
    }

    //Get complete completion history for a habit
    public List<HabitCompletion> getCompletionHistory(Long habitId){
        return habitCompletionRepository.findByHabitId(habitId)
                .stream()
                .sorted((a, b) ->
                        b.getCompletionDate()
                                .compareTo(a.getCompletionDate()))
                        .toList();
    }

    //Calculate completion percentage between two dates
    public double getCompletionPercentage(
            Long habitId,
            LocalDate startDate,
            LocalDate endDate){
        List<HabitCompletion> completions =
                habitCompletionRepository.findByHabitId(habitId);

        long completedDays= completions.stream()
                .filter(HabitCompletion::isCompleted)
                .filter(completion ->
                        !completion.getCompletionDate().isBefore(startDate)
                && !completion.getCompletionDate().isAfter(endDate))
                .count();

        long totalDays =
                java.time.temporal.ChronoUnit.DAYS.between(
                        startDate,
                        endDate
                ) +1;

        if(totalDays <= 0){
            return 0.0;
        }

        return(completedDays * 100.0)/totalDays;
    }

    //Check whether a habit was completed on a specific date
    public boolean isHabitCompleted(
            Long habitId,
            LocalDate completionDate){
        return habitCompletionRepository
                .existsByHabitIdAndCompletionDateAndCompletedTrue(
                        habitId,
                        completionDate
                );
    }




    // Calculate current streak for a habit
    public int getCurrentStreak(Long habitId) {

        List<HabitCompletion> completions =
                habitCompletionRepository.findByHabitId(habitId);

        int streak = 0;
        LocalDate currentDate = LocalDate.now();

        while (true) {

            LocalDate dateToCheck = currentDate;

            boolean completedToday = completions.stream()
                    .anyMatch(completion ->
                            completion.isCompleted()
                                    && completion.getCompletionDate()
                                    .equals(dateToCheck)
                    );

            if (!completedToday) {
                break;
            }

            streak++;
            currentDate = currentDate.minusDays(1);
        }

        return streak;
    }

    // Calculate longest streak for a habit
    public int getLongestStreak(Long habitId) {

        List<HabitCompletion> completions =
                habitCompletionRepository.findByHabitId(habitId);

        if (completions.isEmpty()) {
            return 0;
        }

        List<LocalDate> completedDates = completions.stream()
                .filter(HabitCompletion::isCompleted)
                .map(HabitCompletion::getCompletionDate)
                .sorted()
                .toList();

        if (completedDates.isEmpty()) {
            return 0;
        }

        int longestStreak = 1;
        int currentStreak = 1;

        for (int i = 1; i < completedDates.size(); i++) {

            LocalDate previousDate = completedDates.get(i - 1);
            LocalDate currentDate = completedDates.get(i);

            if (currentDate.equals(previousDate.plusDays(1))) {
                currentStreak++;

                if (currentStreak > longestStreak) {
                    longestStreak = currentStreak;
                }
            } else {
                currentStreak = 1;
            }
        }

        return longestStreak;
    }

    //Get completion summary for a habit
    public long getTotalCompletionsForHabit(Long habitId){
        return habitCompletionRepository.findByHabitId(habitId)
                .stream()
                .filter(HabitCompletion::isCompleted)
                .count();
    }

    //Get summary statistics for a habit
    public java.util.Map<String, Object> getHabitSummary(Long habitId){

        long totalCompletions = getTotalCompletionsForHabit(habitId);

        int currentStreak = getCurrentStreak(habitId);
        int longestStreak = getLongestStreak(habitId);

        java.util.Map<String, Object> summary = new java.util.HashMap<>();

        summary.put("habitId", habitId);
        summary.put("totalCompletions", totalCompletions);
        summary.put("currentStreak", currentStreak);
        summary.put("longestStreak", longestStreak);
        return summary;
    }

    //Toggle completion status for a habit on a specific date
    public HabitCompletion toggleCompletion(
            Long habitId,
            LocalDate completionDate) {

        List<HabitCompletion> completions =
                habitCompletionRepository.findByHabitId(habitId);

        for (HabitCompletion completion : completions) {

            if (completion.getCompletionDate().equals(completionDate)) {

                completion.setCompleted(!completion.isCompleted());

                return habitCompletionRepository.save(completion);
            }
        }

        HabitCompletion newCompletion = new HabitCompletion();

        newCompletion.setHabitId(habitId);
        newCompletion.setCompletionDate(completionDate);
        newCompletion.setCompleted(true);

        return habitCompletionRepository.save(newCompletion);
    }

}