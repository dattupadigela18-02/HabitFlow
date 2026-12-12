package com.habitflow.dto;

import java.time.LocalDate;

public class HabitResponse {

    private Long id;
    private String name;
    private String description;
    private String frequency;
    private LocalDate startDate;
    private boolean active;

    public HabitResponse() {
    }

    public HabitResponse(
            Long id,
            String name,
            String description,
            String frequency,
            LocalDate startDate,
            boolean active) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.frequency = frequency;
        this.startDate = startDate;
        this.active = active;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}