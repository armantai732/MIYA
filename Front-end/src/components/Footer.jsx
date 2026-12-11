
import React from "react";
import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaMosque,
  FaEnvelope,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import background from "../assets/background1.png";

// ================= TRANSLATIONS =================

const translations = {
  en: {
    brandName: "YOUR NAME",
    brandSubtitle: "Spiritual Guidance & Hikmat",
    tagline: "Spreading peace, knowledge and healing for a better tomorrow.",
    quickLinks: "Quick Links",
    usefulLinks: "Useful Links",
    contact: "Contact Us",
    appointment: "Book an Appointment",
    newsletter: "Subscribe to our Newsletter",
    emailPlaceholder: "Your Email Address",
    subscribe: "Subscribe",
    copyright: "© 2026 Your Name. All Rights Reserved.",
    faith: "Faith",
    knowledge: "Knowledge",
    healing: "Healing",
    designed: "Designed with",
    humanity: "for Humanity",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      donate: "Donate",
    },
  },

  hi: {
    brandName: "आपका नाम",
    brandSubtitle: "आध्यात्मिक मार्गदर्शन और हिकमत",
    tagline: "बेहतर कल के लिए शांति, ज्ञान और उपचार का प्रसार।",
    quickLinks: "महत्वपूर्ण लिंक",
    usefulLinks: "उपयोगी लिंक",
    contact: "संपर्क करें",
    appointment: "अपॉइंटमेंट बुक करें",
    newsletter: "हमारे न्यूज़लेटर से जुड़ें",
    emailPlaceholder: "अपना ईमेल पता लिखें",
    subscribe: "सब्सक्राइब करें",
    copyright: "© 2026 आपका नाम। सर्वाधिकार सुरक्षित।",
    faith: "ईमान",
    knowledge: "ज्ञान",
    healing: "उपचार",
    designed: "बनाया गया",
    humanity: "इंसानियत के लिए",
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएँ",
      donate: "दान करें",
    },
  },
};

// ================= FOOTER =================

const Footer = () => {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.en;

  const socialLinks = [
    { icon: <FaYoutube />, label: "YouTube" },
    { icon: <FaFacebookF />, label: "Facebook" },
    { icon: <FaInstagram />, label: "Instagram" },
    { icon: <FaWhatsapp />, label: "WhatsApp" },
  ];

  const quickLinks = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.about, path: "/about" },
    { name: t.nav.services, path: "/services" },
  ];

  const usefulLinks = [
    { name: t.appointment, path: "/appointment" },
    { name: t.nav.donate, path: "/donate" },
  ];

  const linkStyle =
    "hover:text-amber-300 transition-colors text-xs sm:text-sm";

  return (
    <footer className="relative w-full bg-[#031e13] text-white pt-16 pb-8 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden border-t border-[#d4af37]/30">

      {/* Background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-900/60">

          {/* BRAND */}
          <div className="lg:col-span-2 flex flex-col space-y-4">

            <div className="flex items-center space-x-3">
              <FaMosque className="text-amber-300 text-3xl" />

              <div>
                <h2 className="text-xl font-serif font-bold text-amber-100 tracking-wide">
                  {t.brandName}
                </h2>
                <p className="text-[10px] text-amber-300/80 tracking-wider">
                  {t.brandSubtitle}
                </p>
              </div>
            </div>

            <p className="text-emerald-100/70 text-xs sm:text-sm max-w-sm leading-relaxed">
              {t.tagline}
            </p>

            <div className="flex items-center space-x-3 pt-2">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="w-8 h-8 rounded-full bg-emerald-900/60 border border-amber-300/30 flex items-center justify-center text-amber-200 hover:bg-amber-300 hover:text-amber-950 transition-colors text-sm"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-serif font-bold text-amber-100 text-base mb-2">
              {t.quickLinks}
            </h3>

            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path} className={linkStyle}>
                › {item.name}
              </Link>
            ))}
          </div>

          {/* USEFUL LINKS */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-serif font-bold text-amber-100 text-base mb-2">
              {t.usefulLinks}
            </h3>

            {usefulLinks.map((item) => (
              <Link key={item.path} to={item.path} className={linkStyle}>
                › {item.name}
              </Link>
            ))}
          </div>

          {/* CONTACT & NEWSLETTER */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-serif font-bold text-amber-100 text-base mb-2">
              {t.contact}
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-emerald-100/80">
              <p className="flex items-center space-x-2">
                <FaEnvelope className="text-amber-300 shrink-0" />
                <span>info@yourname.com</span>
              </p>

              <p className="flex items-start space-x-2">
                <FaMapMarkerAlt className="text-amber-300 shrink-0 mt-1" />
                <span>Ahmedabad, Gujarat, India</span>
              </p>
            </div>

            {/* NEWSLETTER */}
            <div className="pt-2">
              <p className="text-xs font-medium text-amber-100 mb-2">
                {t.newsletter}
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="email"
                  placeholder={t.emailPlaceholder}
                  className="bg-white/90 text-amber-950 text-xs px-3 py-2.5 rounded-lg outline-none w-full min-w-0"
                />

                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-200 to-amber-400 hover:brightness-105 text-amber-950 font-semibold text-xs px-4 py-2.5 rounded-lg transition-all shrink-0"
                >
                  {t.subscribe}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-emerald-100/60 space-y-4 md:space-y-0">

          <p>{t.copyright}</p>

          <div className="flex items-center space-x-3 text-amber-300/80">
            <span>{t.faith}</span>
            <span>•</span>
            <span>{t.knowledge}</span>
            <span>•</span>
            <span>{t.healing}</span>
          </div>

          <div className="flex items-center space-x-1">
            <span>{t.designed}</span>
            <FaHeart className="text-red-500 text-[10px]" />
            <span>{t.humanity}</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;