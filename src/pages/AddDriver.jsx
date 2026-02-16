import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
function AddDriver() {
    const [driver, setDriver] = useState({ name: "", email: "", phoneNumber: "" });
    const navigate = useNavigate();

    const submit = async () => {
        await API.post("/drivers", driver);
        alert("Driver added");
        setDriver({ name: "", email: "", phoneNumber: "" });
    };

    return (
        <div className="container">
            {/* Return to Dashboard Button */}
            <button
                onClick={() => navigate("/admin")}
                style={{ marginBottom: "15px" }}
            >
                ← Return to Dashboard
            </button>

            <div className="card">
                <h2>Add Driver</h2>
                <input
                    placeholder="Name"
                    value={driver.name}
                    onChange={(e) => setDriver({ ...driver, name: e.target.value })}
                />
                <input
                    placeholder="Email"
                    value={driver.email}
                    onChange={(e) => setDriver({ ...driver, email: e.target.value })}
                />
                <input
                    placeholder="Phone"
                    value={driver.phoneNumber}
                    onChange={(e) =>
                        setDriver({ ...driver, phoneNumber: e.target.value })
                    }
                />
                <button className="btn-primary" onClick={submit}>
                    Add Driver
                </button>
            </div>
        </div>
    );
}

export default AddDriver;
