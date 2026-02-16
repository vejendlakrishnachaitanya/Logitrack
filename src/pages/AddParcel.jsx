import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AddParcel() {
    const [parcel, setParcel] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) =>
        setParcel({ ...parcel, [e.target.name]: e.target.value });

    const submit = async () => {
        await API.post("/parcels", parcel);
        navigate("/admin");
    };

    return (
        <div className="card">
            {/* Return button */}
            <button
                className="btn-secondary"
                onClick={() => navigate("/admin")}
                style={{ marginBottom: "15px" }}
            >
                ← Return to Dashboard
            </button>

            <h2>Add Parcel</h2>

            <input
                name="trackingNumber"
                placeholder="Tracking"
                onChange={handleChange}
            />
            <input
                name="receiverName"
                placeholder="Receiver"
                onChange={handleChange}
            />
            <input
                name="deliveryAddress"
                placeholder="Address"
                onChange={handleChange}
            />
            <input
                name="status"
                placeholder="Status"
                onChange={handleChange}
            />

            <button className="btn-success" onClick={submit}>
                Save
            </button>
        </div>
    );
}

export default AddParcel;
