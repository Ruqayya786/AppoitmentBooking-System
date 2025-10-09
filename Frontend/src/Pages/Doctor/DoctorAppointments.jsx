import React from "react";

const DoctorAppointments = () => {
  const dummyAppointments = [
    { id: 1, patient: "Ali Khan", date: "06 Oct 2025", time: "10:00 AM", status: "Pending" },
    { id: 2, patient: "Sara Ahmed", date: "07 Oct 2025", time: "2:00 PM", status: "Completed" },
  ];

  return (
    <div className="m-5">
      <h2 className="text-2xl font-semibold text-cyan-600">My Appointments</h2>
      <div className="bg-white shadow-md rounded-lg mt-5">
        <table className="w-full text-left border">
          <thead className="bg-cyan-100">
            <tr>
              <th className="p-3 border">Patient</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Time</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {dummyAppointments.map((app) => (
              <tr key={app.id}>
                <td className="p-3 border">{app.patient}</td>
                <td className="p-3 border">{app.date}</td>
                <td className="p-3 border">{app.time}</td>
                <td
                  className={`p-3 border font-medium ${
                    app.status === "Completed" ? "text-green-600" : "text-yellow-600"
                  }`}
                >
                  {app.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorAppointments;
