import "./App.css";

import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import HabitDetails from "./pages/HabitDetails";
import Analytics from "./pages/Analytics";
import Achievements from "./pages/Achievements";

function App() {
    return (
        <BrowserRouter>

            <div className="app">

                <nav className="navbar">

                    <h2>HabitFlow</h2>

                    <div className="nav-links">

                        <Link to="/">
                            Dashboard
                        </Link>

                        <Link to="/habits">
                            My Habits
                        </Link>

                        <Link to="/analytics">
                            Analytics
                        </Link>

                        <Link to="/achievements">
                            Achievements
                        </Link>

                    </div>

                </nav>

                <main className="page-container">

                    <Routes>

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/habits"
                            element={<Habits />}
                        />

                        <Route
                            path="/habits/:id"
                            element={<HabitDetails />}
                        />

                        <Route
                            path="/analytics"
                            element={<Analytics />}
                        />

                        <Route
                            path="/achievements"
                            element={<Achievements />}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;