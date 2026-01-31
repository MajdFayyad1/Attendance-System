import React from "react";
import pic1 from '../Assets/download (1).jpg'
import pic2 from '../Assets/download (2).jpg'
import pic3 from '../Assets/download (3).jpg'
import pic4 from '../Assets/download (4).jpg'
import pic5 from '../Assets/download (5).jpg'
import pic6 from '../Assets/download (6).jpg'

import 'bootstrap/dist/css/bootstrap.min.css'

const campuses = () => {
  const campuses = [
    { pic: pic1, name: "Rayak Campus", address: "Rayak, Lebanon" },
    { pic: pic2, name: "Tripoli Campus", address: "Tripoli, Lebanon" },
    { pic: pic3, name: "Nabateih Campus", address: "Nabateih, Lebanon" },
    { pic: pic4, name: "Bekaa Campus", address: "Bekaa, Lebanon" },
    { pic: pic5, name: "Beirut Campus", address: "Beirut, Lebanon" },
    { pic: pic6, name: "Saida Campus", address: "Saida, Lebanon" },
  ];

  return (
    <div className="container mx-auto py-12 px-6">
      {/* Section Title */}
      <h3 className="text-4xl font-bold text-center mb-12 text-white">
        <strong>LIU Campuses</strong>
      </h3>

      {/* Campuses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {campuses.map((campus, index) => (
          <div
            key={index}
            className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl hover:bg-white/20 transform hover:scale-105 transition duration-300"
          >
            <img
              src={campus.pic}
              alt={campus.name}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h2 className="text-2xl font-semibold text-white">{campus.name}</h2>
            <p className="text-gray-300 mt-2 text-sm">
              Address: {campus.address} <br />
              Phone: +961-1-123456 <br />
              Email: info@liu.edu.lb
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default campuses;
