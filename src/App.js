import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import TrackParcel from "./pages/TrackParcel";
import Settings from "./pages/Settings";
import AddDriver from "./pages/AddDriver";
import AddParcel from "./pages/AddParcel";
import ManagerDashboard from "./pages/ManagerDashboard";



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/driver" element={<DriverDashboard />} />
                <Route path="/track" element={<TrackParcel />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/add-driver" element={<AddDriver />} />
                <Route path="/add-parcel" element={<AddParcel />} />
                <Route path="/manager" element={<ManagerDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
