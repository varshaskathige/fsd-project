import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from 'react-i18next';

const AdminNotices = () => {
  const { t } = useTranslation();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [notices, setNotices] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notices");
      setNotices(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async () => {
    if (!title || !message) return;

    if (editId) {
      await axios.put(`http://localhost:5000/api/notices/${editId}`, {
        title,
        message,
      });
    } else {
      await axios.post("http://localhost:5000/api/notices", {
        title,
        message,
      });
    }

    setTitle("");
    setMessage("");
    setEditId(null);
    fetchNotices();
  };

  const handleEdit = (notice) => {
    setTitle(notice.title);
    setMessage(notice.message);
    setEditId(notice._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/notices/${id}`);
    fetchNotices();
  };

  return (
    <div className="p-10 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-6">Manage Notices</h1>

      <div className="bg-white dark:bg-gray-800 dark:text-gray-100 p-6 rounded shadow mb-6">
        <input
          type="text"
          placeholder={t('noticePage.titlePlaceholder')}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border mb-4"
        />

        <textarea
          placeholder={t('noticePage.messagePlaceholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-3 border mb-4"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          {editId ? t('noticePage.sendButton') : t('noticePage.sendButton')}
        </button>
      </div>

      {notices.map((notice) => (
        <div
          key={notice._id}
          className="bg-gray-100 dark:bg-gray-800 dark:text-gray-100 p-4 mb-4 rounded flex justify-between"
        >
          <div>
            <h3 className="font-bold">{notice.title}</h3>
            <p>{notice.message}</p>
          </div>

          <div className="space-x-2">
            <button
              onClick={() => handleEdit(notice)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(notice._id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminNotices;