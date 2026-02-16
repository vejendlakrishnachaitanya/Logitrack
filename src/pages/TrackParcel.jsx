import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function TrackParcel() {
    const [tracking, setTracking] = useState("");
    const [parcel, setParcel] = useState(null);
    const navigate = useNavigate();

    const search = async () => {
        const res = await API.get("/parcels");
        const found = res.data.find(
            (p) => p.trackingNumber === tracking
        );
        setParcel(found || null);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    const getStatusColor = (status) => {
        if (!status) return "#6c757d";
        if (status.toLowerCase().includes("delivered")) return "#28a745";
        if (status.toLowerCase().includes("transit")) return "#ffc107";
        if (status.toLowerCase().includes("pending")) return "#dc3545";
        return "#6c757d";
    };

    return (
        <div>
            {/* Navbar */}
            <div className="navbar">
                <h2>Logitrack</h2>
                <button onClick={logout}>Logout</button>
            </div>

            <div className="container">
                <h2>Track Parcel</h2>

                {/* Search Card */}
                <div className="card">
                    <input
                        placeholder="Enter Tracking Number"
                        value={tracking}
                        onChange={(e) => setTracking(e.target.value)}
                    />
                    <button className="btn-primary" onClick={search}>
                        Track
                    </button>
                </div>

                {/* Parcel Details */}
                {parcel && (
                    <div className="parcel-card">
                        <div className="parcel-header">
                            <h3>{parcel.trackingNumber}</h3>
                            <span
                                className="status-badge"
                                style={{
                                    backgroundColor: getStatusColor(parcel.status),
                                }}
                            >
                                {parcel.status}
                            </span>
                        </div>

                        <div className="parcel-details">
                            <div className="detail">
                                <span className="label">Receiver</span>
                                <span>{parcel.receiverName}</span>
                            </div>

                            <div className="detail">
                                <span className="label">Delivery Address</span>
                                <span>{parcel.deliveryAddress}</span>
                            </div>
                        </div>

                        <div className="driver-section">
                            <h4>Driver Information</h4>
                            {parcel.driver ? (
                                <>
                                    <p><strong>Name:</strong> {parcel.driver.name}</p>
                                    <p><strong>Phone:</strong> {parcel.driver.phoneNumber}</p>
                                </>
                            ) : (
                                <p>No driver assigned yet</p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default TrackParcel;
