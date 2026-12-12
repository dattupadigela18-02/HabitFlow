import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { getHabitById } from "../services/habitService";

import {
    getTotalCompletions,
    getCurrentStreak,
    getLongestStreak,
    getCompletionPercentage,
    getCompletionHistory,
} from "../services/completionService";


function HabitDetails() {

    const { id } = useParams();

    const [habit, setHabit] = useState(null);

    const [totalCompletions, setTotalCompletions] = useState(0);

    const [currentStreak, setCurrentStreak] = useState(0);

    const [longestStreak, setLongestStreak] = useState(0);

    const [completionPercentage, setCompletionPercentage] = useState(0);

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {
        loadHabitDetails();
    }, [id]);


    async function loadHabitDetails() {

        try {

            setLoading(true);
            setError("");


            const habitData =
                await getHabitById(id);

            setHabit(habitData);


            const total =
                await getTotalCompletions(id);

            setTotalCompletions(total);


            const current =
                await getCurrentStreak(id);

            setCurrentStreak(current);


            const longest =
                await getLongestStreak(id);

            setLongestStreak(longest);


            const startDate =
                habitData.startDate;

            const endDate =
                new Date()
                    .toISOString()
                    .split("T")[0];


            const percentage =
                await getCompletionPercentage(
                    id,
                    startDate,
                    endDate
                );

            setCompletionPercentage(
                percentage
            );


            const completionHistory =
                await getCompletionHistory(id);

            setHistory(
                completionHistory
            );


        } catch (error) {

            console.error(
                "Unable to load habit details:",
                error
            );

            setError(
                "Unable to load habit details."
            );

        } finally {

            setLoading(false);

        }
    }


    if (loading) {

        return (
            <div className="habit-details-page">

                <h2>
                    Loading habit details...
                </h2>

            </div>
        );
    }


    if (error || !habit) {

        return (
            <div className="habit-details-page">

                <h2>
                    {error || "Habit not found."}
                </h2>

                <Link to="/habits">
                    ← Back to My Habits
                </Link>

            </div>
        );
    }


    return (

        <div className="habit-details-page">

            {/* Header */}

            <div className="habit-details-header">

                <div>

                    <h1>
                        {habit.name}
                    </h1>

                    <p>
                        {habit.description}
                    </p>

                </div>

                <Link
                    to="/habits"
                    className="back-button"
                >
                    ← Back to My Habits
                </Link>

            </div>


            {/* Habit Information */}

            <div className="habit-info-card">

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


            {/* Statistics */}

            <div className="habit-statistics">

                <div className="habit-stat-card">

                    <h3>
                        Total Completions
                    </h3>

                    <strong>
                        {totalCompletions}
                    </strong>

                </div>


                <div className="habit-stat-card">

                    <h3>
                        Current Streak
                    </h3>

                    <strong>
                        {currentStreak} days
                    </strong>

                </div>


                <div className="habit-stat-card">

                    <h3>
                        Longest Streak
                    </h3>

                    <strong>
                        {longestStreak} days
                    </strong>

                </div>


                <div className="habit-stat-card">

                    <h3>
                        Completion Rate
                    </h3>

                    <strong>
                        {Number(
                            completionPercentage
                        ).toFixed(1)}%
                    </strong>

                </div>

            </div>


            {/* Progress */}

            <div className="habit-progress-card">

                <div className="progress-header">

                    <h2>
                        Overall Progress
                    </h2>

                    <span>
                        {Number(
                            completionPercentage
                        ).toFixed(1)}%
                    </span>

                </div>


                <div className="progress-bar">

                    <div
                        className="progress-fill"
                        style={{
                            width: `${Math.min(
                                completionPercentage,
                                100
                            )}%`
                        }}
                    />

                </div>

            </div>


            {/* Completion History */}

            <div className="completion-history">

                <h2>
                    Completion History
                </h2>


                {history.length === 0 ? (

                    <p>
                        No completion history available.
                    </p>

                ) : (

                    <div className="history-list">

                        {history.map(
                            (completion) => (

                                <div
                                    className="history-item"
                                    key={completion.id}
                                >

                                    <span>
                                        {completion.completionDate}
                                    </span>


                                    <span
                                        className={
                                            completion.completed
                                                ? "completed-status"
                                                : "pending-status"
                                        }
                                    >
                                        {completion.completed
                                            ? "✓ Completed"
                                            : "Not Completed"}
                                    </span>

                                </div>
                                
                            )
                        )}

                    </div>

                )}

            </div>

        </div>
    );
}


export default HabitDetails;