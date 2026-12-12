const API_URL = "http://localhost:8080/api/completions";

// Get all completions
export async function getAllCompletions() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch completions");
    }

    return await response.json();
}


// Get completions for a specific habit
export async function getCompletionsByHabit(habitId) {
    const response = await fetch(
        `${API_URL}/habit/${habitId}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch habit completions"
        );
    }

    return await response.json();
}


// Get completions for a specific date
export async function getCompletionsByDate(date) {
    const response = await fetch(
        `${API_URL}/date/${date}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch date completions"
        );
    }

    return await response.json();
}


// Get weekly completion count
export async function getWeeklyCompletionCount(
    startDate,
    endDate
) {
    const response = await fetch(
        `${API_URL}/weekly-count?startDate=${startDate}&endDate=${endDate}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch weekly completion count"
        );
    }

    return await response.json();
}


// Get monthly completion count
export async function getMonthlyCompletionCount(
    startDate,
    endDate
) {
    const response = await fetch(
        `${API_URL}/monthly-count?startDate=${startDate}&endDate=${endDate}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch monthly completion count"
        );
    }

    return await response.json();
}


// Get total completions for a habit
export async function getTotalCompletions(habitId) {
    const response = await fetch(
        `${API_URL}/total/${habitId}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch total completions"
        );
    }

    return await response.json();
}


// Get current streak
export async function getCurrentStreak(habitId) {
    const response = await fetch(
        `${API_URL}/streak/${habitId}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch current streak"
        );
    }

    return await response.json();
}


// Get longest streak
export async function getLongestStreak(habitId) {
    const response = await fetch(
        `${API_URL}/longest-streak/${habitId}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch longest streak"
        );
    }

    return await response.json();
}


// Get completion percentage
export async function getCompletionPercentage(
    habitId,
    startDate,
    endDate
) {
    const response = await fetch(
        `${API_URL}/percentage/${habitId}?startDate=${startDate}&endDate=${endDate}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch completion percentage"
        );
    }

    return await response.json();
}


// Get completion history
export async function getCompletionHistory(habitId) {
    const response = await fetch(
        `${API_URL}/history/${habitId}`
    );

    if (!response.ok) {
        throw new Error(
            "Unable to fetch completion history"
        );
    }

    return await response.json();
}


// Toggle completion
export async function toggleCompletion(
    habitId,
    completionDate
) {
    const response = await fetch(
        `${API_URL}/toggle/${habitId}?completionDate=${completionDate}`,
        {
            method: "PATCH",
        }
    );

    if (!response.ok) {
        throw new Error(
            "Unable to toggle completion"
        );
    }

    return await response.json();
}


// Delete completion
export async function deleteCompletion(id) {
    const response = await fetch(
        `${API_URL}/${id}`,
        {
            method: "DELETE",
        }
    );

    if (!response.ok) {
        throw new Error(
            "Unable to delete completion"
        );
    }
}