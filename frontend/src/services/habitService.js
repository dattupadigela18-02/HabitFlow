const API_URL = "http://localhost:8080/api/habits";

export async function getHabits() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch habits");
    }

    return response.json();
}


export async function getHabitById(id){
    const response = await fetch(
        `http://localhost:8080/api/habits/${id}`);

    if(!response.ok){
        throw new Error("Unable to fetch habit");
    }
    return await response.json();
}

export async function createHabit(habit) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(habit),
    });

    if (!response.ok) {
        throw new Error("Failed to create habit");
    }

    return response.json();
}

export async function updateHabit(id, habit) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(habit),
    });

    if (!response.ok) {
        throw new Error("Failed to update habit");
    }

    return response.json();
}

export async function deleteHabit(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Failed to delete habit");
    }
}
