
import React from "react";
import {
  FaCalendarAlt,
  FaArrowRight,
  FaBookOpen,
  FaHands,
  FaLeaf,
  FaHandsHelping,
  FaShieldAlt,
  FaUserShield,
  FaVideo,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

import background from "../assets/backgroundvideo2.mp4";
import aboutImage from "../assets/aboutmosque.png";
import serviceImage from "../assets/services.png";
import appointmentImage from "../assets/AppointmentToday.png";

// ==========================================
// HOMEPAGE TRANSLATIONS
// ==========================================

const translations = {
  en: {
    // HERO
    heroSubtitle: "Seek • Learn • Heal",
    heroTitle1: "A Journey of",
    heroTitle2: "Knowledge, Healing &",
    heroTitle3: "Spiritual Growth",
    heroDesc:
      "Discover the light of Islamic teachings, the guidance of Sufism and the blessings of authentic Hikmat.",
    heroCtaExplore: "Explore Our Knowledge",
    heroCtaAppointment: "Book an Appointment",

    // ABOUT
    aboutSubheading: "Welcome to Our Website",
    aboutTitle: "Guidance for a Better Life",
    aboutDesc:
      "We are dedicated to spreading the message of peace, love and spiritual well-being through Islamic knowledge, Sufi wisdom and traditional Hikmat. Our mission is to help you find peace in your heart, solve life's challenges and move towards Allah.",
    aboutCta: "Know More About Us",

    card1Title: "Islamic Knowledge",
    card1Sub: "Learn with wisdom",
    card2Title: "Spiritual Guidance",
    card2Sub: "Find inner peace",
    card3Title: "Hikmat & Healing",
    card3Sub: "Live a healthy life",

    // SERVICES
    servicesHeading: "Our Services",
    servicesSubheading:
      "Professional and trusted services for your spiritual and personal well-being",

    service1Title: "Istikhara Consultation",
    service1Desc: "Get guidance for important decisions",

    service2Title: "Ruqyah Service",
    service2Desc: "Protection from negative energies",

    service3Title: "Spiritual Healing",
    service3Desc: "Find peace & recovery",

    service4Title: "Personalized Guidance",
    service4Desc: "One-to-one support",

    service5Title: "Online Consultation",
    service5Desc: "Get help from anywhere",

    servicesCta: "View All Services",

    // ARTICLES
    articlesHeading: "Latest Articles & Updates",
    articlesSubheading:
      "Stay informed with our latest articles and spiritual insights",

    article1Title: "The Importance of Quran in Our Daily Life",
    article2Title: "How to Find Peace in a Busy Life",
    article3Title: "Benefits of Herbal Remedies",

    article1Date: "Nov 2, 2025",
    article2Date: "Oct 28, 2025",
    article3Date: "Oct 25, 2025",

    readMore: "Read More",

    // APPOINTMENT BANNER
    bannerHeading: "Book an Appointment Today",
    bannerSubheading:
      "Get personal guidance and consultation from our team",
    bannerCta: "Book Now",
  },

  hi: {
    // HERO
    heroSubtitle: "तलाश • सीखें • शिफा पाएं",
    heroTitle1: "ज्ञान, शिफा और",
    heroTitle2: "आध्यात्मिक विकास की",
    heroTitle3: "एक अनमोल यात्रा",
    heroDesc:
      "इस्लामी शिक्षाओं के प्रकाश, सूफी मार्गदर्शन और प्रामाणिक हिकमत की बरकतों की खोज करें।",
    heroCtaExplore: "हमारा ज्ञान अन्वेषण करें",
    heroCtaAppointment: "अपॉइंटमेंट बुक करें",

    // ABOUT
    aboutSubheading: "हमारी वेबसाइट पर आपका स्वागत है",
    aboutTitle: "बेहतर जीवन के लिए मार्गदर्शन",
    aboutDesc:
      "हम इस्लामी ज्ञान, सूफी विवेक और पारंपरिक हिकमत के माध्यम से शांति, प्रेम और आध्यात्मिक कल्याण का संदेश फैलाने के लिए समर्पित हैं। हमारा मिशन आपको अपने दिल में सुकून पाने, जीवन की चुनौतियों को हल करने और अल्लाह की तरफ बढ़ने में मदद करना है।",
    aboutCta: "हमारे बारे में और जानें",

    card1Title: "इस्लामी ज्ञान",
    card1Sub: "ज्ञान के साथ सीखें",
    card2Title: "आध्यात्मिक मार्गदर्शन",
    card2Sub: "आंतरिक शांति पाएं",
    card3Title: "हिकमत और शिफा",
    card3Sub: "एक स्वस्थ जीवन जिएं",

    // SERVICES
    servicesHeading: "हमारी सेवाएं",
    servicesSubheading:
      "आपके आध्यात्मिक और व्यक्तिगत कल्याण के लिए पेशेवर और विश्वसनीय सेवाएं",

    service1Title: "इस्तिखारा परामर्श",
    service1Desc: "महत्वपूर्ण निर्णयों के लिए मार्गदर्शन प्राप्त करें",

    service2Title: "रुक्याह सेवा",
    service2Desc: "नकारात्मक प्रभावों से सुरक्षा",

    service3Title: "आध्यात्मिक उपचार (शिफा)",
    service3Desc: "शांति और स्वास्थ्य लाभ पाएं",

    service4Title: "व्यक्तिगत मार्गदर्शन",
    service4Desc: "एक-से-एक विशेष सहायता",

    service5Title: "ऑनलाइन परामर्श",
    service5Desc: "कहीं से भी सहायता प्राप्त करें",

    servicesCta: "सभी सेवाएं देखें",

    // ARTICLES
    articlesHeading: "नवीनतम लेख और अपडेट",
    articlesSubheading:
      "हमारे नवीनतम लेखों और आध्यात्मिक जानकारियों से जुड़े रहें",

    article1Title: "हमारे दैनिक जीवन में कुरान का महत्व",
    article2Title: "व्यस्त जीवन में शांति कैसे पाएं",
    article3Title: "हर्बल उपचार के लाभ",

    article1Date: "2 नवंबर, 2025",
    article2Date: "28 अक्टूबर, 2025",
    article3Date: "25 अक्टूबर, 2025",

    readMore: "और पढ़ें",

    // APPOINTMENT BANNER
    bannerHeading: "आज ही अपॉइंटमेंट बुक करें",
    bannerSubheading:
      "हमारी टीम से व्यक्तिगत मार्गदर्शन और परामर्श प्राप्त करें",
    bannerCta: "अभी बुक करें",
  },
};

// ==========================================
// 1. HERO SECTION
// ==========================================

const HeroSection = ({ t }) => {
  return (
    <section className="w-full bg-[#061d14]">
      <div className="relative mx-auto w-full max-w-[1800px] overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={background} type="video/mp4" />
          Your browser does not support video.
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-[#002619]/90 via-[#002619]/60 to-[#002619]/20" />

        <div className="relative z-10 flex min-h-[430px] items-center px-6 py-12 sm:min-h-[480px] sm:px-12 lg:min-h-[min(45vw,650px)] lg:px-20">

          <div className="w-full max-w-[540px] text-white">

            <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.22em] text-[#d9ae58] sm:text-sm">
              <span className="h-[1px] w-8 bg-[#c99a43]" />
              <span>{t.heroSubtitle}</span>
              <span className="h-[1px] w-8 bg-[#c99a43]" />
            </div>

            <h1 className="mb-5 font-serif text-3xl font-medium leading-[1.15] text-[#fff9eb] sm:text-4xl lg:text-[48px]">
              {t.heroTitle1}
              <br />
              {t.heroTitle2}
              <br />
              {t.heroTitle3}
            </h1>

            <p className="mb-7 max-w-[440px] text-sm leading-6 text-[#f0e9d9] sm:text-base">
              {t.heroDesc}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

              <Link
                to="/knowledge"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#e8b65b] to-[#f5d38b] px-5 py-3 text-sm font-semibold text-[#38240b] shadow-lg transition-all duration-300 hover:brightness-110"
              >
                {t.heroCtaExplore}
                <FaArrowRight className="text-xs" />
              </Link>

              <Link
                to="/appointment"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-[#d6aa59]/70 bg-[#082b20]/60 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#d6aa59]/15"
              >
                <FaCalendarAlt className="text-[#e6bd70]" />
                {t.heroCtaAppointment}
              </Link>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 2. ABOUT SECTION
// ==========================================

const AboutSection = ({ t }) => {
  const features = [
    {
      icon: <FaBookOpen />,
      title: t.card1Title,
      sub: t.card1Sub,
    },
    {
      icon: <FaHands />,
      title: t.card2Title,
      sub: t.card2Sub,
    },
    {
      icon: <FaLeaf />,
      title: t.card3Title,
      sub: t.card3Sub,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#fcf8ed] px-4 py-12 font-sans sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">

          {/* IMAGE */}
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="relative aspect-[4/5] w-full max-w-[340px] p-2 sm:max-w-[380px]">

              <div
                className="h-full w-full bg-gradient-to-b from-[#d4af37] via-[#c59b27] to-[#8a6810] p-[3px] shadow-xl"
                style={{
                  clipPath:
                    "polygon(0% 100%, 0% 25%, 15% 12%, 35% 3%, 50% 0%, 65% 3%, 85% 12%, 100% 25%, 100% 100%)",
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden bg-[#fcf8ed]"
                  style={{
                    clipPath:
                      "polygon(0% 100%, 0% 25%, 15% 12%, 35% 3%, 50% 0%, 65% 3%, 85% 12%, 100% 25%, 100% 100%)",
                  }}
                >
                  <img
                    src={aboutImage}
                    alt="Islamic Dome and Guidance"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center text-left lg:col-span-5">

            <div className="mb-3 flex items-center space-x-3 text-xs font-medium tracking-wide text-amber-700 sm:text-sm">
              <span className="h-[1px] w-8 bg-amber-600/60" />
              <span>{t.aboutSubheading}</span>
              <span className="h-[1px] w-8 bg-amber-600/60" />
            </div>

            <h2 className="mb-5 font-serif text-3xl font-bold leading-tight text-amber-950 sm:text-4xl lg:text-[2.6rem]">
              {t.aboutTitle}
            </h2>

            <p className="mb-8 text-sm font-normal leading-relaxed text-amber-950/80 sm:text-base">
              {t.aboutDesc}
            </p>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 rounded-full bg-[#0d3b28] px-6 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#07291b] sm:text-base"
              >
                <span>{t.aboutCta}</span>
                <FaArrowRight className="ml-1 text-xs" />
              </Link>
            </div>
          </div>

          {/* FEATURE CARDS */}
          <div className="flex flex-col space-y-4 lg:col-span-3">

            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 rounded-2xl border border-amber-200/50 bg-white/80 p-4 shadow-sm backdrop-blur-sm sm:p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eecb] text-xl text-[#0d3b28]">
                  {feature.icon}
                </div>

                <div>
                  <h3 className="text-base font-bold leading-snug text-amber-950">
                    {feature.title}
                  </h3>
                  <p className="text-xs font-medium text-amber-800/70">
                    {feature.sub}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 3. SERVICES SECTION
// ==========================================

const ServicesSection = ({ t }) => {
  const servicesData = [
    {
      id: 1,
      title: t.service1Title,
      description: t.service1Desc,
      icon: <FaHandsHelping />,
    },
    {
      id: 2,
      title: t.service2Title,
      description: t.service2Desc,
      icon: <FaShieldAlt />,
    },
    {
      id: 3,
      title: t.service3Title,
      description: t.service3Desc,
      icon: <FaLeaf />,
    },
    {
      id: 4,
      title: t.service4Title,
      description: t.service4Desc,
      icon: <FaUserShield />,
    },
    {
      id: 5,
      title: t.service5Title,
      description: t.service5Desc,
      icon: <FaVideo />,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#fcf8ed] px-4 py-16 font-sans sm:px-6 lg:px-12">

      <div
        className="pointer-events-none absolute inset-0 bg-repeat-x bg-bottom opacity-10"
        style={{
          backgroundImage: `url(${serviceImage})`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="mb-12 text-center">

          <div className="mb-2 flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-amber-700/50" />

            <h2 className="font-serif text-2xl font-bold tracking-wide text-amber-950 sm:text-4xl">
              {t.servicesHeading}
            </h2>

            <span className="h-[1px] w-12 bg-amber-700/50" />
          </div>

          <p className="text-sm font-light text-amber-900/70 sm:text-base">
            {t.servicesSubheading}
          </p>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

          {servicesData.map((service) => (
            <div
              key={service.id}
              className="flex flex-col items-center rounded-2xl border border-amber-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#09261b] text-2xl text-amber-200 shadow-sm">
                {service.icon}
              </div>

              <h3 className="mb-2 font-serif text-base font-bold text-amber-950 sm:text-lg">
                {service.title}
              </h3>

              <p className="text-xs font-normal leading-relaxed text-amber-900/70 sm:text-sm">
                {service.description}
              </p>
            </div>
          ))}

        </div>

        <div className="flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 rounded-xl bg-[#09261b] px-7 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:bg-[#061c13] hover:shadow-lg sm:text-base"
          >
            <span>{t.servicesCta}</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

      </div>
    </section>
  );
};

// ==========================================
// 4. LATEST ARTICLES SECTION
// ==========================================

const LatestArticlesSection = ({ t }) => {
  const articlesData = [
    {
      id: 1,
      title: t.article1Title,
      date: t.article1Date,
      image:
        "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop",
      link: "#article-1",
    },
    {
      id: 2,
      title: t.article2Title,
      date: t.article2Date,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8mpgDdZcIG4lF1S-lmTNXVmPDRHznkSa1rBJhiMkw0Q&s=10",
      link: "#article-2",
    },
    {
      id: 3,
      title: t.article3Title,
      date: t.article3Date,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFt8M5PW514fnzqN40I6z9jDry1C5n-3IDNx9jY-U99Q&s=10",
      link: "#article-3",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#fcf8ed] px-4 py-16 font-sans sm:px-6 lg:px-12">

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="mb-12 text-center">

          <div className="mb-2 flex items-center justify-center space-x-3">
            <span className="h-[1px] w-12 bg-amber-700/50" />

            <h2 className="font-serif text-2xl font-bold tracking-wide text-amber-950 sm:text-4xl">
              {t.articlesHeading}
            </h2>

            <span className="h-[1px] w-12 bg-amber-700/50" />
          </div>

          <p className="text-sm font-light text-amber-900/70 sm:text-base">
            {t.articlesSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

          {articlesData.map((article) => (
            <div
              key={article.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-100/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden sm:h-52">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-grow flex-col justify-between p-6">

                <h3 className="mb-6 font-serif text-lg font-bold leading-snug text-amber-950 transition-colors group-hover:text-amber-700 sm:text-xl">
                  {article.title}
                </h3>

                <div className="flex items-center justify-between border-t border-amber-100/60 pt-4 text-xs sm:text-sm">

                  <div className="flex items-center space-x-2 font-medium text-amber-800/60">
                    <FaCalendarAlt className="text-amber-600/70" />
                    <span>{article.date}</span>
                  </div>

                  <a
                    href={article.link}
                    className="inline-flex items-center space-x-1.5 font-medium text-amber-800 transition-colors hover:text-amber-950"
                  >
                    <span>{t.readMore}</span>
                    <FaArrowRight className="text-[10px]" />
                  </a>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 5. APPOINTMENT BANNER
// ==========================================

const AppointmentBanner = ({ t }) => {
  return (
    <section className="relative w-full overflow-hidden border-y-2 border-[#d4af37] bg-[#031e13] px-4 py-8 sm:px-6 sm:py-10 lg:px-12">

      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-left opacity-30"
        style={{
          backgroundImage: `url(${appointmentImage})`,
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-[#00351f]/40" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

        <div className="flex-1 text-center sm:ml-36 lg:ml-48">

          <h2 className="mb-2 font-serif text-2xl font-semibold tracking-wide text-amber-50 sm:text-3xl lg:text-[2rem]">
            {t.bannerHeading}
          </h2>

          <p className="text-xs font-light text-emerald-100/80 sm:text-sm lg:text-base">
            {t.bannerSubheading}
          </p>

        </div>

        <div className="shrink-0">
          <Link
            to="/appointment"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#cba03a] px-7 py-3 text-sm font-semibold text-amber-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:brightness-110 sm:text-base"
          >
            <FaCalendarAlt />
            <span>{t.bannerCta}</span>
            <FaArrowRight className="text-xs" />
          </Link>
        </div>

      </div>
    </section>
  );
};

// ==========================================
// MAIN HOMEPAGE
// ==========================================

const Homepage = () => {
  const { lang } = useLanguage();

  const t = translations[lang];

  return (
    <>
      <HeroSection t={t} />
      <AboutSection t={t} />
      <ServicesSection t={t} />
      <LatestArticlesSection t={t} />
      <AppointmentBanner t={t} />
    </>
  );
};

export default Homepage;