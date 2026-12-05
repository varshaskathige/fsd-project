import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/events")
      .then(res => res.json())
      .then(setEvents);
  }, []);

  return (
    <section className="py-16 px-6 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">Events</h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
        {events.map(event => (
          <div
            key={event._id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >
            <img
              src={event.image}
              alt={event.name}
              className="w-full max-h-48 object-contain rounded-lg"
            />

            <h3 className="text-xl font-bold mt-4">{event.name}</h3>
            <p className="text-gray-600 mt-2">{event.description}</p>

            <button
              onClick={() => navigate("/register", { state: event })}
              className="mt-4 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
            >
              Register
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;