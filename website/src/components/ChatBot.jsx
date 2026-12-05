import { useState } from "react";
import axios from "axios";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setHistory((prev) => [...prev, userMsg]);
    const question = input;
    setInput("");

    try {
      // use relative URL so proxy (or same origin) works
      const res = await axios.post("/api/ai", { message: question });
      const botReply = res.data.reply;
      setHistory((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (err) {
      console.error("chat error", err);
      const serverMsg = err.response?.data?.error;
      const networkMsg = err.message || "Unknown error";
      setHistory((prev) => [
        ...prev,
        {
          sender: "bot",
          text: serverMsg
            ? `Error: ${serverMsg}`
            : `Network error: ${networkMsg}`
        }
      ]);
    }
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setOpen((o) => !o)}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition"
          title="Chat with AI"
        >
          💬
        </button>
      </div>

      {open && (
        <div className="fixed bottom-16 right-4 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg flex flex-col">
          <div className="p-2 flex-grow overflow-auto" style={{ maxHeight: "300px" }}>
            {history.map((msg, i) => (
              <div key={i} className={msg.sender === "user" ? "text-right" : "text-left"}>
                <span
                  className={`inline-block p-2 rounded mb-1 ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 dark:bg-gray-700 dark:text-white"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>
          <div className="p-2 border-t border-gray-300 dark:border-gray-600">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-2 border rounded mb-2 dark:bg-gray-700 dark:text-white"
              placeholder="Ask me anything..."
            />
            <button
              onClick={sendMessage}
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
