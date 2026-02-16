import React, { useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function DriverDashboard() {
    const [driverId, setDriverId] = useState("");
    const [parcels, setParcels] = useState([]);

    const loadParcels = async () => {
        try {
            const res = await API.get(`/parcels/driver/${driverId}`);
            setParcels(res.data);
        } catch (err) {
            alert("Driver not found or no parcels assigned");
        }
    };

    const updateStatus = async (parcelId, status) => {
        try {
            await API.put(`/parcels/${parcelId}/status?status=${status}`);
            loadParcels();
        } catch (err) {
            alert("Failed to update status");
        }
    };

    return (
        <>
            <Navbar />

            <div className="page">
                <h2>Driver Dashboard</h2>

                <div className="card">
                    <input
                        placeholder="Enter Driver ID"
                        value={driverId}
                        onChange={(e) => setDriverId(e.target.value)}
                    />
                    <button className="btn-primary" onClick={loadParcels}>
                        Load My Parcels
                    </button>
                </div>

                <div className="card">
                    <table>
                        <thead>
                        <tr>
                            <th>Tracking</th>
                            <th>Receiver</th>
                            <th>Status</th>
                            <th>Update</th>
                        </tr>
                        </thead>
                        <tbody>
                        {parcels.map((p) => (
                            <tr key={p.id}>
                                <td>{p.trackingNumber}</td>
                                <td>{p.receiverName}</td>
                                <td>{p.status}</td>
                                <td>
                                    <select
                                        value={p.status}
                                        onChange={(e) =>
                                            updateStatus(p.id, e.target.value)
                                        }
                                    >
                                        <option value="ASSIGNED">ASSIGNED</option>
                                        <option value="PICKED_UP">PICKED UP</option>
                                        <option value="IN_TRANSIT">IN TRANSIT</option>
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

export default DriverDashboard;
