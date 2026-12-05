import { useParams, useNavigate } from "react-router-dom";
import { FaUserTie, FaChalkboardTeacher, FaTools } from "react-icons/fa";

const departmentData = {
  cse: {
    name: "Computer Science and Engineering",
    description:
      "Focuses on programming, software development, networking, and modern computing technologies.",
    hod: {
      name: "MANJULA K SREEDHAR",
      qualification: "B E",
      email: "manjulaksreedhar91@gmail.com",
    },
    faculty: [
      { name: "V MEENAKSHI", qualification: "M.Tech,MBA", email: "meenakshiwpt@gmail.com" },
      { name: "MANOHAR S", qualification: "MSc.", email: "manohars2490@gmail.com" },
      { name: "D BANUMATHI", qualification: "M.Tech", email: "banumathi668@gmail.com" },
      { name: "YOGESHWARI M", qualification: "B.E", email: "yp7353344260@gmail.com" },
    ],
    facilities: [
      "Programming Lab",
      "Networking Lab",
      "Project Lab",
      "Smart Classrooms",
    ],
  },

  ist: {
    name: "Information Science and Technology",
    description:
      "Deals with databases, cloud computing, web technologies, and software engineering.",
    hod: {
      name: "Tejaswini R.G.",
      qualification: " M Tech",
      email: "teju.rg57@gmail.com",
    },
    faculty: [
      { name: "Nandashree H M", qualification: "M.Tech", email: "nandashree@jsspwmys.org" },
      { name: "Asha L", qualification: "BE", email: "ashal.0708@gmail.com" },
      { name: "Nayana K G", qualification: "BE", email: "nayana.kg2001@gmail.com" },
    ],
    facilities: [
      "Database Lab",
      "Cloud Computing Lab",
      "Software Lab",
    ],
  },

  ece: {
    name: "Electronics and Communication Engineering",
    description:
      "Covers electronics, communication systems, VLSI, and embedded technologies.",
    hod: {
      name: "VEDAVATHI L",
      qualification: " M.Tech",
      email: "ecveda@gmail.com",
    },
    faculty: [
      { name: "GIRISH S", qualification: "MSc", email: "girish.shashidhar9@gmail.com" },
      { name: "Kavya N", qualification: "BE", email: "ningarajukavya836@gmail.com" },
      { name: "Veditha H U", qualification: "BE", email: "vedithahu1997@gmail.com" },
      { name: "Roopashree H S", qualification: "BE", email: " roopashreej26@gmail.com" },
    ],
    facilities: [
      "Communication Lab",
      "VLSI Lab",
      "Microprocessor Lab",
    ],
  },

  architecture: {
    name: "Architecture",
    description:
      "Focuses on architectural design, planning, construction, and sustainable development.",
    hod: {
      name: "DEVIKA S J",
      qualification: "B.Arch",
      email: "devikajram@gmail.com",
    },
    faculty: [
      { name: "ANUSHA G", qualification: "B.Arch", email: "anuguru29@jsspwmys.org" },
      { name: "William Kadam", qualification: "B.Arch", email: "williamkdm@gmail.com" },
      { name: "PALLAVI H S", qualification: "B.Arch", email: "pallavihs@jsspwmys.org" },
    ],
    facilities: [
      "Design Studio",
      "Model Making Lab",
      "CAD Lab",
    ],
  },

  cp: {
    name: "Commercial Practice",
    description:
      "Provides knowledge of office administration, accounting, and business practices.",
    hod: {
      name: "SAVITHA M",
      qualification: "M.com",
      email: "msavitha.devaru@gmail.com",
    },
    faculty: [
      { name: "VARALAKSHMI B", qualification: "M.com, PGDBA", email: " varalakshmi972015@gmail.com" },
      { name: "Madhu Sudhan T", qualification: "M.Com", email: "madhusudhan.t24@gmail.com" },
      { name: "VAISHALI B C", qualification: "M.Com", email: " vaishali4satish@gmail.com" },
      { name: "Shilpashree", qualification: "M.Com", email: "shilpashreek22@gmail.com" },
      { name: "SANDHYA R K", qualification: "M.Com", email: "sandhyak2019@gmail.com" },
      { name: "JYOTHI N", qualification: "M.A. in English, B. Ed", email: "jyothinagesh9593@gmail.com" },
    ],
    facilities: [
      "Accounting Lab",
      "Computer Lab",
      "Office Practice Room",
    ],
  },

  eic: {
    name: "Electronics Instrumentation and Control Engineering",
    description:
      "Focuses on control systems, instrumentation, and industrial automation.",
    hod: {
      name: "KUSUMA DIWAKAR",
      qualification: "B.E, M Tech",
      email: "kusumdiwakar@gmail.com",
    },
    faculty: [
      { name: "MALA B", qualification: "B.E", email: "malabnaik@gmail.com" },
      { name: "SHIVPRASAD K M", qualification: "B.E", email: "shivaprasadkm33@yahoo.com" },
    ],
    facilities: [
      "Control Systems Lab",
      "Instrumentation Lab",
      "PLC Lab",
    ],
  },

  adft: {
    name: "Apparel Design and Fabrication Technology",
    description:
      "Deals with fashion design, garment construction, and textile technology.",
    hod: {
      name: "Meera V",
      qualification: "Dip in CDDM, MA",
      email: "meera5871@gmail.com",
    },
    faculty: [
      { name: "Roopashree", qualification: "M. Sc-ATM, B. Sc", email: "roopahsk9@gmail.com" },
      { name: "Deepika T H", qualification: "", email: "MSc-FT" },
    ],
    facilities: [
      "Garment Construction Lab",
      "Textile Lab",
      "Fashion Studio",
    ],
  },

  interior: {
    name: "Interior Decoration",
    description:
      "Focuses on interior design, space planning, and decoration techniques.",
    hod: {
      name: "Anusha",
      qualification: "B. Arch",
      email: "anuguru29@jsspwmys.org",
    },
    faculty: [
      { name: "RASHMI B V", qualification: "B. Arch", email: "rashmikumar15@yahoo.com" },
      { name: "Kavya V", qualification: "B. Arch", email: " 95kavyagowda@gmail.com" },
    ],
    facilities: [
      "Design Studio",
      "Material Library",
      "CAD Lab",
    ],
  },
};

