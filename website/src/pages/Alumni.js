import React, { useState } from "react";

// ===== 2023 Images =====
import a2023_1 from "../assets/a2023_1.jpg";
import a2023_2 from "../assets/a2023_2.jpg";

// ===== 2024 Images =====
import a2024_1 from "../assets/a2024_1.jpg";
import a2024_2 from "../assets/a2024_2.jpg";

// ===== 2025 Images (6 images) =====
import a2025_1 from "../assets/a2025_1.jpg";
import a2025_2 from "../assets/a2025_2.jpg";
import a2025_3 from "../assets/a2025_3.jpg";
import a2025_4 from "../assets/a2025_4.jpg";


const alumniData = {
  "2023": [
    { id: 1, img: a2023_1 },
    { id: 2, img: a2023_2 },
  ],
  "2024": [
    { id: 3, img: a2024_1 },
    { id: 4, img: a2024_2 },
  ],
  "2025": [
    { id: 5, img: a2025_1 },
    { id: 6, img: a2025_2 },
    { id: 7, img: a2025_3 },
    { id: 8, img: a2025_4 },
    
  ],
};

const Alumni = () => {
  const [selectedYear, setSelectedYear] = useState("2023");

  return (
    <div className="p-10">
      <h2 className="text-4xl font-bold text-center mb-8">
        Alumni Gallery
      </h2>

      {/* YEAR BUTTONS */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {Object.keys(alumniData).map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`px-6 py-2 rounded-lg font-semibold transition
              ${
                selectedYear === year
                  ? "bg-blue-700 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-600 hover:text-white"
              }`}
          >
            {year}
          </button>
        ))}
      </div>

      {/* ALUMNI IMAGE GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {alumniData[selectedYear].map((alumni) => (
          <div
            key={alumni.id}
            className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
          >
            <img
              src={alumni.img}
              alt={`Alumni ${alumni.id}`}
              className="w-full h-56 object-cover rounded-lg"
            />

            <p className="text-center text-sm font-semibold text-black mt-3">
  Batch of {selectedYear}
</p>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Alumni;
