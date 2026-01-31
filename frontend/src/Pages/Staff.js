import { useState , useEffect } from "react";
import axios from "axios";

const Staff = () =>{

    const [students,setStudents] = useState([]);
    const [instructors,setInstructors] = useState([]);

    
        const displayStudents = async () =>{
            try{
                const res = await axios.get('http://localhost:5000/display1');
                if(res.data.success)
                    setStudents(res.data.data);
            }catch(err){
                console.log("Error in fetching students");
            }
        }

        const displayInstructors = async () =>{
            try{
                const res = await axios.get('http://localhost:5000/display2');
                if(res.data.success)
                    setInstructors(res.data.data);
            }catch(err){
                console.log("Error in fetching instructors");
            }
        }

    useEffect(()=>{
        displayStudents();
        displayInstructors();
    },[]);

    const handleRemove = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/delete/${id}`);
        window.location.reload(); // refresh the page
    } catch (err) {
        console.log(err);
    }
    };
        
    const handleRemove1 = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/delete1/${id}`);
        window.location.reload(); // refresh the page
    } catch (err) {
        console.log(err);
    }
    };
    
    

    return(
   <div className="min-h-screen p-6">
  <p className="text-3xl font-bold text-center mb-8">Manage Users</p>

  {/* Tables Container */}
  <div className="flex flex-col lg:flex-row gap-10 justify-center items-start">
    
    {/* Students Table */}
    <div className="flex-1">
      <p className="text-2xl font-bold text-center mb-4">Students Table</p>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 mx-auto">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">ID</th>
              <th className="border p-3">Username</th>
              <th className="border p-3">Password</th>
              <th className="border p-3">RoleID</th>
              <th className="border p-3">Image</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.ID} className="hover:bg-gray-50 h-32">
                <td className="border p-3 text-center">{student.ID}</td>
                <td className="border p-3 text-center">{student.Name}</td>
                <td className="border p-3 text-center">{student.password}</td>
                <td className="border p-3 text-center">{student.RoleID}</td>
                <td className="border p-3 text-center">
                  <img
                    src={`http://localhost:5000/${student.image}`}
                    alt={student.Name}
                    className="w-24 h-25 object-cover rounded-lg mx-auto"
                  />
                </td>
                <td className="border p-3 text-center">
                  <button
                    onClick={() => handleRemove(student.ID)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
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

    {/* Instructors Table */}
    <div className="flex-1">
      <p className="text-2xl font-bold text-center mb-4">Instructors Table</p>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 mx-auto">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">ID</th>
              <th className="border p-3">Username</th>
              <th className="border p-3">Password</th>
              <th className="border p-3">RoleID</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {instructors.map((instructor) => (
              <tr key={instructor.ID} className="hover:bg-gray-50 h-24">
                <td className="border p-3 text-center">{instructor.ID}</td>
                <td className="border p-3 text-center">{instructor.Name}</td>
                <td className="border p-3 text-center">{instructor.password}</td>
                <td className="border p-3 text-center">{instructor.RoleID}</td>
                <td className="border p-3 text-center">
                  <button
                    onClick={() => handleRemove1(instructor.ID)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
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

  </div>

  {/* Manage Users Buttons */}
  <div className="flex flex-col items-center gap-6 mt-10">
    <div className="flex flex-col sm:flex-row gap-4">
      <a
        href="/Add"
        className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition duration-300 text-center"
      >
        Add Student
      </a>

      <a
        href="/Add1"
        className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition duration-300 text-center"
      >
        Add Instructor
      </a>

      <a
        href="/Assign"
        className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition duration-300 text-center"
      >
        Add Course
      </a>
    </div>
  </div>
</div>

    );
}


export default Staff