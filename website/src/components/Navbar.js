import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useTranslation } from 'react-i18next';
import logo from "../assets/logo.jpg";
import axios from "axios";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Departments", path: "/departments" },
  { name: "Library", path: "/library" },
  { name: "Hostel", path: "/hostel" },
  { name: "Events", path: "/events" },
  { name: "Activities", path: "/activities" },
  { name: "Notice", path: "/notice" },
  { name: "Notification", path: "/notifications" }, // ✅ FIXED
  { name: "Alumni", path: "/alumni" },
  { name: "Location", path: "/location" },
  { name: "Gallery", path: "/gallery" }
];

const Navbar = ({ toggleTheme, darkMode }) => {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLang(lng);
    localStorage.setItem('language', lng);
  };
  const [open, setOpen] = useState(false);
  // menu items are translated based on current language
  const menuItems = [
    { name: t('menu.home'), path: '/' },
    { name: t('menu.about'), path: '/about' },
    { name: t('menu.departments'), path: '/departments' },
    { name: t('menu.library'), path: '/library' },
    { name: t('menu.hostel'), path: '/hostel' },
    { name: t('menu.events'), path: '/events' },
    { name: t('menu.activities'), path: '/activities' },
    { name: t('menu.notice'), path: '/notice' },
    { name: t('menu.notification'), path: '/notifications' },
    { name: t('menu.alumni'), path: '/alumni' },
    { name: t('menu.location'), path: '/location' },
    { name: t('menu.gallery'), path: '/gallery' }
  ];
  const [scrolled, setScrolled] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [count, setCount] = useState(0);
  const contactRef = useRef(null);
  const location = useLocation();  // 👈 HERE
  

  useEffect(() => {
    // notification check logic
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (contactRef.current && !contactRef.current.contains(event.target)) {
        setShowContact(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔔 Fetch unseen notifications periodically and on navigation
useEffect(() => {
  const checkNewNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notifications");

      if (res.data.length === 0) {
        setCount(0);
        return;
      }

      const lastSeen = localStorage.getItem("lastSeenNotification");

      // 🟢 If on notifications page, mark everything seen and clear badge
      if (location.pathname === "/notifications") {
        if (res.data.length > 0) {
          localStorage.setItem("lastSeenNotification", res.data[0].createdAt);
        }
        setCount(0);
        return;
      }

      // 🔴 Compute number of unseen notifications
      let unseen = 0;
      if (!lastSeen) {
        unseen = res.data.length;
      } else {
        unseen = res.data.filter(n => new Date(n.createdAt) > new Date(lastSeen)).length;
      }
      setCount(unseen);

    } catch (error) {
      console.error(error);
    }
  };

  // initial and then every 10 seconds
  checkNewNotifications();
  const intervalId = setInterval(checkNewNotifications, 10000);
  return () => clearInterval(intervalId);

}, [location]);
  return (
    <>
      {/* ================= COLLEGE HEADER ================= */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-8 border-b">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 px-6">

          <img
            src={logo}
            alt="College Logo"
            className="h-24 w-24 rounded-full shadow-md"
          />

          <div className="text-center space-y-2">
            <h3 className="text-black text-base md:text-lg font-semibold tracking-wide">
              JSS Mahavidyapeetha
            </h3>

            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 tracking-wide leading-tight">
              JSS POLYTECHNIC FOR WOMEN
            </h1>

            <p className="text-black text-sm md:text-base font-medium">
              Mysuru - 570 006
            </p>
          </div>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-blue-900 dark:bg-gray-800 shadow-lg py-2" : "bg-blue-800 dark:bg-gray-700 py-3"
        }`}
      >
        <div className="w-full flex items-center justify-between px-6">

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex gap-2 items-center mx-auto">
            {menuItems.map((item, index) => (
              <div key={index} className="relative">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-semibold transition ${
                      isActive
                        ? "bg-white text-blue-800"
                        : "text-white hover:bg-white hover:text-blue-800"
                    }`
                  }
                >
                  {item.name}
                </NavLink>

                {/* 🔴 Badge ONLY for Notification */}
                {item.name === "Notification" && count > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {count}
                  </span>
                )}
              </div>
            ))}

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className="px-2 py-1 rounded-md text-white hover:bg-white hover:text-blue-800 transition"
              title="Toggle dark/light"
            >
              {darkMode ? "🌞" : "🌜"}
            </button>

            {/* LANGUAGE SELECTOR */}
            <select
              value={lang}
              onChange={(e) => changeLanguage(e.target.value)}
              className="mx-2 bg-transparent text-white border border-white rounded px-2 py-1 text-sm"
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            {/* CONTACT DROPDOWN */}
            <div className="relative" ref={contactRef}>
              <button
                onClick={() => setShowContact(!showContact)}
                className="px-3 py-2 rounded-md text-sm font-semibold text-white hover:bg-white hover:text-blue-800 transition"
              >
                {t('contact.title')}
              </button>

              {showContact && (
                <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-gray-800 dark:text-white text-black rounded-lg shadow-lg p-4 z-50">
                  <h3 className="font-semibold text-lg mb-2">{t('contact.title')}</h3>
                  <p className="text-sm mb-1">{t('contact.address')}</p>
                  <p className="text-sm mb-1">{t('contact.phone')}</p>
                  <p className="text-sm mb-1">{t('contact.email')}</p>
                  <p className="text-sm">{t('contact.hours')}</p>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden text-white text-3xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="lg:hidden bg-blue-900 dark:bg-gray-800 px-4 py-4 space-y-2">
            {/* theme toggle */}
            <button
              onClick={toggleTheme}
              className="text-white text-xl mb-2"
              title="Toggle dark/light"
            >
              {darkMode ? "🌞" : "🌜"}
            </button>

            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-md font-semibold transition ${
                    isActive
                      ? "bg-white text-blue-800"
                      : "text-white hover:bg-white hover:text-blue-800"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <div className="border-t border-blue-700 mt-4 pt-4 text-white text-sm">
              <p className="font-semibold mb-1">Contact Us</p>
              <p>📍 Mysuru, Karnataka</p>
              <p>📞 +91 98765 43210</p>
              <p>📧 info@jsspolytechnic.edu.in</p>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;