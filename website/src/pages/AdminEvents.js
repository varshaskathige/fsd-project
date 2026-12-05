import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: ""
  });
  const [editId, setEditId] = useState(null);

  const loadEvents = () => {
    fetch("http://localhost:5000/api/events")
      .then(res => res.json())
      .then(setEvents);
  };

  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      navigate("/admin/login");
      return;
    }
    loadEvents();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editId
      ? `http://localhost:5000/api/events/${editId}`
      : "http://localhost:5000/api/events";

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ name: "", description: "", image: "" });
    setEditId(null);
    loadEvents();
  };

  const handleEdit = (e) => {
    setForm({
      name: e.name,
      description: e.description,
      image: e.image
    });
    setEditId(e._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/events/${id}`, {
      method: "DELETE"
    });
    loadEvents();
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Manage Events</h2>

      <form onSubmit={handleSubmit} className="space-y-3 mb-6 max-w-md">
        <input
          placeholder="Event Name"
          className="w-full border p-2"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          required
        />

        <input
          placeholder="Image URL"
          className="w-full border p-2"
          value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          {editId ? "Update Event" : "Add Event"}
        </button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Event</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map(e => (
            <tr key={e._id}>
              <td className="border p-2">{e.name}</td>
              <td className="border p-2">{e.description}</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => handleEdit(e)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(e._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminEvents;