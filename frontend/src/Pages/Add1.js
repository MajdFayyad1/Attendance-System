import axios from "axios";
import React from "react";
import { useState } from "react";

const Add1 = () =>{

    const [ID,setID] = useState();
    const [Name,setName] = useState('');
    const [Password,setPassword] = useState('');
    const [Role,setRole] = useState();

    const handleSubmit = async (e) =>{
        e.preventDefault();

    try{
        const res = await axios.post("http://localhost:5000/addINS",{ID,Name,Password,Role});
        alert(res.data);
    }catch(err){
        console.log(err);
        alert('Error in adding instructor!');
    }
    }

    return(
    <div className="min-h-screen flex justify-center items-center">
  <div className="shadow-lg rounded-xl p-6 w-96 text-center">
    <h3 className="text-lg font-semibold mb-6">Add Instructor</h3>

    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center gap-4"
    >
      <input
        type="number"
        placeholder="ID"
        value={ID}
        onChange={(e) => setID(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="text"
        placeholder="Instructor Name"
        value={Name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="password"
        placeholder="Password"
        value={Password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="number"
        placeholder="Role ID"
        value={Role}
        onChange={(e) => setRole(e.target.value)}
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
export default Add1