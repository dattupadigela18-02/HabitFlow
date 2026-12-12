import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="navbar-brand">
                HabitFlow
            </div>

            <div className="navbar-links">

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
    );
}

export default Navbar;