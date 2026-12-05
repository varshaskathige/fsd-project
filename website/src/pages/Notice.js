import React, { useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from 'react-i18next';

const Notice = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [notices, setNotices] = useState([]);

  const role = localStorage.getItem("role");
  const { t } = useTranslation();

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notices");
      setNotices(res.data);
    } catch (error) {
      console.error("Error fetching notices:", error.message);
    }
  };

  const handleSend = async () => {
    if (!title.trim() || !message.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/notices", {
        title,
        message,
      });

      setTitle("");
      setMessage("");
      fetchNotices();
    } catch (error) {
      console.error("Error adding notice:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-6 text-gray-900 dark:text-gray-100">
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-blue-700">
          📢 Notices
           
        </h2>


        {role === "admin" && (
          <div className="bg-white dark:bg-gray-800 dark:text-gray-100 p-6 rounded-xl shadow-md mb-10">
            <input
              type="text"
              placeholder={t('noticePage.titlePlaceholder')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              placeholder={t('noticePage.messagePlaceholder')}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="4"
              className="w-full p-3 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-300"
            >
              {t('noticePage.sendButton')}
            </button>
          </div>
        )}

        <div className="space-y-6">
          {notices.length === 0 ? (
            <p className="text-gray-500">{t('noticePage.noNotices')}</p>
          ) : (
            notices.map((notice) => (
              <div
                key={notice._id}
                className="bg-white dark:bg-gray-800 dark:text-gray-100 p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border-l-4 border-blue-600 w-full"
              >
                <h3 className="font-bold text-lg text-blue-700">
                  {notice.title}
                </h3>

                <p className="mt-2 text-gray-700 whitespace-pre-wrap break-words">
                  {notice.message}
                </p>

                <p className="text-sm text-gray-400 mt-3">
                  {new Date(notice.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notice;