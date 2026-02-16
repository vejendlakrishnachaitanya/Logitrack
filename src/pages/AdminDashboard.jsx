import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const [drivers, setDrivers] = useState([]);
    const [parcels, setParcels] = useState([]);
    const [assignData, setAssignData] = useState({});
    const [manager, setManager] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const d = await API.get("/drivers");
            const p = await API.get("/parcels");

            setDrivers(Array.isArray(d.data) ? d.data : []);
            setParcels(Array.isArray(p.data) ? p.data : []);
        } catch (err) {
            alert("Failed to load data");
        }
    };

    // Create Manager
    const createManager = async () => {
        try {
            await API.post("/auth/create-manager", manager);
            alert("Manager created successfully");
            setManager({ username: "", password: "" });
        } catch (err) {
            alert("Error creating manager");
        }
    };

    // Assign driver
    const assignDriver = async (parcelId) => {
        const driverId = assignData[parcelId];
        if (!driverId) return alert("Select driver");

        await API.put(`/parcels/${parcelId}/assign-driver/${driverId}`);
        loadData();
    };

    // Delete driver
    const deleteDriver = async (id) => {
        if (window.confirm("Delete this driver?")) {
            await API.delete(`/drivers/${id}`);
            loadData();
        }
    };

    // Delete parcel
    const deleteParcel = async (id) => {
        if (window.confirm("Delete this parcel?")) {
            await API.delete(`/parcels/${id}`);
            loadData();
        }
    };

    return (
        <>
            <Navbar />

            <div className="page">
                <h2>Admin Dashboard</h2>

                {/* Quick Actions */}
                <div className="card">
                    <button onClick={() => navigate("/add-driver")}>
                        Add Driver
                    </button>
                    <button onClick={() => navigate("/add-parcel")}>
                        Add Parcel
                    </button>
                </div>

                {/* Create Manager */}
                <div className="card">
                    <h3>Create Manager</h3>

                    <input
                        type="text"
                        placeholder="Username"
                        value={manager.username}
                        onChange={(e) =>
                            setManager({
                                ...manager,
                                username: e.target.value
                            })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={manager.password}
                        onChange={(e) =>
                            setManager({
                                ...manager,
                                password: e.target.value
                            })
                        }
                    />

                    <button onClick={createManager}>
                        Create Manager
                    </button>
                </div>

                {/* Driver Management */}
                <div className="card">
                    <h3>Driver Management</h3>
                    <table>
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        {drivers.map((d) => (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.email}</td>
                                <td>{d.phoneNumber}</td>
                                <td>
                                    <button
                                        style={{ background: "#dc3545" }}
                                        onClick={() => deleteDriver(d.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* Parcel Management */}
                <div className="card">
                    <h3>Parcel Management</h3>
                    <table>
                        <thead>
                        <tr>
                            <th>Tracking</th>
                            <th>Receiver</th>
                            <th>Status</th>
                            <th>Driver</th>
                            <th>Assign</th>
                            <th>Delete</th>
                        </tr>
                        </thead>
                        <tbody>
                        {parcels.map((p) => (
                            <tr key={p.id}>
                                <td>{p.trackingNumber}</td>
                                <td>{p.receiverName}</td>
                                <td>{p.status}</td>
                                <td>{p.driver?.name || "Unassigned"}</td>
                                <td>
                                    <select
                                        onChange={(e) =>
                                            setAssignData({
                                                ...assignData,
                                                [p.id]: e.target.value
                                            })
                                        }
                                    >
                                        <option value="">
                                            {p.driver
                                                ? "Reassign Driver"
                                                : "Assign Driver"}
                                        </option>
                                        {drivers.map((d) => (
                                            <option
                                                key={d.id}
                                                value={d.id}
                                            >
                                                {d.name}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        onClick={() =>
                                            assignDriver(p.id)
                                        }
                                    >
                                        {p.driver
                                            ? "Reassign"
                                            : "Assign"}
                                    </button>
                                </td>
                                <td>
                                    <button
                                        style={{ background: "#dc3545" }}
                                        onClick={() =>
                                            deleteParcel(p.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

export default AdminDashboard;
