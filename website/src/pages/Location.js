import React, { useState } from "react";

// IMPORT IMAGES
import ADFT from "../assets/Location/ADFT.jpg";
import AR from "../assets/Location/AR.jpg";
import CP from "../assets/Location/CP.jpg";
import CSE from "../assets/Location/CSE.jpg";
import ECE from "../assets/Location/ECE.jpg";
import IS from "../assets/Location/IS.jpg";
import Office from "../assets/Location/Office.jpg";

// DEPARTMENT DATA (ONLY EMBED LINKS)
const departments = [
  {
    name: "ADFT",
    image: ADFT,
    videos: [
      "https://www.youtube.com/embed/ik4I01YjK98",
    ],
  },
  {
    name: "Architecture",
    image: AR,
    videos: [
      "https://www.youtube.com/embed/5eYkoBmkmtE",
    ],
  },
  {
    name: "Commercial Practice",
    image: CP,
    videos: [
      "https://www.youtube.com/embed/VIDEO_ID_1",
    ],
  },
  {
    name: "Computer Science",
    image: CSE,
    videos: [
      "https://www.youtube.com/embed/EXaYtwno0Vs",
    ],
  },
  {
    name: "Electronics",
    image: ECE,
    videos: [
      "https://www.youtube.com/embed/VIDEO_ID_1",
    ],
  },
  {
    name: "Information Science",
    image: IS,
    videos: [
      "https://www.youtube.com/embed/VIDEO_ID_1",
    ],
  },
  {
    name: "Office",
    image: Office,
    videos: [
      "https://www.youtube.com/embed/VIDEO_ID_1",
    ],
  },
];

const Location = () => {
  const [activeDept, setActiveDept] = useState(null);

  return (
    <div className="p-10 max-w-6xl mx-auto">
      {/* TITLE */}
      <h2 className="text-4xl font-bold text-center mb-10">
        Our Location
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {departments.map((dept, index) => (
          <div
            key={index}
            onClick={() => setActiveDept(dept)}
            className="cursor-pointer border rounded-lg shadow hover:shadow-xl transition bg-white"
          >
            <img
              src={dept.image}
              alt={dept.name}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <div className="p-4 text-center font-semibold">
              {dept.name}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {activeDept && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-4xl relative">
            {/* CLOSE */}
            <button
              className="absolute top-2 right-3 text-2xl font-bold"
              onClick={() => setActiveDept(null)}
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold mb-4 text-center">
              {activeDept.name} – Video Tour
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeDept.videos.map((video, i) => (
                <iframe
                  key={i}
                  src={video}
                  title={`${activeDept.name}-video-${i}`}
                  className="w-full h-56 rounded"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ADDRESS */}
      <div className="bg-gray-100 p-6 rounded-lg shadow text-center mt-12">
        <h3 className="text-xl font-semibold mb-2">
          JSS Polytechnic for Women, Mysore
        </h3>
        <p>Hootagalli, Mysore, Karnataka 570018</p>
        <p>Phone: +91 821 240 1234</p>
        <p>Email: info@jsspolytechnicwmysore.edu.in</p>
      </div>
    </div>
  );
};

export default Location;
