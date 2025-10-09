import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ role }) => {
  return (
    <div className="w-64 bg-white shadow-md min-h-screen p-5">
      <h2 className="text-lg font-semibold text-cyan-600 mb-5">
        {role === "admin" ? "Admin Menu" : "Doctor Menu"}
      </h2>
      <ul className="space-y-3">
        {role === "admin" ? (
          <>
            <li><Link to="/admin-dashboard" className="hover:text-cyan-600">Dashboard</Link></li>
            <li><Link to="/all-appointments" className="hover:text-cyan-600">All Appointments</Link></li>
            <li><Link to="/add-doctor" className="hover:text-cyan-600">Add Doctor</Link></li>
            <li><Link to="/doctor-list" className="hover:text-cyan-600">Doctors List</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/doctor-dashboard" className="hover:text-cyan-600">Dashboard</Link></li>
            <li><Link to="/doctor-appointments" className="hover:text-cyan-600">My Appointments</Link></li>
            <li><Link to="/doctor-profile" className="hover:text-cyan-600">Profile</Link></li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
