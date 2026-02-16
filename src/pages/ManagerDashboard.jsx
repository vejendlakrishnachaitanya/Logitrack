import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function ManagerDashboard() {
    const [drivers, setDrivers] = useState([]);
    const [parcels, setParcels] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const driverRes = await API.get("/drivers");
            const parcelRes = await API.get("/parcels");

            setDrivers(driverRes.data);
            setParcels(parcelRes.data);
        } catch (err) {
            alert("Failed to load data");
        }
    };

    const updateStatus = async (parcelId, status) => {
        try {
            await API.put(
                `/parcels/${parcelId}/status?status=${status}`
            );
            loadData();
        } catch (err) {
            alert("Failed to update status");
        }
    };

    return (
        <>
            <Navbar />

            <div className="page">
                <h2>Manager Dashboard</h2>

                {/* DRIVER STATUS SECTION */}
                <div className="card">
                    <h3>Driver Status</h3>
                    <table>
                        <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Status</th>
                            <th>Current Location</th>
                        </tr>
                        </thead>
                        <tbody>
                        {drivers.map((d) => (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.email}</td>
                                <td>{d.phoneNumber}</td>
                                <td>{d.status || "ACTIVE"}</td>
                                <td>{d.currentLocation || "N/A"}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* PARCEL STATUS SECTION */}
                <div className="card">
                    <h3>Parcel Status</h3>
                    <table>
                        <thead>
                        <tr>
                            <th>Tracking</th>
                            <th>Sender</th>
                            <th>Receiver</th>
                            <th>Status</th>
                            <th>Driver</th>
                            <th>Update Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        {parcels.map((p) => (
                            <tr key={p.id}>
                                <td>{p.trackingNumber}</td>
                                <td>{p.senderName}</td>
                                <td>{p.receiverName}</td>
                                <td>{p.status}</td>
                                <td>{p.driver?.name || "Unassigned"}</td>
                                <td>
                                    <select
                                        value={p.status}
                                        onChange={(e) =>
                                            updateStatus(p.id, e.target.value)
                                        }
                                    >
                                        <option value="ASSIGNED">ASSIGNED</option>
                                        <option value="PICKED_UP">PICKED_UP</option>
                                        <option value="IN_TRANSIT">IN_TRANSIT</option>
                                        <option value="DELIVERED">DELIVERED</option>
                                    </select>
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

export default ManagerDashboard;
