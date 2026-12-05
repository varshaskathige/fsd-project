import aboutImg from "../assets/about.jpg";
import { FaEye, FaBullseye } from "react-icons/fa";

const About = () => {
  return (
    // Whole page background changed to light blue
    <div className="bg-white min-h-screen py-20 px-6">

      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h2 className="text-4xl font-extrabold bg-black bg-clip-text text-transparent">
          About Our College
        </h2>
        <p className="mt-4 text-lg">
          Excellence in Technical Education & Women Empowerment
        </p>
        <div className="w-28 h-1 mx-auto mt-6 rounded "></div>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* Image Section */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/30 to-indigo-800/30 rounded-xl"></div>
          <img
            src={aboutImg}
            alt="About College"
            className="relative rounded-xl shadow-2xl h-[380px] w-full object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="space-y-10">

          {/* Vision Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg border-l-8 border-blue-700 hover:shadow-2xl transition flex items-start gap-4">
            <div className="text-blue-700 text-3xl mt-1">
              <FaEye />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-800 mb-3">
                Vision
              </h3>
              <p className="text-slate-700 leading-relaxed">
                JSS Polytechnic for Women is dedicated to empower women to become
                equal partners by providing quality technical education and
                enabling them to realize their self-worth.
              </p>
            </div>
          </div>

          {/* Mission Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg border-l-8 border-indigo-700 hover:shadow-2xl transition flex items-start gap-4">
            <div className="text-indigo-700 text-3xl mt-1">
              <FaBullseye />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-indigo-800 mb-3">
                Mission
              </h3>
              <p className="text-slate-700 leading-relaxed">
                To foster a progressive learning environment through appropriate
                technical education for women from diverse backgrounds, producing
                competent diploma professionals while preserving cultural values.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;