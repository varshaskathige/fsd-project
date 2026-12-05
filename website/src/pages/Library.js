import React from "react";
import { FaBook, FaGavel, FaClock } from "react-icons/fa";
import library1 from "../assets/library1.jpg";
import library2 from "../assets/library2.jpg";
import library3 from "../assets/library3.jpg";

const Library = () => {
  const darkBlue = "text-white bg-blue-800"; // for icons
  const headingBg = "bg-blue-800 text-white"; // for headings

  return (
    <div className="min-h-screen bg-blue-45"> {/* Full page background */}
      
      <div className="p-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
  <h2 className="text-4xl font-extrabold bg-black bg-clip-text text-transparent">
    College Library
  </h2>
  <div className="w-28 h-[3px] mx-auto mt-2 rounded-full "></div>
</div>


        {/* Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[library1, library2, library3].map((img, i) => (
            <div key={i} className="bg-white/70 backdrop-blur-md rounded-lg shadow overflow-hidden">
              <img
                src={img}
                alt={`Library ${i + 1}`}
                className="h-60 w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Facilities & Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

          {/* Facilities */}
          <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-lg p-6 shadow-md flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full text-xl flex-shrink-0 ${darkBlue}`}>
                <FaBook />
              </div>
              <h3 className={`text-2xl font-semibold px-3 py-1 rounded-md inline-block ${headingBg}`}>
                Facilities
              </h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li>Textbooks and reference books</li>
              <li>Digital library and e-journals</li>
              <li>Silent reading hall</li>
              <li>Computer & internet facility</li>
              <li>Newspapers and magazines</li>
            </ul>
          </div>

          {/* Rules */}
          <div className="bg-white/70 backdrop-blur-md border border-white/40 rounded-lg p-6 shadow-md  flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full text-xl flex-shrink-0 ${darkBlue}`}>
                <FaGavel />
              </div>
              <h3 className={`text-2xl font-semibold px-3 py-1 rounded-md inline-block ${headingBg}`}>
                Rules
              </h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li>Maintain silence</li>
              <li>Library ID card is compulsory</li>
              <li>Return books on due date</li>
              <li>No food or drinks allowed</li>
              <li>Handle books carefully</li>
            </ul>
          </div>
        </div>

        {/* Timings */}
        <div className="max-w-md mx-auto border border-white/40 rounded-lg p-6 shadow-md bg-blue-100 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full text-xl flex-shrink-0 ${darkBlue}`}>
              <FaClock />
            </div>
            <h3 className={`text-xl font-semibold px-3 py-1 rounded-md inline-block ${headingBg}`}>
              Library Timings
            </h3>
          </div>

          <p><strong>Monday – Friday</strong></p>
          <p className="mb-4">9:00 AM – 6:00 PM</p>

          <p><strong>Saturday</strong></p>
          <p className="mb-4">9:00 AM – 2:00 PM</p>

          <p><strong>Sunday:</strong> Closed</p>
        </div>

      </div>
    </div>
  );
};

export default Library;