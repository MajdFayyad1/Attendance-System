import { useState } from "react";
import pic1 from "../Assets/download (1).jpg";
import pic2 from "../Assets/download (2).jpg";
import pic3 from "../Assets/download (3).jpg";
import pic4 from "../Assets/download (4).jpg";
import pic5 from "../Assets/download (5).jpg";
import pic6 from "../Assets/download (6).jpg";

const Slide = () => {
  const campuses = [
    { pic: pic1, name: "Rayak" },
    { pic: pic2, name: "Tripoli" },
    { pic: pic3, name: "Nabatieh" },
    { pic: pic4, name: "Bekaa" },
    { pic: pic5, name: "Beirut" },
    { pic: pic6, name: "Saida" },
  ];

  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? campuses.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === campuses.length - 1 ? 0 : prev + 1));

  return (
    <div className="w-full  py-16">
 

      <div className="relative max-w-7xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 33.33}%)`,
          }}
        >
          {campuses.map((campus, index) => (
            <div
              key={index}
              className={`relative flex-shrink-0 w-1/3 px-3`}
            >
              <div
                className={`overflow-hidden rounded-lg transition-all duration-500
                ${index === current ? "scale-100" : "scale-90 opacity-70"}`}
              >
                <img
                  src={campus.pic}
                  alt={campus.name}
                  className="h-[420px] w-full object-cover"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30" />

                {/* Campus Name */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                  <h3 className="text-white text-3xl font-extrabold tracking-widest">
                    {campus.name.toUpperCase()}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 
                     bg-white text-black w-12 h-12 rounded-full 
                     shadow-lg hover:bg-gray-200"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 
                     bg-white text-black w-12 h-12 rounded-full 
                     shadow-lg hover:bg-gray-200"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default Slide;
