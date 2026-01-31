import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

function Instructor() {
  const [instructor, setInstructor] = useState(null);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  

  const navigate = useNavigate();

  const handleLogout = async () => {
  try {
    const res = await axios.post("http://localhost:5000/logout", {}, { withCredentials: true });
    alert(res.data); 
    window.location.href = "/login"; 
  } catch (err) {
    console.error(err);
    alert("Logout failed");
  }
};

  useEffect(() => {
    axios
      .get("http://localhost:5000/me", { withCredentials: true })
      .then(res => {
        console.log("ME RESPONSE:", res.data);
        setInstructor(res.data);
      })
      .catch(err => {
        console.log("ERROR FETCHING /me:", err);
        navigate("/login");
      });
  }, [navigate]);

  useEffect(() => {
    if (!instructor) return;

    axios
      .get(`http://localhost:5000/instructor-courses/${instructor.id}`)
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }, [instructor]);

const fetchStudents = async (courseId) => {
  try {
    const res = await fetch(`http://localhost:5000/course/${courseId}/students`);
    const data = await res.json();

    const studentsWithStatus = data.map(s => ({
      ...s,
      status: "Absent"
    }));

    setStudents(studentsWithStatus);
    setSelectedCourse(courseId);
  } catch (err) {
    console.error(err);
  }
};


const markAttendance = (recognizedStudents) => {
  setStudents(prevStudents =>
    prevStudents.map(student => {
      const present = recognizedStudents.includes(student.Name);

      return {
        ...student,
        status: present ? "Present" : "Absent",
      };
    })
  );
};


const takeAttendance = async (courseId) => {
  try {
    const response = await fetch("http://localhost:5001/takeAttendance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ courseId }),
    });

    const data = await response.json();

    if (data.success) {
      console.log("Recognized students:", data.students);

    if (data.success) {
      console.log("BACKEND RESPONSE:", data.students);
      markAttendance(data.students);
    }
    }
  } catch (err) {
    console.error(err);
    alert("Start attendance when the course time begins!");
  }
};

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Instructor Info */}
        {instructor &&( 
          <div className="lg:w-1/3 bg-gradient-to-br from-gray-500/40 to-indigo-600/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold mb-4">{instructor.name}</h2>
            <p className="text-lg mb-2"><span className="font-semibold">ID:</span> {instructor.id}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Password:</span> {instructor.password}</p>
            <p className="text-lg mb-2"><span className="font-semibold">Role:</span> {instructor.role}</p>
            <button className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
            onClick={handleLogout}> Logout </button>
          </div>
        )}

        {/* Instructor Courses */}
    <div className="flex-1 flex flex-col gap-6">

      {/* AVAILABLE COURSES */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg flex-1">

         
        <h2 className="text-xl font-semibold mb-4"> Courses I teach</h2>

          {courses.length > 0 ? (
          <div className="space-y-3">
            {courses.map(course => (
              <div
                key={course.CourseID}
                className="flex justify-between items-center bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition"
              >
                <span>{course.CourseName}</span>
                  <button
                      className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                      onClick={() => takeAttendance(course.CourseID)}
                  >
                      Start Attendance
                  </button>
                  <button
                      className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                      onClick={() => fetchStudents(course.CourseID)}
                  >
                      View Students
                  </button>
                </div>
              ))}
             </div>
        ) : (
          <p className="text-gray-300">No courses available</p>
        )}
      </div>
      {selectedCourse && (
  <table className="mt-4 w-full border">
    <thead>
      <tr className="bg-gray-200">
        <th className="border p-2">ID</th>
        <th className="border p-2">Name</th>
        <th className="border p-2">Status</th>
      </tr>
    </thead>
    <tbody>
      {students.length > 0 ? (
        students.map((s) => (
          <tr key={s.ID}>
            <td className="border p-2">{s.ID}</td>
            <td className="border p-2">{s.Name}</td>
            <td className="border p-2 font-semibold">
              {s.status === "Present" ? (
                <span className="text-green-600">Present</span>
              ) : (
                <span className="text-red-600">Absent</span>
              )}
            </td>
          </tr> 
        ))
      ) : (
        <tr>
          <td colSpan="3" className="text-center p-2">
            No students registered
          </td>
        </tr>
      )}
    </tbody>
  </table>
)}
    </div>
    </div>
    </div>
  );
}

export default Instructor;
