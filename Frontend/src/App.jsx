import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

// Public Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Doctors from "./Pages/Doctors";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

// Admin + Doctor Login
import DoctorAdminLogin from "./Pages/DoctorAdminLogin";

// Admin Pages
import Dashboard from "./Pages/Admin/Dashboard";
import AddDoctor from "./Pages/Admin/AddDoctor";
import DoctorsList from "./Pages/Admin/DoctorsList";
import AllAppointments from "./Pages/Admin/AllAppointments";

// Doctor Pages
import DoctorDashboard from "./Pages/Doctor/DoctorDashboard";
import DoctorProfile from "./Pages/Doctor/DoctorProfile";
import DoctorAppointments from "./Pages/Doctor/DoctorAppointments";

// Dashboard Layout (Wrapper with Sidebar + Outlet)
const DashboardLayout = ({ role }) => {
  return (
    <div className="flex">
      <Sidebar role={role || "admin"} />
      <div className="flex-1 p-4">
        <Outlet /> {/* yahan nested routes render honge */}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="mx-4 sm:mx-[8%]">
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin & Doctor Login */}
        <Route path="/auth" element={<DoctorAdminLogin />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout role="admin" />}>
          {/* Admin Routes */}
          <Route path="admin-dashboard" element={<Dashboard />} />
          <Route path="add-doctor" element={<AddDoctor />} />
          <Route path="doctor-list" element={<DoctorsList />} />
          <Route path="all-appointments" element={<AllAppointments />} />

          {/* Doctor Routes */}
          <Route path="doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="doctor-profile" element={<DoctorProfile />} />
          <Route path="doctor-appointments" element={<DoctorAppointments />} />
        </Route>
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
