
import React, { useState } from "react";
import {
  FaHome,
  FaChevronRight,
  FaMosque,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaUser,
  FaTag,
  FaPaperPlane,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
  FaPlus,
  FaMinus,
  FaSpinner,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";
import { createContact } from "../api/api";

// ================= TRANSLATIONS =================

const translations = {
  en: {
    hero: "Contact Us",
    heroText:
      "Get in touch with us for any query, guidance or support. We are here to help you.",
    home: "Home",
    contact: "Contact Us",
    getInTouch: "Get in Touch",
    heading: "Feel Free to Contact Us",
    description:
      "Whether you have a question about our courses, services, or need spiritual guidance, feel free to reach out to us. Our team is always here to assist you.",
    location: "Our Location",
    address: "Ahmedabad, Gujarat, India",
    emailUs: "Email Us",
    officeHours: "Office Hours",
    hours: "Mon – Sat: 9:00 AM – 8:00 PM",
    follow: "Follow Us",
    sendMessage: "Send a Message",
    formText:
      "Fill out the form below and we will get back to you soon.",
    name: "Your Name *",
    email: "Your Email *",
    phone: "Your Phone *",
    subject: "Subject",
    message: "Your Message *",
    send: "Send Message",
    sending: "Sending...",
    guest: "Guest",
    success:
      "Thank you {name}! Your message has been sent successfully.",
    error: "Unable to send your message. Please try again.",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Find quick answers to common questions.",
    faqs: [
      {
        question: "How can I take online courses?",
        answer:
          "You can browse our available courses on the platform, enroll directly, and access all learning materials and video lectures online from anywhere in the world.",
      },
      {
        question: "Do you provide spiritual guidance?",
        answer:
          "Yes, we offer one-on-one spiritual counselling, Istikhara guidance, and consultations with qualified scholars to help you navigate life's challenges.",
      },
      {
        question: "Are your products authentic?",
        answer:
          "All our herbal remedies, spiritual books, and traditional products are genuine, natural, and prepared in accordance with Islamic principles.",
      },
      {
        question: "How can I book an appointment?",
        answer:
          "You can book an appointment by visiting our Spiritual Services or Appointment page, filling out the required details, and selecting your preferred time slot.",
      },
    ],
  },

  hi: {
    hero: "हमसे संपर्क करें",
    heroText:
      "किसी भी सवाल, मार्गदर्शन या सहायता के लिए हमसे संपर्क करें। हम आपकी मदद के लिए यहाँ हैं।",
    home: "होम",
    contact: "संपर्क करें",
    getInTouch: "संपर्क करें",
    heading: "बेझिझक हमसे संपर्क करें",
    description:
      "हमारे कोर्स, सेवाओं या आध्यात्मिक मार्गदर्शन से जुड़े किसी भी सवाल के लिए हमसे संपर्क करें। हमारी टीम आपकी सहायता के लिए हमेशा उपलब्ध है।",
    location: "हमारा पता",
    address: "अहमदाबाद, गुजरात, भारत",
    emailUs: "ईमेल करें",
    officeHours: "कार्यालय का समय",
    hours: "सोमवार – शनिवार: सुबह 9 से रात 8 बजे",
    follow: "हमें फॉलो करें",
    sendMessage: "संदेश भेजें",
    formText:
      "नीचे दिया गया फॉर्म भरें। हम जल्द ही आपसे संपर्क करेंगे।",
    name: "आपका नाम *",
    email: "आपका ईमेल *",
    phone: "आपका फोन नंबर *",
    subject: "विषय",
    message: "आपका संदेश *",
    send: "संदेश भेजें",
    sending: "भेजा जा रहा है...",
    guest: "अतिथि",
    success:
      "धन्यवाद {name}! आपका संदेश सफलतापूर्वक भेज दिया गया है।",
    error: "आपका संदेश नहीं भेजा जा सका। कृपया दोबारा कोशिश करें।",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqSubtitle: "सामान्य सवालों के तुरंत जवाब पाएँ।",
    faqs: [
      {
        question: "मैं ऑनलाइन कोर्स कैसे कर सकता हूँ?",
        answer:
          "आप वेबसाइट पर उपलब्ध कोर्स देख सकते हैं, अपनी पसंद के कोर्स में दाखिला ले सकते हैं और दुनिया में कहीं से भी ऑनलाइन पढ़ाई और वीडियो लेक्चर देख सकते हैं।",
      },
      {
        question: "क्या आप आध्यात्मिक मार्गदर्शन देते हैं?",
        answer:
          "हाँ, हम व्यक्तिगत आध्यात्मिक परामर्श, इस्तिखारा मार्गदर्शन और योग्य विद्वानों से परामर्श की सुविधा प्रदान करते हैं।",
      },
      {
        question: "क्या आपके उत्पाद असली हैं?",
        answer:
          "हमारे हर्बल उत्पाद, आध्यात्मिक पुस्तकें और पारंपरिक वस्तुएँ प्राकृतिक और प्रामाणिक हैं तथा इस्लामी सिद्धांतों के अनुसार तैयार की जाती हैं।",
      },
      {
        question: "मैं अपॉइंटमेंट कैसे बुक कर सकता हूँ?",
        answer:
          "आप हमारी Spiritual Services या Appointment पेज पर जाकर फॉर्म भर सकते हैं और अपनी पसंद का समय चुनकर अपॉइंटमेंट बुक कर सकते हैं।",
      },
    ],
  },
};

// ================= HERO =================

const ContactHeroBanner = ({ t }) => (
  <section className="relative w-full min-h-[400px] sm:min-h-[460px] lg:min-h-[500px] bg-[#031e13] font-sans overflow-hidden border-y border-[#d4af37]/40">
    <div className="absolute inset-y-0 right-0 w-full lg:w-2/3">
      <img
        src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2000&auto=format&fit=crop"
        alt="Grand Mosque"
        className="w-full h-full object-cover"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, #031e13 0%, rgba(3,30,19,0.9) 38%, rgba(3,30,19,0.45) 68%, transparent 100%)",
        }}
      />
    </div>

    <div className="absolute top-0 left-12 sm:left-24 lg:left-36 z-20 hidden sm:flex space-x-8 lg:space-x-12 pointer-events-none">
      {[1, 2].map((item) => (
        <div
          key={item}
          className={`flex flex-col items-center ${
            item === 2 ? "pt-14" : ""
          }`}
        >
          <div className="w-[1.5px] h-28 bg-gradient-to-b from-[#d4af37]/40 to-[#ebd082]" />

          <div className="w-10 h-16 rounded-xl border-2 border-[#ebd082] bg-gradient-to-b from-amber-300/50 via-amber-400/80 to-amber-500/50 shadow-[0_0_25px_rgba(235,208,130,0.85)] flex items-center justify-center">
            <div className="w-2.5 h-5 rounded-full bg-amber-100 blur-[1px]" />
          </div>
        </div>
      ))}
    </div>

    <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-14 flex flex-col items-center justify-center text-center min-h-[400px] sm:min-h-[460px] lg:min-h-[500px]">
      <div className="flex items-center space-x-3 mb-2">
        <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent to-[#d4af37]" />

        <FaMosque className="text-[#ebd082]" />

        <span className="w-12 sm:w-20 h-px bg-gradient-to-l from-transparent to-[#d4af37]" />
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#f6e29c] via-[#ebd082] to-[#c99b32] tracking-wide mb-3">
        {t.hero}
      </h1>

      <p className="text-emerald-100/90 font-serif italic text-sm sm:text-base lg:text-lg max-w-md mb-8">
        {t.heroText}
      </p>

      <div className="inline-flex items-center space-x-2.5 bg-[#062b1c]/90 border border-[#d4af37]/80 rounded-full px-5 py-2 text-xs sm:text-sm shadow-lg">
        <FaHome className="text-[#ebd082]" />

        <a href="/" className="text-amber-50 hover:text-[#ebd082]">
          {t.home}
        </a>

        <FaChevronRight className="text-[#ebd082]/80 text-[10px]" />

        <span className="text-[#ebd082] font-semibold">
          {t.contact}
        </span>
      </div>
    </div>
  </section>
);

