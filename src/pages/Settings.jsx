import React, { useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Settings() {
    const navigate = useNavigate();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const updatePassword = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!oldPassword || !newPassword) {
                return alert("Please fill all fields");
            }

            await API.put(
                "/auth/update-password",
                {
                    oldPassword: oldPassword,
                    newPassword: newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Password updated successfully");
            setOldPassword("");
            setNewPassword("");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to update password"
            );
        }
    };

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2>Settings</h2>

                <div className="card">
                    <h3>Change Password</h3>

                    <input
                        type="password"
                        placeholder="Old Password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />

                    <button onClick={updatePassword}>
                        Update Password
                    </button>
                </div>

                <div className="card">
                    <button onClick={logout}>Logout</button>
                </div>
            </div>
        </>
    );
}

export default Settings;
