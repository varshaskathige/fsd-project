import { useEffect, useState } from "react";
import axios from "axios";
import { format } from "timeago.js";
import { useTranslation } from 'react-i18next';

const Notification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/notifications");
        // Keep only notifications from the last 24 hours
        const now = Date.now();
        const DAY_MS = 24 * 60 * 60 * 1000;
        const recent = res.data
          .filter((n) => {
            const t = new Date(n.createdAt).getTime();
            return now - t <= DAY_MS;
          })
          // ensure newest first
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setNotifications(recent);

        // Mark latest notification as seen when page opens
        if (recent.length > 0) {
          localStorage.setItem("lastSeenNotification", recent[0].createdAt);
        }

      } catch (error) {
        console.error(error);
      }
    };

    fetchNotifications();
  }, []);

  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-6 text-gray-900 dark:text-gray-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-blue-700">
          {t('notification.title')}
        </h2>

        {notifications.length === 0 ? (
          <p className="text-gray-500">{t('notification.noNew')}</p>
        ) : (
          notifications.map((notice) => (
            <div
              key={notice._id}
              className="bg-white dark:bg-gray-800 dark:text-gray-100 p-6 rounded-xl shadow-md border-l-4 border-blue-600 mb-6"
            >
              <h3 className="font-bold text-blue-700">
                {notice.title}
              </h3>

              <p className="mt-2 text-gray-700">
                {notice.message}
              </p>

              {/* ✅ Show time */}
              <p className="text-sm text-gray-400 mt-3">
                {format(notice.createdAt)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notification;