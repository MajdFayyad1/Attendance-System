import React from "react";
import { Link } from "react-router-dom";
import logo from "../Assets/download.png";

const NavBar = () => {
  return (
    <nav className=" z-50 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl sticky top-4 mx-6">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Links */}
        <div className=" md:flex items-center gap-4">
          {["Home", "About", "Contact", "Login"].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="no-underline px-4 py-2 rounded-full text-white font-medium 
                         transition duration-300 transform hover:scale-105 hover:bg-white/20 
                         hover:shadow-lg hover:shadow-white/30"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link to="/" className="no-underline">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-white shadow-md hover:shadow-lg hover:shadow-white/30 transition">
              <img
                src={logo}
                alt="logo"
                className="h-8 w-8 object-contain"
              />
            </div>
          </div>
        </Link>

      </div>
    </nav>
  );
};

export default NavBar;
