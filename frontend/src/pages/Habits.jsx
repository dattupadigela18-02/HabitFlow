import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


import {
    getHabits,
    createHabit,
    updateHabit,
    deleteHabit,
} from "../services/habitService";

import {
    toggleCompletion,
    getCompletionsByHabit,
} from "../services/completionService";


function Habits() {

    const [habits, setHabits] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [name, setName] = useState("");

    const [description, setDescription] = useState("");

    const [frequency, setFrequency] = useState("DAILY");

    const [startDate, setStartDate] = useState("");

    const [active, setActive] = useState(true);

    const [editingId, setEditingId] = useState(null);

    // Stores completion status for each habit
    const [completedHabits, setCompletedHabits] = useState({});


    useEffect(() => {
        loadHabits();
    }, []);


    async function loadHabits() {

        try {

            const data = await getHabits();

            setHabits(data);


            // Get today's date
            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            const completionStatus = {};


            // Check completion status for every habit
            for (const habit of data) {

                try {

                    const completions =
                        await getCompletionsByHabit(
                            habit.id
                        );


                    const completedToday =
                        completions.some(
                            (completion) =>
                                completion.completionDate === today &&
                                completion.completed === true
                        );


                    completionStatus[habit.id] =
                        completedToday;

                } catch (completionError) {

                    console.error(
                        "Unable to load completion status:",
                        completionError
                    );

                    completionStatus[habit.id] = false;
                }
            }


            setCompletedHabits(
                completionStatus
            );

        } catch (error) {

            setError(
                "Unable to load habits."
            );

            console.error(error);

        } finally {

            setLoading(false);

        }
    }


    async function handleSubmit(event) {

        event.preventDefault();

        try {

            const habitData = {
                name,
                description,
                frequency,
                startDate,
                active,
            };


            if (editingId !== null) {

                const updatedHabit =
                    await updateHabit(
                        editingId,
                        habitData
                    );


                setHabits(
                    habits.map(
                        (habit) =>
                            habit.id === editingId
                                ? updatedHabit
                                : habit
                    )
                );


                setEditingId(null);

            } else {

                const savedHabit =
                    await createHabit(
                        habitData
                    );


                setHabits(
                    [
                        ...habits,
                        savedHabit,
                    ]
                );


                // New habit starts as incomplete
                setCompletedHabits(
                    (previous) => ({
                        ...previous,
                        [savedHabit.id]: false,
                    })
                );
            }


            clearForm();

            setError("");

        } catch (error) {

            setError(
                "Unable to save habit."
            );

            console.error(error);
        }
    }


    function handleEdit(habit) {

        setEditingId(habit.id);

        setName(habit.name);

        setDescription(
            habit.description
        );

        setFrequency(
            habit.frequency
        );

        setStartDate(
            habit.startDate
        );

        setActive(
            habit.active
        );
    }


    function clearForm() {

        setName("");

        setDescription("");

        setFrequency("DAILY");

        setStartDate("");

        setActive(true);
    }


    function cancelEdit() {

        setEditingId(null);

        clearForm();
    }


    async function handleToggleCompletion(habitId) {

        try {

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            const completion =
                await toggleCompletion(
                    habitId,
                    today
                );


            setCompletedHabits(
                (previous) => ({
                    ...previous,
                    [habitId]:
                    completion.completed,
                })
            );


            setError("");

        } catch (error) {

            setError(
                "Unable to update habit completion."
            );

            console.error(error);
        }
    }


    async function handleDeleteHabit(id) {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this habit?"
            );


        if (!confirmed) {
            return;
        }


        try {

            await deleteHabit(id);


            setHabits(
                habits.filter(
                    (habit) =>
                        habit.id !== id
                )
            );


            setCompletedHabits(
                (previous) => {

                    const updated = {
                        ...previous,
                    };

                    delete updated[id];

                    return updated;
                }
            );


            setError("");

        } catch (error) {

            setError(
                "Unable to delete habit."
            );

            console.error(error);
        }
    }


    return (

        <div className="habits-page">

            {/* PAGE HEADER */}

            <h1>
                My Habits
            </h1>

            <p>
                Manage your daily habits and track your consistency.
            </p>


            {/* CREATE / EDIT HABIT FORM */}

            <div className="habit-form">

                <h2>
                    {editingId !== null
                        ? "Edit Habit"
                        : "Create New Habit"}
                </h2>


                <form
                    onSubmit={handleSubmit}
                >

                    <input
                        type="text"
                        placeholder="Habit name"
                        value={name}
                        onChange={(event) =>
                            setName(
                                event.target.value
                            )
                        }
                        required
                    />


                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(event) =>
                            setDescription(
                                event.target.value
                            )
                        }
                    />


                    <select
                        value={frequency}
                        onChange={(event) =>
                            setFrequency(
                                event.target.value
                            )
                        }
                    >

                        <option value="DAILY">
                            Daily
                        </option>

                        <option value="WEEKLY">
                            Weekly
                        </option>

                        <option value="MONTHLY">
                            Monthly
                        </option>

                    </select>


                    <input
                        type="date"
                        value={startDate}
                        onChange={(event) =>
                            setStartDate(
                                event.target.value
                            )
                        }
                        required
                    />


                    <label className="active-checkbox">

                        <input
                            type="checkbox"
                            checked={active}
                            onChange={(event) =>
                                setActive(
                                    event.target.checked
                                )
                            }
                        />

                        Active

                    </label>


                    <div className="habit-form-buttons">

                        <button
                            type="submit"
                            className="primary-button"
                        >

                            {editingId !== null
                                ? "Update Habit"
                                : "Create Habit"}

                        </button>


                        {editingId !== null && (

                            <button
                                type="button"
                                className="secondary-button"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </button>

                        )}

                    </div>

                </form>

            </div>


            {/* LOADING */}

            {loading && (

                <p className="status-message">
                    Loading habits...
                </p>

            )}


            {/* ERROR */}

            {error && (

                <p className="error-message">
                    {error}
                </p>

            )}


            {/* NO HABITS */}

            {!loading &&
                !error &&
                habits.length === 0 && (

                    <div className="empty-habits">

                        <h3>
                            No habits found
                        </h3>

                        <p>
                            Create your first habit to start tracking your progress.
                        </p>

                    </div>

                )}


            {/* HABIT LIST */}

            <div className="habits-list">

                {habits.map(
                    (habit) => {

                        const completed =
                            completedHabits[
                                habit.id
                                ];


                        return (

                            <div
                                className="habit-card"
                                key={habit.id}
                            >

                                <div className="habit-card-content">

                                    <div>

                                        <h3>
                                            {habit.name}
                                        </h3>


                                        <p className="habit-description">
                                            {habit.description}
                                        </p>


                                        <p>
                                            <strong>
                                                Frequency:
                                            </strong>{" "}
                                            {habit.frequency}
                                        </p>


                                        <p>
                                            <strong>
                                                Start Date:
                                            </strong>{" "}
                                            {habit.startDate}
                                        </p>


                                        <p>
                                            <strong>
                                                Status:
                                            </strong>{" "}

                                            <span
                                                className={
                                                    habit.active
                                                        ? "active-status"
                                                        : "inactive-status"
                                                }
                                            >
                                                {habit.active
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>

                                        </p>

                                    </div>


                                    {/* COMPLETION STATUS */}

                                    <div className="habit-completion">

                                        {completed ? (

                                            <button
                                                className="completed-button"
                                                onClick={() =>
                                                    handleToggleCompletion(
                                                        habit.id
                                                    )
                                                }
                                            >
                                                ✓ Completed Today
                                            </button>

                                        ) : (

                                            <button
                                                className="complete-button"
                                                onClick={() =>
                                                    handleToggleCompletion(
                                                        habit.id
                                                    )
                                                }
                                            >
                                                Mark Complete Today
                                            </button>

                                        )}

                                    </div>

                                </div>


                                {/* ACTION BUTTONS */}

                                <div className="habit-actions">

                                    <Link
                                        to={`/habits/${habit.id}`}
                                        className="details-button"
                                    >
                                        View Details
                                    </Link>

                                    <button
                                        className="edit-button"
                                        onClick={() =>
                                            handleEdit(habit)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() =>
                                            handleDeleteHabit(
                                                habit.id
                                            )
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        );
                    }
                )}

            </div>

        </div>

    );
}


export default Habits;