const DepartmentDetails = () => {
  const { deptId } = useParams();
  const navigate = useNavigate();
  const dept = departmentData[deptId];

  if (!dept) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl font-bold">
        Department Not Found
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 via-sky-50 to-purple-50 min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="mb-8 px-5 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600 transition"
        >
          ← Back to Departments
        </button>

        <h2 className="text-4xl font-extrabold text-center mb-4">
          {dept.name}
        </h2>

        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12">
          {dept.description}
        </p>

        {/* HOD */}
        <div className="bg-white rounded-2xl p-6 mb-10 shadow flex gap-4">
          <FaUserTie className="text-3xl text-indigo-700" />
          <div>
            <h3 className="text-xl font-semibold mb-3">HOD Details</h3>
            <p><strong>Name:</strong> {dept.hod.name}</p>
            <p><strong>Qualification:</strong> {dept.hod.qualification}</p>
            <p><strong>Email:</strong> {dept.hod.email}</p>
          </div>
        </div>

        {/* Faculty – ONE BOX (2 COLUMNS) */}
        <div className="bg-white rounded-2xl p-6 mb-10 shadow flex gap-4">
          <FaChalkboardTeacher className="text-3xl text-indigo-700" />
          <div className="w-full">
            <h3 className="text-xl font-semibold mb-4">Faculty Members</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dept.faculty.map((f, i) => (
                <div key={i} className="border rounded-lg p-3 bg-gray-50">
                  <p><strong>Name:</strong> {f.name}</p>
                  <p><strong>Qualification:</strong> {f.qualification}</p>
                  <p><strong>Email:</strong> {f.email}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Facilities */}
        <div className="bg-white rounded-2xl p-6 shadow flex gap-4">
          <FaTools className="text-3xl text-indigo-700" />
          <div>
            <h3 className="text-xl font-semibold mb-3">Facilities</h3>
            <ul className="list-disc pl-6">
              {dept.facilities.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DepartmentDetails;