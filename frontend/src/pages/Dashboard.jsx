import { useEffect, useState } from "react";

import { getHabits } from "../services/habitService";

import {
    getCompletionsByDate,
    getCurrentStreak,
    getLongestStreak,
    toggleCompletion,
} from "../services/completionService";


function Dashboard() {

    const [totalHabits, setTotalHabits] = useState(0);
    const [completedToday, setCompletedToday] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [longestStreak, setLongestStreak] = useState(0);

    const [habits, setHabits] = useState([]);
    const [todayCompletions, setTodayCompletions] = useState([]);


    useEffect(() => {
        loadDashboardData();
    }, []);


    async function loadDashboardData() {

        try {

            const habitData = await getHabits();

            setHabits(habitData);
            setTotalHabits(habitData.length);


            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            const completions =
                await getCompletionsByDate(today);


            setTodayCompletions(completions);


            const completedCount =
                completions.filter(
                    (completion) =>
                        completion.completed === true
                ).length;


            setCompletedToday(completedCount);


            if (habitData.length > 0) {

                let highestCurrentStreak = 0;
                let highestLongestStreak = 0;

                for (const habit of habitData) {

                    const current =
                        await getCurrentStreak(habit.id);

                    const longest =
                        await getLongestStreak(habit.id);

                    if (current > highestCurrentStreak) {
                        highestCurrentStreak = current;
                    }

                    if (longest > highestLongestStreak) {
                        highestLongestStreak = longest;
                    }
                }

                setCurrentStreak(
                    highestCurrentStreak
                );

                setLongestStreak(
                    highestLongestStreak
                );

            } else {

                setCurrentStreak(0);
                setLongestStreak(0);

            }

        } catch (error) {

            console.error(
                "Unable to load dashboard data:",
                error
            );

        }
    }


    function isHabitCompletedToday(habitId) {

        return todayCompletions.some(
            (completion) =>
                completion.habitId === habitId &&
                completion.completed === true
        );

    }


    async function handleToggleCompletion(habitId) {

        try {

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            await toggleCompletion(
                habitId,
                today
            );


            await loadDashboardData();

        } catch (error) {

            console.error(
                "Unable to update completion:",
                error
            );

        }

    }


    const progressPercentage =
        totalHabits === 0
            ? 0
            : Math.min(
                (completedToday / totalHabits) * 100,
                100
            );


    return (

        <div className="dashboard">

            <h1>
                Dashboard
            </h1>


            <p>
                Track your habits, monitor your streaks,
                and see your progress.
            </p>


            {/* Dashboard Statistics */}

            <div className="dashboard-cards">

                <div className="dashboard-card">

                    <h3>
                        Total Habits
                    </h3>

                    <p>
                        {totalHabits}
                    </p>

                </div>


                <div className="dashboard-card">

                    <h3>
                        Completed Today
                    </h3>

                    <p>
                        {completedToday}
                    </p>

                </div>


                <div className="dashboard-card">

                    <h3>
                        Current Streak
                    </h3>

                    <p>
                        {currentStreak} days
                    </p>
                </div>
                <div className="dashboard-card">
                    <h3>
                        Longest Streak
                    </h3>
                    <p>
                        {longestStreak} days
                    </p>
                </div>
            </div>
            {/* Today's Progress */}
            <div className="today-progress">
                <div className="progress-header">
                    <h2>
                        Today's Progress
                    </h2>
                    <span>
                        {Math.round(progressPercentage)}%
                    </span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${progressPercentage}%`
                        }}
                    >
                    </div>
                </div>
            </div>
            {/* Today's Habits */}
            <div className="today-habits">
                <h2>
                    Today's Habits
                </h2>
                <div className="today-habits-list">
                    {habits.length === 0 ? (
                        <p>
                            No habits available.
                        </p>
                    ) : (
                        habits.map((habit) => {
                            const completed =
                                isHabitCompletedToday(
                                    habit.id
                                );
                            return (
                                <div
                                    className="today-habit-card"
                                    key={habit.id}
                                >
                                    <div>
                                        <h3>
                                            {habit.name}
                                        </h3>
                                        <p>
                                            {habit.description}
                                        </p>
                                        <span>
                                            Frequency:{" "}
                                            {habit.frequency}
                                        </span>
                                    </div>
                                    <div className="habit-action">
                                        {completed ? (
                                            <button
                                                type="button"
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
                                                type="button"
                                                className="complete-button"
                                                onClick={() =>
                                                    handleToggleCompletion(
                                                        habit.id
                                                    )
                                                }
                                            >
                                                Mark Complete
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

            </div>

        </div>

    );

}


export default Dashboard;