import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
const EventRegister = () => {
const location = useLocation();
const navigate = useNavigate();
const { name, image, description } = location.state || {};
const [submitted, setSubmitted] = useState(false);
const [formData, setFormData] = useState({
    name: "",
    registerNumber: "",
    department: "",
    phone: "",
    email: "",
    semester: ""
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventName: name,
        ...formData
      })
    });
    setSubmitted(true);
  };
  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        {/* EVENT DETAILS */}
        {!submitted && (
          <>
            <img
              src={image}
              alt={name}
              className="w-full max-h-52 object-contain rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold mb-2">{name}</h2>
            <p className="text-gray-600 mb-4">{description}</p>
          </>
        )}
        {submitted ? (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-600">
              Registration Successful 🎉
            </h2>
            <p className="text-gray-700">
              You have successfully registered for
              <span className="font-semibold"> {name}</span>
            </p>
            <button
              onClick={() => navigate("/events")}
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Back to Events
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Name"
              className="w-full border p-2 rounded"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Register Number"
              className="w-full border p-2 rounded"
              value={formData.registerNumber}
              onChange={(e) =>
                setFormData({ ...formData, registerNumber: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Department"
              className="w-full border p-2 rounded"
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-2 rounded"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />

            <input
              type="text"
              placeholder="Semester"
              className="w-full border p-2 rounded"
              value={formData.semester}
              onChange={(e) =>
                setFormData({ ...formData, semester: e.target.value })
              }
              required
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-green-600 text-white py-2 rounded"
              >
                Register
              </button>

              <button
                type="button"
                onClick={() => navigate("/events")}
                className="flex-1 bg-gray-500 text-white py-2 rounded"
              >
                Back
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
export default EventRegister;