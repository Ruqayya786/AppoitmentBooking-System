import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";

const Dashboard = () => {
  const { aToken, dashData, getDashData } = useContext(AdminContext);

  useEffect(() => {
    if (aToken) getDashData();
  }, [aToken]);

  if (!dashData) {
    return <p className="m-5 text-gray-500">Loading dashboard...</p>;
  }

  return (
    <div className="m-5">
      <h2 className="text-2xl font-semibold mb-5 text-cyan-600">Admin Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Doctors</p>
          <h3 className="text-3xl font-bold text-cyan-600">{dashData?.doctors ?? 0}</h3>
        </div>
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Appointments</p>
          <h3 className="text-3xl font-bold text-cyan-600">{dashData?.appointments ?? 0}</h3>
        </div>
        <div className="bg-white shadow-md p-5 rounded-xl">
          <p className="text-gray-500">Revenue</p>
          <h3 className="text-3xl font-bold text-cyan-600">${dashData?.revenue ?? 0}</h3>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
