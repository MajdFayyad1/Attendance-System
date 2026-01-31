import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

function Student() {
  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/me")
      .then(res => {
        setStudent(res.data);
        fetchCourses();
        fetchMyCourses(res.data.id);
      })
      .catch(() => navigate("/login"));
  }, []);

const fetchCourses = async () => {
  try {
    const res = await axios.get("http://localhost:5000/courses");
    console.log("Courses fetched:", res.data.data); // debug
    setCourses(res.data.data); // <-- use data property
  } catch (err) {
    console.error("Error fetching courses:", err);
  }
};


  const fetchMyCourses = async (studentID) => {
    const res = await axios.get(
      `http://localhost:5000/student-courses/${studentID}`
    );
    setMyCourses(res.data);
  };

  const registerCourse = async (courseID) => {
    try {
      await axios.post("http://localhost:5000/register-course", {
        studentID: student.id,
        courseID
      });
      fetchMyCourses(student.id); 
      alert("Course registered successfully");
    } catch (err) {
      alert("Already registered");
    }
  };

const DropCourse = async (courseID) => {
  try {
    await axios.delete(
      `http://localhost:5000/drop-course/${student.id}/${courseID}`
    );
    fetchMyCourses(student.id);
    alert("Course dropped successfully");
  } catch (err) {
    console.log(err);
  }
};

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

   const viewAttendance = async () =>{

  }

  return (
   <div className="container mx-auto p-5 text-white">

  <div className="flex flex-col lg:flex-row gap-6">

    {/* PROFILE - special design */}
    {student && (
      <div className="lg:w-1/3 bg-gradient-to-br from-gray-500/40 to-indigo-600/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">{student.name}</h2>
        <p className="text-lg mb-2"><span className="font-semibold">ID:</span> {student.id}</p>
        <p className="text-lg mb-2"><span className="font-semibold">Password:</span> {student.password}</p>
        <p className="text-lg mb-2"><span className="font-semibold">Role:</span> {student.role}</p>
        <button className="bg-blue-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
         onClick={handleLogout}> Logout </button>
      </div>
    )}

    {/* Courses Section */}
    <div className="flex-1 flex flex-col gap-6">

      {/* AVAILABLE COURSES */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg flex-1">

         
        <h2 className="text-xl font-semibold mb-4">Available Courses</h2>

        {courses.length > 0 ? (
          <div className="space-y-3">
            {courses.map(course => (
              <div
                key={course.CourseID}
                className="flex justify-between items-center bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition"
              >
                <span>{course.CourseName}</span>
                <button
                  className="bg-black-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                  onClick={() => registerCourse(course.CourseID)}
                >
                  Register
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-300">No courses available</p>
        )}
      </div>

      {/* MY COURSES */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg flex-1">
        <h2 className="text-xl font-semibold mb-4">My Courses</h2>

        {myCourses.length > 0 ? (
          <ul className="list-disc list-inside space-y-2 text-gray-100">
            {myCourses.map(course => (
            <div
                key={course.CourseID}
                className="flex justify-between items-center bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition"
              >
                <span>{course.CourseName}</span>
                <button
                  className="bg-black-500 px-3 py-1 rounded-lg hover:bg-blue-600 transition"
                  onClick={() => DropCourse(course.CourseID)}
                >
                  Drop
                </button>
              </div>            
            ))}
          </ul>
        ) : (
          <p className="text-gray-300">No courses registered yet</p>
        )}
      </div>


    </div>

  </div>

</div>

  );
}

export default Student;