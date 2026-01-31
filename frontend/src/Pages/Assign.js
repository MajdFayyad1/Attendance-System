import axios from "axios";
import React from "react";
import { useState , useEffect } from "react";

const Assign = () =>{

    const [courses,setCourses] = useState([]);
    const [instructors,setInstructors] = useState([]);
    const [ID,setID] = useState();
    const [Name,setName] = useState('');
    const [INS_ID,setINS_ID] = useState();

    const displayCourses = async () =>{
        try{
            const res = await axios.get(`http://localhost:5000/display3`);
            if(res.data.success){
                setCourses(res.data.data);
            }
        }catch(err){
        console.log("Error in fetching courses!");
        }
    }

    const displayInstructors = async () =>{
        try{
            const res = await axios.get(`http://localhost:5000/display2`);
            if(res.data.success)
                setInstructors(res.data.data);
        }catch(err){
            console.log("Error in fetching instructors!");
        }
    }

    useEffect(()=>{
        displayCourses();
        displayInstructors();
    },[]);

    const handleSubmit = async (e) =>{
        e.preventDefault();
    try{
        const res = await axios.post("http://localhost:5000/addCourse",{ID,Name,INS_ID});
        alert(res.data);
    }catch(err){
        console.log(err);
        alert('Error in adding course!');
    }
    }

    const handleRemove = async (id) => {
  try {
    const res = await axios.delete(`http://localhost:5000/deleteCourse/${id}`);
    alert(res.data);
    // Refresh the courses list
    displayCourses();
  } catch (err) {
    console.log(err);
    alert("Error in removing course!");
  }
};



    return(
<div className="min-h-screen flex flex-col justify-center items-center p-6">
  <h2 className="text-2xl font-bold mb-8">Course Assignment</h2>

  {/* Tables */}
  <div className="flex flex-wrap justify-center gap-10 mb-10">
    {/* Instructors Table */}
    <div className=" shadow-lg rounded-xl p-6 w-80 text-center">
      <h3 className="text-lg font-semibold mb-4">Instructors</h3>
      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Username</th>
          </tr>
        </thead>
        <tbody>
          {instructors.map((instructor) => (
            <tr key={instructor.ID} className="hover:bg-gray-50">
              <td className="border p-2">{instructor.ID}</td>
              <td className="border p-2">{instructor.Name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Courses Table */}
    <div className=" shadow-lg rounded-xl p-6 w-80 text-center">
      <h3 className="text-lg font-semibold mb-4">Courses</h3>
  <table className="w-full border border-gray-300">
    <thead>
      <tr className="bg-gray-200">
        <th className="border p-2">ID</th>
        <th className="border p-2">Name</th>
        <th className="border p-2">Action</th> {/* New column */}
      </tr>
    </thead>
    <tbody>
      {courses.map((course) => (
        <tr key={course.CourseID} className="hover:bg-gray-50">
          <td className="border p-2">{course.CourseID}</td>
          <td className="border p-2">{course.CourseName}</td>
          <td className="border p-2">
            <button
              onClick={() => handleRemove(course.CourseID)}
              className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
            >
              Remove
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
    </div>
  </div>

  {/* Add Course Form */}
  <div className=" shadow-lg rounded-xl p-6 w-96 text-center">
    <h3 className="text-lg font-semibold mb-6">Add Course</h3>

    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center gap-4"
    >
      <input
        type="number"
        placeholder="Course ID"
        value={ID}
        onChange={(e) => setID(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="text"
        placeholder="Course Name"
        value={Name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <select
        value={INS_ID}
        onChange={(e) => setINS_ID(e.target.value)}
        required
        className="w-full border rounded-lg p-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
        <option value="">Select Instructor</option>
        {instructors.map((instructor) => (
            <option key={instructor.ID} value={instructor.ID}>
            {instructor.Name} (ID: {instructor.ID})
            </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add Course
      </button>
    </form>
  </div>
</div>


    );
}
export default Assign