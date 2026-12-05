import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// translation resources
const resources = {
  en: {
    translation: {
      menu: {
        home: 'Home',
        about: 'About',
        departments: 'Departments',
        library: 'Library',
        hostel: 'Hostel',
        events: 'Events',
        activities: 'Activities',
        notice: 'Notice',
        notification: 'Notification',
        alumni: 'Alumni',
        location: 'Location',
        gallery: 'Gallery'
      },
      contact: {
        title: 'Contact Us',
        address: '📍 JSS Polytechnic For Women, Mysuru, Karnataka',
        phone: '📞 +91 98765 43210',
        email: '📧 info@jsspolytechnic.edu.in',
        hours: '🕒 Mon – Fri (9:00 AM – 5:00 PM)'
      },
      notification: {
        title: '🔔 Notifications',
        noNew: 'No new notifications'
      },
      noticePage: {
        titlePlaceholder: 'Notice Title',
        messagePlaceholder: 'Notice Message',
        sendButton: 'Send Notice',
        noNotices: 'No notices available'
      },
      admin: {
        manageEvents: 'Manage Events',
        registrations: 'Registrations',
        manageNotices: 'Manage Notices',
        logout: 'Logout',
        uploadNotice: 'Upload Notice',
        noticeSection: '📢 Notice Upload Section',
        uploadNoticeButton: 'Upload Notice'
      },
      footer: {
        copyright: '© 2026 JSS Women’s Polytechnic. All Rights Reserved.',
        designed: 'Designed by InfoBridge❤️'
      }
    }
  },
  hi: {
    translation: {
      menu: {
        home: 'होम',
        about: 'के बारे में',
        departments: 'विभाग',
        library: 'पुस्तकालय',
        hostel: 'छात्रावास',
        events: 'घटनाक्रम',
        activities: 'गतिविधियाँ',
        notice: 'नोटिस',
        notification: 'सूचनाएँ',
        alumni: 'पूर्व छात्र',
        location: 'स्थान',
        gallery: 'गेलरी'
      },
      contact: {
        title: 'संपर्क करें',
        address: '📍 जेएसएस पॉलिटेक्निक फॉर वुमेन, मैसूर, कर्नाटक',
        phone: '📞 +91 98765 43210',
        email: '📧 info@jsspolytechnic.edu.in',
        hours: '🕒 सोम – शुक्र (9:00 AM – 5:00 PM)'
      },
      notification: {
        title: '🔔 सूचनाएँ',
        noNew: 'कोई नई सूचना नहीं'
      },
      noticePage: {
        titlePlaceholder: 'नोटिस शीर्षक',
        messagePlaceholder: 'नोटिस संदेश',
        sendButton: 'नोटिस भेजें',
        noNotices: 'कोई नोटिस उपलब्ध नहीं'
      },
      admin: {
        manageEvents: 'घटनाओं का प्रबंधन',
        registrations: 'पंजीकरण',
        manageNotices: 'नोटिस का प्रबंधन',
        logout: 'लॉगआउट',
        uploadNotice: 'नोटिस अपलोड करें',
        noticeSection: '📢 नोटिस अपलोड सेक्शन',
        uploadNoticeButton: 'नोटिस अपलोड करें'
      },
      footer: {
        copyright: '© 2026 जेएसएस वीमेन पॉलिटेक्निक। सभी अधिकार सुरक्षित।',
        designed: 'डिज़ाइन किया गया InfoBridge द्वारा❤️'
      }
    }
  },
  kn: {
    translation: {
      menu: {
        home: 'ಮುಖ್ಯ ಪುಟ',
        about: 'ನಮ್ಮ ಬಗ್ಗೆ',
        departments: 'ವಿಭಾಗಗಳು',
        library: 'ಪುಸ್ತಕಾಲಯ',
        hostel: 'ಹಾಸ್ಟೆಲ್',
        events: 'ಕಾರ್ಯಕ್ರಮಗಳು',
        activities: 'ಚಟುವಟಿಕೆಗಳು',
        notice: 'ನೋಟೀಸ್',
        notification: 'ಸೂಚನೆಗಳು',
        alumni: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿಗಳು',
        location: 'ಸ್ಥಳ',
        gallery: 'ಗ್ಯಾಲರಿ'
      },
      contact: {
        title: 'ಸಂಪರ್ಕಿಸಿ',
        address: '📍 ಜೆಎಸ್ ಎಸ್ ಪೋಲೀಟೆಕ್ನಿಕ್ ಫಾರ್ ವುಮನ್, ಮೈಸೂರು, ಕರ್ನಾಟಕ',
        phone: '📞 +91 98765 43210',
        email: '📧 info@jsspolytechnic.edu.in',
        hours: '🕒 ಸೋಮವಾರ – ಶುಕ್ರವಾರ (9:00 AM – 5:00 PM)'
      },
      notification: {
        title: '🔔 ಸೂಚನೆಗಳು',
        noNew: 'ಹೊಸ ಸೂಚನೆಗಳಿಲ್ಲ'
      },
      noticePage: {
        titlePlaceholder: 'ಕೇಳಿಕೆ ಶೀರ್ಷಿಕೆ',
        messagePlaceholder: 'ಸಂದೇಶ',
        sendButton: 'ಸೂಚನೆ ರವಾನಿಸಿ',
        noNotices: 'ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ'
      },
      admin: {
        manageEvents: 'ಕಾರ್ಯಕ್ರಮ ನಿರ್ವಹಣೆ',
        registrations: 'ನೋಂದಣಿ',
        manageNotices: 'ಸೂಚನೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
        logout: 'ಲಾಗ್ ಔಟ್',
        uploadNotice: 'ಸೂಚನೆ ಅಪ್ಲೋಡ್ ಮಾಡಿ',
        noticeSection: '📢 ಸೂಚನೆ ಅಪ್ಲೋಡ್ ವಿಭಾಗ',
        uploadNoticeButton: 'ಸೂಚನೆ ಅಪ್ಲೋಡ್ ಮಾಡಿ'
      },
      footer: {
        copyright: '© 2026 ಜೆಎಸ್ ಎಸ್ ವುಮೆನ್ಸ್ ಪಾಲಿಟೆಕ್ನಿಕ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
        designed: 'InfoBridge ರಚಿಸಿದ❤️'
      }
    }
  }
};

// initialize i18next
i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('language') || 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false // react already safes from xss
  }
});

export default i18n;