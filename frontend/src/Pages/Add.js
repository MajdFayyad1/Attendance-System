import React from "react";
import { useState } from "react";
import axios from "axios";

const Add = () =>{

    const [ID,setID] = useState();
    const [Name,setName] = useState('');
    const [Password,setPassword] = useState('');
    const [Role,setRole] = useState();
    const [image,setImage] = useState(null);

const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("id", ID);
    formData.append("name", Name);
    formData.append("password", Password);
    formData.append("roleID", Role);
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/addST", formData);
      alert(res.data);
    } catch (err) {
      console.error(err);
      alert("Error in adding student!");
    }
};

    return(
<div className="min-h-screen flex justify-center items-center p-4">
  <div className="shadow-lg rounded-xl p-6 w-96 text-center">
    <h3 className="text-lg font-semibold mb-6">Add Student</h3>

    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center gap-4"
    >
      {/* ID */}
      <input
        type="number"
        placeholder="ID"
        value={ID}
        onChange={(e) => setID(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Name */}
      <input
        type="text"
        placeholder="Student Name"
        value={Name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Password */}
      <input
        type="password"
        placeholder="Password"
        value={Password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Role ID */}
      <input
        type="number"
        placeholder="Role ID"
        value={Role}
        onChange={(e) => setRole(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add
      </button>
    </form>
  </div>
</div>

    );
}
export default Add