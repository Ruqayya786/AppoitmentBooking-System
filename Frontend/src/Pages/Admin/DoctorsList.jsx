import React, { useContext } from "react";
import { AdminContext } from "../../context/AdminContext";

const DoctorsList = () => {
  const { doctors, changeAvailability } = useContext(AdminContext);

  return (
    <div className="m-5">
      <h2 className="text-2xl font-semibold mb-5 text-cyan-600">Doctors List</h2>
      <div className="bg-white shadow-md rounded-lg p-5">
        <table className="w-full text-left border">
          <thead className="bg-cyan-100">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Speciality</th>
              <th className="p-3 border">Availability</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doc) => (
              <tr key={doc._id} className="border">
                <td className="p-3">{doc.name}</td>
                <td className="p-3">{doc.speciality}</td>
                <td className="p-3">
                  <button
                    onClick={() => changeAvailability(doc._id)}
                    className={`px-4 py-1 rounded-full text-white ${
                      doc.available ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {doc.available ? "Available" : "Unavailable"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorsList;
