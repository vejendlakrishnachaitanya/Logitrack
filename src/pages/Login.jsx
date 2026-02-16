import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
    const navigate = useNavigate();

    const [data, setData] = useState({
        username: "",
        password: ""
    });

    const login = async () => {
        try {
            const res = await API.post("/auth/login", data);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            if (res.data.role === "ADMIN") {
                navigate("/admin");
            } else if (res.data.role === "DRIVER") {
                navigate("/driver");
            }  else if (res.data.role === "MANAGER") {
                navigate("/manager");
            }else {
                navigate("/track");
            }

        } catch (err) {
            alert("Invalid username or password");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h2>Login</h2>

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

            <button onClick={login}>Login</button>
            <br /><br />

            <p>Don't have an account?</p>

            <button onClick={() => navigate("/signup")}>
                Sign Up
            </button>
        </div>
    );
}

export default Login;
