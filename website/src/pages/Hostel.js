import React from "react";
import { FaTools, FaClipboardList } from "react-icons/fa";
import hostelImg1 from "../assets/hostel1.jpg";
import hostelImg2 from "../assets/hostel2.jpg";

const Hostel = () => {
  const darkBlue = "text-white bg-blue-800"; // Icon color
  const headingBg = "bg-blue-800 text-white"; // Heading background

  return (
    <div className="bg-white min-h-screen p-10 max-w-7xl mx-auto">

      {/* Page Title */}
      
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold bg-black bg-clip-text text-transparent">
           Hostel
        </h2>
        <div className="w-28 h-[3px] mx-auto mt-5 rounded-full "></div>
      </div>

      {/* Hostel Photos */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white/70 backdrop-blur-md rounded-lg shadow overflow-hidden">
          <img src={hostelImg1} alt="Hostel View 1" className="h-80 w-full object-cover" />
        </div>
        <div className="bg-white/70 backdrop-blur-md rounded-lg shadow overflow-hidden">
          <img src={hostelImg2} alt="Hostel View 2" className="h-80 w-full object-cover" />
        </div>
      </div>

      {/* Facilities & Rules */}
      <div className="grid md:grid-cols-2 gap-8 mb-10">

        {/* Facilities */}
        <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-lg p-6 shadow-md flex flex-col justify-start gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full text-xl flex-shrink-0 ${darkBlue}`}>
              <FaTools />
            </div>
            <h3 className={`text-xl font-semibold px-3 py-1 rounded-md inline-block ${headingBg}`}>
              Facilities
            </h3>
          </div>
          <ul className="list-disc pl-6 space-y-2 text-gray-800">
            <li>24×7 security & CCTV</li>
            <li>Mess & dining area</li> 
            <li>Common room / recreation area</li>
            <li>Laundry services</li>
            <li>Study tables in rooms</li>
          </ul>
        </div>

        {/* Rules */}
        <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-lg p-6 shadow-md flex flex-col justify-start gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full text-xl flex-shrink-0 ${darkBlue}`}>
              <FaClipboardList />
            </div>
            <h3 className={`text-xl font-semibold px-3 py-1 rounded-md inline-block ${headingBg}`}>
              Rules
            </h3>
          </div>
          <ul className="list-disc pl-6 space-y-2 text-gray-800">
            <li>Maintain silence after 10 PM</li>
            <li>No visitors after visiting hours</li>
            <li>Keep rooms and common areas clean</li>
            <li>No smoking, alcohol, or drugs</li>
            <li>Hostel ID card must be carried</li>
            <li>Follow mess timing and rules</li>
          </ul>
        </div>

      </div>
      
    </div>
  );
};

export default Hostel;