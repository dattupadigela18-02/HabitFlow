import { useEffect, useState } from "react";

import { getHabits } from "../services/habitService";

import {
    getTotalCompletions,
    getCurrentStreak,
    getLongestStreak,
} from "../services/completionService";


function Achievements() {

    const [totalCompletions, setTotalCompletions] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [longestStreak, setLongestStreak] = useState(0);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        loadAchievements();
    }, []);


    async function loadAchievements() {

        try {

            const habits = await getHabits();

            let total = 0;
            let highestCurrentStreak = 0;
            let highestLongestStreak = 0;


            for (const habit of habits) {

                const habitTotal =
                    await getTotalCompletions(
                        habit.id
                    );

                const habitCurrentStreak =
                    await getCurrentStreak(
                        habit.id
                    );

                const habitLongestStreak =
                    await getLongestStreak(
                        habit.id
                    );


                total += habitTotal;


                if (
                    habitCurrentStreak >
                    highestCurrentStreak
                ) {
                    highestCurrentStreak =
                        habitCurrentStreak;
                }


                if (
                    habitLongestStreak >
                    highestLongestStreak
                ) {
                    highestLongestStreak =
                        habitLongestStreak;
                }
            }


            setTotalCompletions(total);

            setCurrentStreak(
                highestCurrentStreak
            );

            setLongestStreak(
                highestLongestStreak
            );

        } catch (error) {

            console.error(
                "Unable to load achievements:",
                error
            );

        } finally {

            setLoading(false);

        }
    }


    if (loading) {

        return (
            <div className="achievements-page">

                <h1>
                    Achievements
                </h1>

                <p>
                    Loading your achievements...
                </p>

            </div>
        );
    }


    return (
        <div className="achievements-page">

            <h1>
                Achievements
            </h1>

            <p>
                Keep building consistency and unlock
                new achievements.
            </p>


            <div className="achievement-stats">

                <div className="achievement-card">

                    <div className="achievement-icon">
                        🏅
                    </div>

                    <h3>
                        Total Completions
                    </h3>

                    <p>
                        {totalCompletions}
                    </p>

                </div>


                <div className="achievement-card">

                    <div className="achievement-icon">
                        🔥
                    </div>

                    <h3>
                        Current Streak
                    </h3>

                    <p>
                        {currentStreak} days
                    </p>

                </div>


                <div className="achievement-card">

                    <div className="achievement-icon">
                        🏆
                    </div>

                    <h3>
                        Longest Streak
                    </h3>

                    <p>
                        {longestStreak} days
                    </p>

                </div>

            </div>


            <div className="achievement-badges">

                <h2>
                    Milestones
                </h2>


                <div className="badge-list">


                    {/* First Step */}

                    <div
                        className={
                            totalCompletions >= 1
                                ? "badge unlocked"
                                : "badge locked"
                        }
                    >

                        <span>
                            🌱
                        </span>

                        <div>

                            <h3>
                                First Step
                            </h3>

                            <p>
                                Complete your first habit.
                            </p>

                        </div>

                    </div>


                    {/* 3-Day Streak */}

                    <div
                        className={
                            currentStreak >= 3
                                ? "badge unlocked"
                                : "badge locked"
                        }
                    >

                        <span>
                            🔥
                        </span>

                        <div>

                            <h3>
                                3-Day Streak
                            </h3>

                            <p>
                                Maintain a habit for 3
                                consecutive days.
                            </p>

                        </div>

                    </div>


                    {/* 10 Completions */}

                    <div
                        className={
                            totalCompletions >= 10
                                ? "badge unlocked"
                                : "badge locked"
                        }
                    >

                        <span>
                            ⭐
                        </span>

                        <div>

                            <h3>
                                10 Completions
                            </h3>

                            <p>
                                Complete your habits
                                10 times.
                            </p>

                        </div>

                    </div>


                    {/* 7-Day Streak */}

                    <div
                        className={
                            longestStreak >= 7
                                ? "badge unlocked"
                                : "badge locked"
                        }
                    >

                        <span>
                            🏆
                        </span>

                        <div>

                            <h3>
                                7-Day Streak
                            </h3>

                            <p>
                                Reach a 7-day streak.
                            </p>

                        </div>

                    </div>


                </div>

            </div>

        </div>
    );
}


export default Achievements;