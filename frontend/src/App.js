//import logo from './logo.svg';
import './App.css';
import Footer from './Components/Footer';
import NavBar from './Components/NavBar'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Staff from './Pages/Staff';
import Instructor from './Pages/Instructor';
import Student from './Pages/Student';
import Login from './Pages/Login';
import Add from './Pages/Add';
import Add1 from './Pages/Add1';
import bgImage from './Assets/images.jpg'
import Campuses from './Pages/Home';
import Assign from './Pages/Assign';
import Slide from './Pages/Slide';


function App() {

  
return (
    <div className="App">
      <BrowserRouter>

        {/* PAGE WRAPPER */}
        <div className="relative w-full min-h-screen overflow-hidden">

          {/* 🔹 BLURRED BACKGROUND */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 blur-sm"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

          {/* 🔹 OPTIONAL DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* 🔹 CONTENT (NOT BLURRED) */}
          <div className="relative z-10 text-white">

            <NavBar />
            <br/><br/>
                        
            


            <div className="pt-24">
            <Routes>
              <Route path="/" element={< Slide/>} />
              <Route path="home" element={< Home/>} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="home" element={<Campuses />} />
              <Route path="login" element={<Login />} />
              <Route path="staff" element={<Staff />} />
              <Route path="instructor" element={<Instructor />} />
              <Route path="student" element={<Student />} />
              <Route path="add" element={<Add />} />
              <Route path="add1" element={<Add1 />} />
              <Route path="assign" element={<Assign />} />
            </Routes>

            <Footer />

            </div>

          </div>
        </div>

      </BrowserRouter>
    </div>
  );
}
          


export default App;
