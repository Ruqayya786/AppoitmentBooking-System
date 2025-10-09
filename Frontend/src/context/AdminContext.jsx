import React, { createContext, useState } from "react";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [aToken, setAToken] = useState(null);
  const [dashData, setDashData] = useState({
    doctors: 0,
    appointments: 0,
    revenue: 0,
  });

  // Fake function for now (later you can call API)
  const getDashData = () => {
    setDashData({
      doctors: 12,
      appointments: 34,
      revenue: 5600,
    });
  };

  return (
    <AdminContext.Provider value={{ aToken, setAToken, dashData, getDashData }}>
      {children}
    </AdminContext.Provider>
  );
};
