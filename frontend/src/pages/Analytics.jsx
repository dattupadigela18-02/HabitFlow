import { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import { getHabits } from "../services/habitService";

import {
    getAllCompletions,
    getWeeklyCompletionCount,
    getMonthlyCompletionCount,
    getCompletionPercentage,
} from "../services/completionService";


function Analytics() {

    const [totalCompletions, setTotalCompletions] = useState(0);
    const [weeklyCompletions, setWeeklyCompletions] = useState(0);
    const [monthlyCompletions, setMonthlyCompletions] = useState(0);
    const [completionRate, setCompletionRate] = useState(0);

    const [weeklyData, setWeeklyData] = useState([]);
    const [monthlyData, setMonthlyData] = useState([]);


    useEffect(() => {
        loadAnalytics();
    }, []);


    async function loadAnalytics() {

        try {

            const habitData = await getHabits();

            const completions =
                await getAllCompletions();


            /*
             * =========================
             * TOTAL COMPLETIONS
             * =========================
             */

            const completedCompletions =
                completions.filter(
                    (completion) =>
                        completion.completed === true
                );

            setTotalCompletions(
                completedCompletions.length
            );


            /*
             * =========================
             * DATE INFORMATION
             * =========================
             */

            const today = new Date();

            const endDate =
                today
                    .toISOString()
                    .split("T")[0];


            /*
             * =========================
             * WEEKLY DATA
             * =========================
             */

            const weekStart =
                new Date(today);

            weekStart.setDate(
                today.getDate() - 6
            );

            const weekStartDate =
                weekStart
                    .toISOString()
                    .split("T")[0];


            const weeklyCount =
                await getWeeklyCompletionCount(
                    weekStartDate,
                    endDate
                );

            setWeeklyCompletions(
                weeklyCount
            );


            const daysOfWeek = [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ];


            const weeklyChartData =
                daysOfWeek.map(
                    (day) => ({
                        day,
                        completions: 0
                    })
                );


            completedCompletions.forEach(
                (completion) => {

                    const completionDate =
                        new Date(
                            completion.completionDate +
                            "T00:00:00"
                        );

                    if (
                        completionDate >=
                        weekStart &&
                        completionDate <=
                        today
                    ) {

                        const dayName =
                            daysOfWeek[
                                completionDate.getDay()
                                ];

                        const dayObject =
                            weeklyChartData.find(
                                (item) =>
                                    item.day ===
                                    dayName
                            );

                        if (dayObject) {
                            dayObject.completions++;
                        }
                    }
                }
            );


            /*
             * Reorder week to Monday -> Sunday
             */

            const mondayFirst =
                [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ].map(
                    (day) =>
                        weeklyChartData.find(
                            (item) =>
                                item.day === day
                        )
                );

            setWeeklyData(
                mondayFirst
            );


            /*
             * =========================
             * MONTHLY DATA
             * =========================
             */

            const monthStart =
                new Date(
                    today.getFullYear(),
                    today.getMonth(),
                    1
                );

            const monthStartDate =
                monthStart
                    .toISOString()
                    .split("T")[0];


            const monthlyCount =
                await getMonthlyCompletionCount(
                    monthStartDate,
                    endDate
                );

            setMonthlyCompletions(
                monthlyCount
            );


            const daysInMonth =
                new Date(
                    today.getFullYear(),
                    today.getMonth() + 1,
                    0
                ).getDate();


            const monthlyChartData =
                [];

            for (
                let day = 1;
                day <= daysInMonth;
                day++
            ) {

                monthlyChartData.push({
                    day: String(day),
                    completions: 0
                });
            }


            completedCompletions.forEach(
                (completion) => {

                    const completionDate =
                        new Date(
                            completion.completionDate +
                            "T00:00:00"
                        );

                    if (
                        completionDate >=
                        monthStart &&
                        completionDate <=
                        today
                    ) {

                        const day =
                            completionDate.getDate();

                        monthlyChartData[
                        day - 1
                            ].completions++;
                    }
                }
            );


            setMonthlyData(
                monthlyChartData
            );


            /*
             * =========================
             * COMPLETION RATE
             * =========================
             */

            if (habitData.length > 0) {

                let totalPercentage = 0;

                for (
                    const habit of habitData
                    ) {

                    const percentage =
                        await getCompletionPercentage(
                            habit.id,
                            habit.startDate,
                            endDate
                        );

                    totalPercentage +=
                        percentage;
                }


                const averagePercentage =
                    totalPercentage /
                    habitData.length;


                setCompletionRate(
                    averagePercentage
                );

            } else {

                setCompletionRate(0);

            }

        } catch (error) {

            console.error(
                "Unable to load analytics:",
                error
            );
        }
    }


    return (
        <div className="analytics-page">

            <h1>Analytics</h1>

            <p>
                Analyze your habit performance
                and consistency.
            </p>


            {/* =========================
                STATISTICS
            ========================= */}

            <div className="analytics-cards">

                <div className="analytics-card">

                    <h3>
                        Total Completions
                    </h3>

                    <p>
                        {totalCompletions}
                    </p>

                </div>


                <div className="analytics-card">

                    <h3>
                        Weekly Completions
                    </h3>

                    <p>
                        {weeklyCompletions}
                    </p>

                </div>


                <div className="analytics-card">

                    <h3>
                        Monthly Completions
                    </h3>

                    <p>
                        {monthlyCompletions}
                    </p>

                </div>


                <div className="analytics-card">

                    <h3>
                        Completion Rate
                    </h3>

                    <p>
                        {Number(
                            completionRate
                        ).toFixed(1)}
                        %
                    </p>

                </div>

            </div>


            {/* =========================
                WEEKLY PROGRESS
            ========================= */}

            <div className="analytics-chart-card">

                <h2>
                    Weekly Progress
                </h2>

                <ResponsiveContainer
                    width="100%"
                    height={300}
                >

                    <BarChart
                        data={weeklyData}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="day"
                        />

                        <YAxis
                            allowDecimals={false}
                        />

                        <Tooltip />

                        <Bar
                            dataKey="completions"
                            fill="#4f46e5"
                            radius={[
                                6,
                                6,
                                0,
                                0
                            ]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>


            {/* =========================
                MONTHLY PROGRESS
            ========================= */}

            <div className="analytics-chart-card">

                <h2>
                    Monthly Progress
                </h2>

                <ResponsiveContainer
                    width="100%"
                    height={300}
                >

                    <BarChart
                        data={monthlyData}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="day"
                        />

                        <YAxis
                            allowDecimals={false}
                        />

                        <Tooltip />

                        <Bar
                            dataKey="completions"
                            fill="#4f46e5"
                            radius={[
                                6,
                                6,
                                0,
                                0
                            ]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </div>
    );
}

export default Analytics;