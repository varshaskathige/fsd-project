import * as XLSX from "xlsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminRegistrations = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("All");

  const loadData = () => {
    fetch("http://localhost:5000/api/registrations")
      .then(res => res.json())
      .then(setData);
  };

  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      navigate("/admin/login");
      return;
    }
    loadData();
  }, [navigate]);

  // 🟢 Get unique event names
  const events = ["All", ...new Set(data.map(d => d.eventName))];

  // 🟢 Filtered data based on selected event
  const filteredData =
    selectedEvent === "All"
      ? data
      : data.filter(d => d.eventName === selectedEvent);

  // 🟢 Export filtered data to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredData.map(d => ({
        Event: d.eventName,
        Name: d.name,
        "Register No": d.registerNumber,
        Department: d.department,
        Phone: d.phone,
        Email: d.email,
        Semester: d.semester
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

    XLSX.writeFile(workbook, "Event_Registrations.xlsx");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold">Registered Students</h2>

        <div className="flex gap-3">
          {/* Event Filter */}
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="border p-2 rounded"
          >
            {events.map((e, i) => (
              <option key={i} value={e}>
                {e}
              </option>
            ))}
          </select>

          <button
            onClick={loadData}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Refresh
          </button>

          <button
            onClick={exportToExcel}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Export Excel
          </button>
        </div>
      </div>

      <table className="w-full border border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Event</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Register No</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Semester</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((d, i) => (
            <tr key={i}>
              <td className="border p-2">{d.eventName}</td>
              <td className="border p-2">{d.name}</td>
              <td className="border p-2">{d.registerNumber}</td>
              <td className="border p-2">{d.department}</td>
              <td className="border p-2">{d.phone}</td>
              <td className="border p-2">{d.email}</td>
              <td className="border p-2">{d.semester}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminRegistrations;