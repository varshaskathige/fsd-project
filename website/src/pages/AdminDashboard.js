import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useTranslation } from 'react-i18next';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  // Protect route (only admin can access)
  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("adminName");
    navigate("/");
  };

  // 🔔 Add Notice
  const handleAddNotice = async () => {
    if (!title || !message) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/notices", {
        title,
        message
      });

      alert("Notice uploaded successfully");
      setTitle("");
      setMessage("");
    } catch (error) {
      alert("Failed to upload notice");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-10 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-8">{t('admin.manageEvents')}</h1>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* Manage Events */}
        <div
          onClick={() => navigate("/admin/events")}
          className="cursor-pointer bg-white p-6 rounded-xl shadow hover:bg-blue-50 transition"
        >
          <h2 className="text-xl font-semibold mb-2">📅 {t('admin.manageEvents')}</h2>
          <p className="text-gray-600">{t('admin.manageEvents')}</p>
        </div>

        {/* View Registrations */}
        <div
          onClick={() => navigate("/admin/registrations")}
          className="cursor-pointer bg-white p-6 rounded-xl shadow hover:bg-green-50 transition"
        >
          <h2 className="text-xl font-semibold mb-2">📝 {t('admin.registrations')}</h2>
          <p className="text-gray-600">{t('admin.registrations')}</p>
        </div>

{/* Manage Notices */}
<div
  onClick={() => navigate("/admin/notices")}
  className="cursor-pointer bg-white p-6 rounded-xl shadow hover:bg-yellow-50 transition"
>
  <h2 className="text-xl font-semibold mb-2">📢 {t('admin.manageNotices')}</h2>
  <p className="text-gray-600">{t('admin.uploadNotice')}</p>
</div>
        {/* Logout */}
        <div
          onClick={handleLogout}
          className="cursor-pointer bg-red-100 p-6 rounded-xl shadow hover:bg-red-200 transition"
        >
          <h2 className="text-xl font-semibold mb-2">🚪 {t('admin.logout')}</h2>
          <p className="text-gray-700">{t('admin.logout')}</p>
        </div>
      </div>

      {/* 🔔 Notice Upload Section */}
      <div className="bg-white p-8 rounded-xl shadow max-w-2xl">
        <h2 className="text-2xl font-bold mb-6 text-blue-700">
          {t('admin.noticeSection')}
        </h2>

        <input
          type="text"
          placeholder="Enter Notice Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-md mb-4"
        />

        <textarea
          placeholder="Enter Notice Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="4"
          className="w-full p-3 border rounded-md mb-4"
        />

        <button
          onClick={handleAddNotice}
          className="bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition"
        >
          {t('admin.uploadNoticeButton')}
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;