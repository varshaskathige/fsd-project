import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";

import Home from "./pages/Home";
import About from "./pages/About";
import Departments from "./pages/Departments";
import Faculty from "./pages/Faculty";
import Events from "./pages/Events";
import EventRegister from "./pages/EventRegister";
import Notice from "./pages/Notice";
import Notification from "./pages/Notification";
import Alumni from "./pages/Alumni";
import Activities from "./pages/Activities";
import Library from "./pages/Library";
import Hostel from "./pages/Hostel";
import Gallery from "./pages/Gallery";
import Location from "./pages/Location";
import DepartmentDetails from "./pages/DepartmentDetails";
import CampusTour from "./pages/CampusTour";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEvents from "./pages/AdminEvents";
import AdminRegistrations from "./pages/AdminRegistrations";
import AdminNotices from "./pages/AdminNotices";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored) {
      setDarkMode(stored === "dark");
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <div className={darkMode ? "dark" : ""}>
      <BrowserRouter>
        <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/departments/:deptId" element={<DepartmentDetails />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/events" element={<Events />} />
        <Route path="/register" element={<EventRegister />} />
        <Route path="/notice" element={<Notice />} />
        <Route path="/notifications" element={<Notification />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/library" element={<Library />} />
        <Route path="/hostel" element={<Hostel />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/location" element={<Location />} />
        <Route path="/campus-tour" element={<CampusTour />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/registrations" element={<AdminRegistrations />} />
        <Route path="/admin/notices" element={<AdminNotices />} />
      </Routes>

      <ChatBot />
      <Footer />
    </BrowserRouter>
    </div>
  );
}

export default App;