import { Link } from "react-router-dom";
import { FaLaptopCode, FaDatabase, FaMicrochip, FaDraftingCompass, FaFileAlt, FaTools, FaTshirt, FaChair } from "react-icons/fa";

const departments = [
  { id: "cse", name: "Computer Science and Engineering", icon: <FaLaptopCode /> },
  { id: "ist", name: "Information Science and Technology", icon: <FaDatabase /> },
  { id: "ece", name: "Electronics and Communication Engineering", icon: <FaMicrochip /> },
  { id: "architecture", name: "Architecture", icon: <FaDraftingCompass /> },
  { id: "cp", name: "Commercial Practice", icon: <FaFileAlt /> },
  { id: "eic", name: "Electronics Instrumentation and Control Engineering", icon: <FaTools /> },
  { id: "adft", name: "Apparel Design and Fabrication Technology", icon: <FaTshirt /> },
  { id: "interior", name: "Interior Decoration", icon: <FaChair /> },
];

const Departments = () => {
  return (
    <div className="bg-white py-20 px-6">

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold bg-black bg-clip-text text-transparent">
          Academic Departments
        </h2>
        <div className="w-28 h-[3px] mx-auto mt-5 rounded-full "></div>
      </div>

      {/* Departments Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {departments.map((dept) => (
          <Link
            key={dept.id}
            to={`/departments/${dept.id}`}
            className="group relative rounded-2xl p-6 
            bg-white/70 backdrop-blur-xl border border-white/40
            shadow-md hover:shadow-xl transition-all duration-300
            hover:-translate-y-2"
          >
            {/* Top Dark Blue Line */}
            <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-indigo-700 to-sky-800"></div>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-400/20 to-sky-400/20 opacity-0 group-hover:opacity-100 transition"></div>

            {/* Icon */}
            <div className="relative w-14 h-14 rounded-xl 
              bg-gradient-to-br from-indigo-600 to-sky-500 
              text-white flex items-center justify-center 
              font-bold shadow-md mb-5 text-2xl">
              {dept.icon}
            </div>

            <h3 className="relative text-lg font-semibold text-slate-800 group-hover:text-indigo-700 transition">
              {dept.name}
            </h3>

            <p className="relative mt-5 text-sm font-semibold text-indigo-600 group-hover:text-sky-600 transition">
              View Department →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Departments;