// ================= CONTACT FORM =================

const ContactFormSection = ({ t }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [responseType, setResponseType] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ================= SUBMIT CONTACT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setResponseMessage("");
    setResponseType("");

    try {
      await createContact(formData);

      setResponseType("success");

      setResponseMessage(
        t.success.replace("{name}", formData.name || t.guest)
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setResponseType("error");
      setResponseMessage(error.message || t.error);
    } finally {
      setLoading(false);
    }
  };

  // ================= CONTACT DETAILS =================

  const details = [
    {
      icon: <FaMapMarkerAlt />,
      title: t.location,
      text: t.address,
    },
    {
      icon: <FaEnvelope />,
      title: t.emailUs,
      text: "info@yourname.com",
    },
    {
      icon: <FaClock />,
      title: t.officeHours,
      text: t.hours,
    },
  ];

  // ================= SOCIAL LINKS =================

  const socials = [
    { icon: <FaYoutube />, link: "#youtube" },
    { icon: <FaFacebookF />, link: "#facebook" },
    { icon: <FaInstagram />, link: "#instagram" },
    { icon: <FaTwitter />, link: "#twitter" },
    { icon: <FaWhatsapp />, link: "#whatsapp" },
  ];

  // ================= FORM FIELDS =================

  const fields = [
    {
      name: "name",
      placeholder: t.name,
      icon: <FaUser />,
      type: "text",
      required: true,
    },
    {
      name: "email",
      placeholder: t.email,
      icon: <FaEnvelope />,
      type: "email",
      required: true,
    },
    {
      name: "phone",
      placeholder: t.phone,
      icon: <FaPhoneAlt />,
      type: "tel",
      required: true,
    },
    {
      name: "subject",
      placeholder: t.subject,
      icon: <FaTag />,
      type: "text",
      required: false,
    },
  ];

  return (
    <section className="w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

        {/* LEFT SIDE */}

        <div className="lg:col-span-5">
          <div className="flex items-center space-x-3 mb-3">
            <span className="w-10 h-px bg-[#d4af37]" />

            <span className="text-[#c99b32] text-xs sm:text-sm font-semibold tracking-widest uppercase font-serif">
              {t.getInTouch}
            </span>

            <span className="w-10 h-px bg-[#d4af37]" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#09261b] mb-4">
            {t.heading}
          </h2>

          <p className="text-amber-950/80 text-xs sm:text-sm leading-relaxed mb-8">
            {t.description}
          </p>

          <div className="space-y-4 mb-8">
            {details.map((item) => (
              <div
                key={item.title}
                className="bg-[#f7f2e1] border border-[#d4af37]/40 rounded-2xl p-4 flex items-center space-x-4 shadow-sm hover:border-[#d4af37]"
              >
                <div className="w-10 h-10 rounded-full bg-[#09261b] text-[#ebd082] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h4 className="font-serif font-bold text-[#09261b] text-xs sm:text-sm">
                    {item.title}
                  </h4>

                  <p className="text-amber-950/75 text-xs">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-3 mb-4 max-w-xs">
            <span className="text-[#09261b] text-xs font-serif font-bold tracking-wider uppercase whitespace-nowrap">
              {t.follow}
            </span>

            <span className="flex-grow h-px bg-[#d4af37]/70" />
          </div>

          <div className="flex space-x-3">
            {socials.map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                aria-label="Social media"
                className="w-9 h-9 rounded-full bg-[#09261b] hover:bg-[#061c13] text-[#ebd082] flex items-center justify-center text-sm shadow-sm transition-all hover:scale-110"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}

        <div className="lg:col-span-7">
          <div
            className="relative rounded-3xl border-2 border-[#d4af37]/80 shadow-2xl overflow-hidden p-6 sm:p-8 lg:p-10 text-white"
            style={{
              background:
                "linear-gradient(135deg, #02180f 0%, #05291a 55%, #031e13 100%)",
            }}
          >
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#d4af37]/60" />

            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#d4af37]/60" />

            <div className="relative z-10">
              <div className="text-center mb-6">
                <div className="inline-flex items-center space-x-2 text-[#ebd082] mb-1">
                  <FaEnvelope className="text-lg" />

                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-amber-50">
                    {t.sendMessage}
                  </h3>
                </div>

                <p className="text-emerald-100/75 text-xs sm:text-sm">
                  {t.formText}
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-5"
              >
                {/* INPUT FIELDS */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fields.map((field) => (
                    <div key={field.name} className="relative">
                      <span className="absolute top-3.5 left-3.5 text-[#09261b]/70 text-xs">
                        {field.icon}
                      </span>

                      <input
                        type={field.type}
                        name={field.name}
                        required={field.required}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        disabled={loading}
                        className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/50 rounded-xl pl-9 pr-3.5 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37] disabled:opacity-60"
                      />
                    </div>
                  ))}
                </div>

                {/* MESSAGE FIELD */}

                <div className="relative">
                  <FaEnvelope className="absolute top-3.5 left-3.5 text-[#09261b]/70 text-xs" />

                  <textarea
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.message}
                    disabled={loading}
                    className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/50 rounded-2xl pl-9 pr-3.5 pt-3 pb-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37] resize-none disabled:opacity-60"
                  />
                </div>

                {/* SUCCESS / ERROR MESSAGE */}

                {responseMessage && (
                  <div
                    role="alert"
                    className={`rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 ${
                      responseType === "success"
                        ? "bg-green-100 text-green-800 border border-green-300"
                        : "bg-red-100 text-red-800 border border-red-300"
                    }`}
                  >
                    {responseType === "success" ? (
                      <FaCheckCircle className="shrink-0 text-base" />
                    ) : (
                      <FaExclamationCircle className="shrink-0 text-base" />
                    )}

                    <span>{responseMessage}</span>
                  </div>
                )}

                {/* SUBMIT BUTTON WITH ROUND LOADER */}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#c99b32] hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed text-[#031e13] font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-lg border border-amber-200/80 flex items-center justify-center gap-2.5 transition-all"
                >
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin text-lg" />
                      <span>{t.sending}</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-sm" />
                      <span>{t.send}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= FAQ =================

const ContactFAQSection = ({ t }) => {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#09261b] tracking-wide mb-2">
            {t.faqTitle}
          </h2>

          <p className="text-xs sm:text-sm text-amber-950/75 font-medium">
            {t.faqSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {t.faqs.map((faq, index) => {
            const isOpen = openId === index;

            return (
              <div
                key={index}
                className="bg-[#f7f2e1] border border-[#d4af37]/40 rounded-2xl overflow-hidden shadow-sm hover:border-[#d4af37]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between space-x-4 hover:bg-amber-100/50"
                >
                  <span className="font-serif font-bold text-amber-950 text-xs sm:text-sm lg:text-base">
                    {faq.question}
                  </span>

                  <span className="w-8 h-8 rounded-full border border-[#d4af37]/70 bg-amber-50 text-[#09261b] flex items-center justify-center text-xs shrink-0">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-amber-950/80 leading-relaxed border-t border-amber-200/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ================= MAIN PAGE =================

const Contactpage = () => {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.en;

  return (
    <>
      <ContactHeroBanner t={t} />
      <ContactFormSection t={t} />
      <ContactFAQSection t={t} />
    </>
  );
};

export default Contactpage;
