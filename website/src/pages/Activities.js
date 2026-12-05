import nccLogo from "../assets/ncc-logo.png";
import nssLogo from "../assets/nss-logo.png";
import sportsLogo from "../assets/sports-logo.png";
import redcrossLogo from "../assets/redcross-logo.png";

const cardBg =
  "bg-gray-200/70 backdrop-blur-md border border-gray-300";

const Activities = () => {
  return (
    <div className="min-h-screen bg-white p-6 md:p-10 space-y-12">

      {/* ================= NCC ================= */}
      <div className={`p-6 md:p-8 rounded-xl shadow-lg max-w-5xl mx-auto ${cardBg}`}>
        <div className="flex items-center gap-4 mb-4">
          <img src={nccLogo} alt="NCC Logo" className="w-20 h-20 rounded border bg-white" />
          <h1 className="text-2xl font-bold">
            NCC <span className="text-gray-600">(National Cadet Corps)</span>
          </h1>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          NCC is the youth wing of the Indian Armed Forces with voluntary
          participation from schools and colleges.
        </p>

        <h2 className="text-xl font-semibold mb-2">Coordinator</h2>
        <ul className="list-decimal ml-6 mb-6">
          <li>VYSHALI B .C</li>
        </ul>

        <h2 className="text-xl font-semibold mb-3">Activities</h2>
        <div className="flex flex-wrap gap-4 mb-6">
          <span className="px-5 py-2 bg-white rounded-full shadow">Drill</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Weapon Handling</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Sports</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Social Service</span>
        </div>

        <h2 className="text-xl font-semibold mb-3">Benefits of Joining</h2>
        <ul className="space-y-2">
          <li>✔ Leadership development</li>
          <li>✔ Self discipline</li>
          <li>✔ Physical fitness</li>
          <li>✔ Team work</li>
          <li>✔ National integration</li>
          <li>✔ Career opportunities in defense</li>
        </ul>
      </div>

      {/* ================= NSS ================= */}
      <div className={`p-6 md:p-8 rounded-xl shadow-lg max-w-5xl mx-auto ${cardBg}`}>
        <div className="flex items-center gap-4 mb-4">
          <img src={nssLogo} alt="NSS Logo" className="w-20 h-20 rounded border bg-white" />
          <h1 className="text-2xl font-bold">
            NSS <span className="text-gray-600">(National Service Scheme)</span>
          </h1>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          NSS develops student personality through community service and
          social responsibility.
        </p>

        <h2 className="text-xl font-semibold mb-2">Coordinator</h2>
        <ul className="list-decimal ml-6 mb-6">
          <li>Manohar S</li>
          <li>Anusha G</li>
          <li>Yogeshwari M</li>
        </ul>

        <h2 className="text-xl font-semibold mb-3">Activities</h2>
        <div className="flex flex-wrap gap-4 mb-6">
          <span className="px-5 py-2 bg-white rounded-full shadow">Tree Plantation</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Cleanliness Drive</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Awareness Programs</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Health Camps</span>
        </div>

        <h2 className="text-xl font-semibold mb-3">Benefits of Joining</h2>
        <ul className="space-y-2">
          <li>✔ Social responsibility</li>
          <li>✔ Leadership skills</li>
          <li>✔ Team work</li>
          <li>✔ Community development</li>
          <li>✔ Personality enhancement</li>
        </ul>
      </div>

      {/* ================= SPORTS ================= */}
      <div className={`p-6 md:p-8 rounded-xl shadow-lg max-w-5xl mx-auto ${cardBg}`}>
        <div className="flex items-center gap-4 mb-4">
          <img src={sportsLogo} alt="Sports Logo" className="w-20 h-20 rounded border bg-white" />
          <h1 className="text-2xl font-bold">Sports</h1>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Sports activities improve physical fitness, discipline,
          and team spirit among students.
        </p>

        <h2 className="text-xl font-semibold mb-2">Coordinator</h2>
        <ul className="list-decimal ml-6 mb-6">
          <li>V Meenakshi</li>
        </ul>

        <h2 className="text-xl font-semibold mb-3">Activities</h2>
        <div className="flex flex-wrap gap-4 mb-6">
          <span className="px-5 py-2 bg-white rounded-full shadow">Cricket</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Kabaddi</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Athletics</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Indoor Games</span>
        </div>

        <h2 className="text-xl font-semibold mb-3">Benefits of Joining</h2>
        <ul className="space-y-2">
          <li>✔ Physical fitness</li>
          <li>✔ Mental strength</li>
          <li>✔ Team spirit</li>
          <li>✔ Stress management</li>
        </ul>
      </div>

      {/* ================= RED CROSS ================= */}
      <div className={`p-6 md:p-8 rounded-xl shadow-lg max-w-5xl mx-auto ${cardBg}`}>
        <div className="flex items-center gap-4 mb-4">
          <img src={redcrossLogo} alt="Red Cross Logo" className="w-20 h-20 rounded border bg-white" />
          <h1 className="text-2xl font-bold">Red Cross</h1>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">
          Red Cross promotes humanitarian service, health awareness,
          and disaster relief activities.
        </p>

        <h2 className="text-xl font-semibold mb-2">Coordinator</h2>
        <ul className="list-decimal ml-6 mb-6">
          <li>Girish S</li>
        </ul>

        <h2 className="text-xl font-semibold mb-3">Activities</h2>
        <div className="flex flex-wrap gap-4 mb-6">
          <span className="px-5 py-2 bg-white rounded-full shadow">Blood Donation</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Health Camps</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">Disaster Relief</span>
          <span className="px-5 py-2 bg-white rounded-full shadow">First Aid Training</span>
        </div>

        <h2 className="text-xl font-semibold mb-3">Benefits of Joining</h2>
        <ul className="space-y-2">
          <li>✔ Humanitarian values</li>
          <li>✔ Social service</li>
          <li>✔ Emergency response skills</li>
          <li>✔ Community awareness</li>
        </ul>
      </div>

    </div>
  );
};

export default Activities;