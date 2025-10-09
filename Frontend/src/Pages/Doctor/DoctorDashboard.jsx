import React from "react";

const DoctorDashboard = () => {
  return (
    <div className="m-5">
      <h2 className="text-2xl font-semibold text-cyan-600">Doctor Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Upcoming Appointments</p>
          <h3 className="text-3xl font-bold text-cyan-600">5</h3>
        </div>
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Completed</p>
          <h3 className="text-3xl font-bold text-green-600">12</h3>
        </div>
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Cancelled</p>
          <h3 className="text-3xl font-bold text-red-600">2</h3>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
