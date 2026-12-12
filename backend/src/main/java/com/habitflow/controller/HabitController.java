package com.habitflow.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.habitflow.dto.HabitResponse;
import com.habitflow.habit.Habit;
import com.habitflow.service.HabitService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/habits")
public class HabitController {

    private final HabitService habitService;

    public HabitController(HabitService habitService) {
        this.habitService = habitService;
    }

    // GET - Get all habits
    @GetMapping
    public List<HabitResponse> getAllHabits(){
        return habitService.getAllHabits()
                .stream()
                .map(habitService::toHabitResponse)
                .toList();
    }

    // GET - Get one habit by ID
    @GetMapping("/{id}")
    public HabitResponse getHabitById(@PathVariable Long id){
        Habit habit = habitService.getHabitById(id);

        return habitService.toHabitResponse(habit);
    }

    // POST - Create a new habit
    @PostMapping
    public HabitResponse createHabit(@RequestBody Habit habit) {

        Habit savedHabit = habitService.createHabit(habit);

        return habitService.toHabitResponse(savedHabit);
    }

    // PUT - Update a habit
    @PutMapping("/{id}")
    public HabitResponse updateHabit(
            @PathVariable Long id,
            @RequestBody Habit habit){
        Habit updateHabit = habitService.updateHabit(id, habit);

        return habitService.toHabitResponse(updateHabit);
    }

    // DELETE - Delete a habit
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteHabit(@PathVariable Long id) {
        habitService.deleteHabit(id);
    }
}