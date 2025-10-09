import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, SetDocImg] = useState(false);
  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [password, SetPassword] = useState("");
  const [experience, SetExperience] = useState("1 Year");
  const [fees, SetFees] = useState("");
  const [about, SetAbout] = useState("");
  const [speciality, SetSpeciality] = useState("General physician");
  const [degree, SetDegree] = useState("");
  const [address1, SetAddress1] = useState("");
  const [address2, SetAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error("Image Not Selected");
      }

      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        SetDocImg(false);
        SetName("");
        SetEmail("");
        SetPassword("");
        SetFees("");
        SetAbout("");
        SetDegree("");
        SetAddress1("");
        SetAddress2("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="m-5 w-full px-6 py-4 space-y-6"
    >
      <p className="mb-3 text-lg font-medium">Add Doctor</p>

      {/* Upload Image */}
      <div className="flex items-center gap-4 text-gray-600">
        <label htmlFor="doc-img">
          <img
            className="w-16 h-16 object-cover bg-gray-100 rounded-full cursor-pointer"
            src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
            alt=""
          />
        </label>
        <input
          onChange={(e) => SetDocImg(e.target.files[0])}
          type="file"
          id="doc-img"
          hidden
        />
        <p>Upload doctor picture</p>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-gray-700">
        <div>
          <p>Doctor Name</p>
          <input
            onChange={(e) => SetName(e.target.value)}
            value={name}
            className="border rounded px-3 py-2 w-full"
            type="text"
            placeholder="Name"
            required
          />
        </div>

        <div>
          <p>Doctor Email</p>
          <input
            onChange={(e) => SetEmail(e.target.value)}
            value={email}
            className="border rounded px-3 py-2 w-full"
            type="email"
            placeholder="Email"
            required
          />
        </div>

        <div>
          <p>Doctor Password</p>
          <input
            onChange={(e) => SetPassword(e.target.value)}
            value={password}
            className="border rounded px-3 py-2 w-full"
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <div>
          <p>Experience</p>
          <select
            onChange={(e) => SetExperience(e.target.value)}
            value={experience}
            className="border rounded px-3 py-2 w-full"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={`${i + 1} Year`}>
                {i + 1} Year
              </option>
            ))}
          </select>
        </div>

        <div>
          <p>Fees</p>
          <input
            onChange={(e) => SetFees(e.target.value)}
            value={fees}
            className="border rounded px-3 py-2 w-full"
            type="number"
            placeholder="Fees"
            required
          />
        </div>

        <div>
          <p>Speciality</p>
          <select
            onChange={(e) => SetSpeciality(e.target.value)}
            value={speciality}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="General physician">General physician</option>
            <option value="Gynecologist">Gynecologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Pediatricians">Pediatricians</option>
            <option value="Neurologist">Neurologist</option>
            <option value="Gastroenterologist">Gastroenterologist</option>
          </select>
        </div>

        <div>
          <p>Education</p>
          <input
            onChange={(e) => SetDegree(e.target.value)}
            value={degree}
            className="border rounded px-3 py-2 w-full"
            type="text"
            placeholder="Education"
            required
          />
        </div>

        <div>
          <p>Address</p>
          <input
            onChange={(e) => SetAddress1(e.target.value)}
            value={address1}
            className="border rounded px-3 py-2 w-full mb-2"
            type="text"
            placeholder="Address 1"
            required
          />
          <input
            onChange={(e) => SetAddress2(e.target.value)}
            value={address2}
            className="border rounded px-3 py-2 w-full"
            type="text"
            placeholder="Address 2"
            required
          />
        </div>
      </div>

      {/* About Doctor */}
      <div>
        <p>About Doctor</p>
        <textarea
          onChange={(e) => SetAbout(e.target.value)}
          value={about}
          className="w-full px-4 pt-2 border rounded"
          placeholder="Write about doctor"
          rows={4}
          required
        />
      </div>

      {/* Submit Button Right Aligned */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-400 
                     hover:opacity-90 transition font-medium 
                     px-6 py-2 text-white rounded-lg shadow-md"
        >
          Add Doctor
        </button>
      </div>
    </form>
  );
};

export default AddDoctor;
