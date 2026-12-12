package com.habitflow.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.habitflow.habit.Habit;
import com.habitflow.repository.HabitRepository;
import com.habitflow.dto.HabitResponse;

@Service
public class HabitService {

    private final HabitRepository habitRepository;

    public HabitService(HabitRepository habitRepository) {
        this.habitRepository = habitRepository;
    }

    // Get all habits
    public List<Habit> getAllHabits() {
        return habitRepository.findAll();
    }

    // Get one habit by ID
    public Habit getHabitById(Long id){
        return habitRepository.findById(id).orElseThrow();
    }

    // Create a new habit
    public Habit createHabit(Habit habit) {
        return habitRepository.save(habit);
    }

    // Update an existing habit
    public Habit updateHabit(Long id, Habit habit) {
        Habit existingHabit = habitRepository.findById(id).orElseThrow();

        existingHabit.setName(habit.getName());
        existingHabit.setDescription(habit.getDescription());
        existingHabit.setFrequency(habit.getFrequency());
        existingHabit.setStartDate(habit.getStartDate());
        existingHabit.setActive(habit.isActive());

        return habitRepository.save(existingHabit);
    }

    // Delete a habit
    public void deleteHabit(Long id) {
        habitRepository.deleteById(id);
    }

    //Convert Habit entity to HabitResponse DTO
    public HabitResponse toHabitResponse(Habit habit){

        return new HabitResponse(
                habit.getId(),
                habit.getName(),
                habit.getDescription(),
                habit.getFrequency(),
                habit.getStartDate(),
                habit.isActive());

    }

}