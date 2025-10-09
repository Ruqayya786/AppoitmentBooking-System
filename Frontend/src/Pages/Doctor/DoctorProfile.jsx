import React, { useState } from "react";

const DoctorProfile = () => {
  // Doctor data
  const [profile, setProfile] = useState({
    name: "Dr. Ali Khan",
    speciality: "Cardiologist",
    experience: "5 Years",
    email: "ali.khan@example.com",
  });

  // Edit mode toggle
  const [isEditing, setIsEditing] = useState(false);

  // Temporary state for edits
  const [tempProfile, setTempProfile] = useState({ ...profile });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempProfile({ ...tempProfile, [name]: value });
  };

  const handleSave = () => {
    setProfile(tempProfile); // save changes
    setIsEditing(false);
  };

  return (
    <div className="m-5">
      <h2 className="text-2xl font-semibold text-cyan-600">My Profile</h2>
      <div className="bg-white shadow-md p-5 rounded-xl mt-5">
        {isEditing ? (
          <>
            <div className="mb-3">
              <label className="block font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={tempProfile.name}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="mb-3">
              <label className="block font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={tempProfile.email}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="mb-3">
              <label className="block font-medium">Speciality</label>
              <input
                type="text"
                name="speciality"
                value={tempProfile.speciality}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="mb-3">
              <label className="block font-medium">Experience</label>
              <input
                type="text"
                name="experience"
                value={tempProfile.experience}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              <strong>Name:</strong> {profile.name}
            </p>
            <p>
              <strong>Email:</strong> {profile.email}
            </p>
            <p>
              <strong>Speciality:</strong> {profile.speciality}
            </p>
            <p>
              <strong>Experience:</strong> {profile.experience}
            </p>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 bg-cyan-600 text-white px-5 py-2 rounded-lg hover:bg-cyan-700"
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
