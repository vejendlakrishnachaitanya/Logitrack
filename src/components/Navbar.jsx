import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const role = localStorage.getItem("role");

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="navbar">
            <h2 className="logo">Logitrack</h2>

            <div className="nav-links">
                {role === "ADMIN" && <Link to="/admin">Dashboard</Link>}
                {role === "DRIVER" && <Link to="/driver">Dashboard</Link>}
                {role === "MANAGER" && <Link to="/manager">Dashboard</Link>}
                {role === "USER" && <Link to="/track">Track Parcel</Link>}

                <Link to="/settings">Settings</Link>

                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Navbar;