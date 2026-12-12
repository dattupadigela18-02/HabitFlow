package com.habitflow.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.habitflow.habit.Habit;

public interface HabitRepository extends JpaRepository<Habit, Long> {

}