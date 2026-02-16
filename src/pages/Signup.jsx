import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Signup() {
    const navigate = useNavigate();

    const [data, setData] = useState({
        username: "",
        password: "",
        role: "USER"
    });

    const signup = async () => {
        try {
            await API.post("/auth/signup", data);
            alert("Registration successful. Please login.");
            navigate("/");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h2>Sign Up</h2>

            <input
                type="text"
                placeholder="Username"
                value={data.username}
                onChange={(e) =>
                    setData({ ...data, username: e.target.value })
                }
            />
            <br /><br />

            <input
                type="password"
                placeholder="Password"
                value={data.password}
                onChange={(e) =>
                    setData({ ...data, password: e.target.value })
                }
            />
            <br /><br />

            <select
                value={data.role}
                onChange={(e) =>
                    setData({ ...data, role: e.target.value })
                }
            >
                <option value="USER">Sign up as User</option>
                <option value="DRIVER">Sign up as Driver</option>
            </select>
            <br /><br />

            <button onClick={signup}>Sign Up</button>
            <br /><br />

            <button onClick={() => navigate("/")}>
                Back to Login
            </button>
        </div>
    );
}

export default Signup;
