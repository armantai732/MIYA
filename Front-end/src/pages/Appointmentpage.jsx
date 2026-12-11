
import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaArrowRight,
  FaMosque,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaStar,
  FaChevronDown,
  FaPaperPlane,
  FaInfoCircle,
  FaClock,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaRegClock,
  FaRegCheckCircle,
  FaAngleDoubleRight,
  FaPlus,
  FaMinus,
  FaShieldAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:8080/api"
).replace(/\/$/, "");

const timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "04:00 PM"];

const servicesList = [
  "Istikhara Guidance",
  "Ruqyah Support",
  "Spiritual Counseling",
  "Personal Guidance",
  "Online Consultation",
  "Islamic Lifestyle Guidance",
];

const mosqueImage =
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2000&auto=format&fit=crop";

const Appointmentpage = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  // ================= TRANSLATIONS =================

  const translations = {
    en: {
      bookAppointment: "Book an Appointment",
      personalGuidance: "Personal Guidance & Consultation",
      heroDescription:
        "Get spiritual guidance, ask your questions and receive valuable advice from our trusted platform.",
      bookYourAppointment: "Book Your Appointment",
      bookingForm: "Appointment Booking Form",
      formDescription:
        "Fill in the details below to book your appointment",
      fullName: "Full Name",
      enterFullName: "Enter your full name",
      mobileNumber: "Mobile Number",
      enterMobile: "Enter mobile number",
      emailAddress: "Email Address",
      enterEmail: "Enter your email address",
      selectService: "Select Service",
      chooseService: "Choose a service",
      consultationMode: "Preferred Consultation Mode",
      inPerson: "In Person",
      online: "Online",
      selectDate: "Select Date",
      selectTime: "Select Time Slot",
      message: "Your Message (Optional)",
      messagePlaceholder: "Write your message here...",
      agree: "I agree to the",
      privacy: "privacy policy",
      terms: "terms & conditions",
      and: "and",
      confirm: "Confirm Appointment",
      agreeAlert: "Please agree to the privacy policy and terms.",
      information: "Consultation Information",
      informationDescription:
        "We are here to help you with spiritual guidance, Islamic knowledge and personal matters. Book your appointment and get the best advice.",
      workingHours: "Our Working Hours",
      everyDay: "Every Day",
      contactUs: "Contact Us",
      emailUs: "Email Us",
      location: "Our Location",
      easyProcess: "Easy Booking Process",
      simpleSteps: "Simple Steps to Book",
      yourAppointment: "Your Appointment",
      steps: [
        {
          title: "Choose Service",
          description: "Select the service you need",
        },
        {
          title: "Select Time",
          description: "Pick your preferred time slot",
        },
        {
          title: "Confirm Booking",
          description: "Get confirmation instantly",
        },
      ],
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          question: "How can I book an appointment?",
          answer:
            'Fill in your name, mobile number, preferred service, consultation mode, date, and time slot in the Appointment Booking Form above, then click "Confirm Appointment".',
        },
        {
          question: "Can I take online consultation?",
          answer:
            'Yes, you can select "Online" under Preferred Consultation Mode to connect with our scholars via audio or video call from anywhere.',
        },
        {
          question: "What are the consultation charges?",
          answer:
            "Initial spiritual guidance and Istikhara consultations are offered with transparent, nominal fees depending on the selected service duration.",
        },
        {
          question: "Can I reschedule my appointment?",
          answer:
            "Yes, you can reschedule your appointment at least 4 hours prior to your booked time slot by contacting our support team.",
        },
        {
          question: "How will I get confirmation?",
          answer:
            "Once you submit the booking form, you will receive a confirmation message on your registered mobile number and email address.",
        },
      ],
      privacyNote:
        "Your personal information is safe with us. We respect your privacy.",
      services: servicesList,
    },

    hi: {
      bookAppointment: "अपॉइंटमेंट बुक करें",
      personalGuidance: "व्यक्तिगत मार्गदर्शन और परामर्श",
      heroDescription:
        "आध्यात्मिक मार्गदर्शन प्राप्त करें, अपने सवाल पूछें और हमारे विश्वसनीय प्लेटफॉर्म से महत्वपूर्ण सलाह पाएँ।",
      bookYourAppointment: "अपनी अपॉइंटमेंट बुक करें",
      bookingForm: "अपॉइंटमेंट बुकिंग फॉर्म",
      formDescription:
        "अपनी अपॉइंटमेंट बुक करने के लिए नीचे दी गई जानकारी भरें",
      fullName: "पूरा नाम",
      enterFullName: "अपना पूरा नाम लिखें",
      mobileNumber: "मोबाइल नंबर",
      enterMobile: "अपना मोबाइल नंबर लिखें",
      emailAddress: "ईमेल एड्रेस",
      enterEmail: "अपना ईमेल एड्रेस लिखें",
      selectService: "सेवा चुनें",
      chooseService: "एक सेवा चुनें",
      consultationMode: "परामर्श का तरीका चुनें",
      inPerson: "व्यक्तिगत मुलाकात",
      online: "ऑनलाइन",
      selectDate: "तारीख चुनें",
      selectTime: "समय चुनें",
      message: "आपका संदेश (वैकल्पिक)",
      messagePlaceholder: "यहाँ अपना संदेश लिखें...",
      agree: "मैं सहमत हूँ",
      privacy: "गोपनीयता नीति",
      terms: "नियम और शर्तें",
      and: "और",
      confirm: "अपॉइंटमेंट कन्फर्म करें",
      agreeAlert: "कृपया गोपनीयता नीति और नियमों से सहमत हों।",
      information: "परामर्श की जानकारी",
      informationDescription:
        "हम आध्यात्मिक मार्गदर्शन, इस्लामी ज्ञान और व्यक्तिगत मामलों में आपकी सहायता के लिए यहाँ हैं। अपनी अपॉइंटमेंट बुक करें और उचित सलाह प्राप्त करें।",
      workingHours: "हमारे काम करने का समय",
      everyDay: "हर दिन",
      contactUs: "संपर्क करें",
      emailUs: "हमें ईमेल करें",
      location: "हमारा स्थान",
      easyProcess: "आसान बुकिंग प्रक्रिया",
      simpleSteps: "अपॉइंटमेंट बुक करने के आसान तरीके",
      yourAppointment: "आपकी अपॉइंटमेंट",
      steps: [
        {
          title: "सेवा चुनें",
          description: "अपनी ज़रूरत के अनुसार सेवा चुनें",
        },
        {
          title: "समय चुनें",
          description: "अपनी पसंद का समय चुनें",
        },
        {
          title: "बुकिंग कन्फर्म करें",
          description: "तुरंत पुष्टि प्राप्त करें",
        },
      ],
      faqTitle: "अक्सर पूछे जाने वाले सवाल",
      faqs: [
        {
          question: "मैं अपॉइंटमेंट कैसे बुक कर सकता हूँ?",
          answer:
            "ऊपर दिए गए अपॉइंटमेंट बुकिंग फॉर्म में अपना नाम, मोबाइल नंबर, पसंदीदा सेवा, परामर्श का तरीका, तारीख और समय भरें। इसके बाद अपॉइंटमेंट कन्फर्म करें बटन पर क्लिक करें।",
        },
        {
          question: "क्या मैं ऑनलाइन परामर्श ले सकता हूँ?",
          answer:
            "जी हाँ, आप परामर्श के तरीके में ऑनलाइन विकल्प चुनकर कहीं से भी हमारे विद्वानों से ऑडियो या वीडियो कॉल के माध्यम से जुड़ सकते हैं।",
        },
        {
          question: "परामर्श का शुल्क कितना है?",
          answer:
            "प्रारंभिक आध्यात्मिक मार्गदर्शन और इस्तिखारा परामर्श के लिए चुनी गई सेवा की अवधि के अनुसार उचित और पारदर्शी शुल्क लिया जाता है।",
        },
        {
          question: "क्या मैं अपनी अपॉइंटमेंट का समय बदल सकता हूँ?",
          answer:
            "जी हाँ, आप अपनी बुक की गई अपॉइंटमेंट से कम से कम 4 घंटे पहले हमारी सहायता टीम से संपर्क करके समय बदल सकते हैं।",
        },
        {
          question: "मुझे बुकिंग की पुष्टि कैसे मिलेगी?",
          answer:
            "बुकिंग फॉर्म जमा करने के बाद आपको अपने रजिस्टर्ड मोबाइल नंबर और ईमेल एड्रेस पर पुष्टि का संदेश प्राप्त होगा।",
        },
      ],
      privacyNote:
        "आपकी व्यक्तिगत जानकारी हमारे पास सुरक्षित है। हम आपकी गोपनीयता का सम्मान करते हैं।",
      services: [
        "इस्तिखारा मार्गदर्शन",
        "रुक़्या सहायता",
        "आध्यात्मिक परामर्श",
        "व्यक्तिगत मार्गदर्शन",
        "ऑनलाइन परामर्श",
        "इस्लामी जीवनशैली मार्गदर्शन",
      ],
    },
  };

  const t = translations[lang] || translations.en;

  // ================= STATES =================

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    service: "",
    consultationMode: "In Person",
    date: "",
    timeSlot: "10:00 AM",
    message: "",
    agreeTerms: true,
  });

  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= APPOINTMENT STEPS =================

  const appointmentSteps = [
    {
      step: "1",
      title: t.steps[0].title,
      description: t.steps[0].description,
      icon: <FaRegCalendarAlt />,
    },
    {
      step: "2",
      title: t.steps[1].title,
      description: t.steps[1].description,
      icon: <FaRegClock />,
    },
    {
      step: "3",
      title: t.steps[2].title,
      description: t.steps[2].description,
      icon: <FaRegCheckCircle />,
    },
  ];

  // ================= FORM CHANGE =================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ================= FORM SUBMIT =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.agreeTerms) {
      alert(t.agreeAlert);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || result.error || "Appointment booking failed."
        );
      }

      // MongoDB saved appointment response
      const savedAppointment =
        result.appointment ||
        result.data?.appointment ||
        result.data ||
        result.newAppointment;

      if (!savedAppointment?._id) {
        console.error("Appointment API Response:", result);
        throw new Error(
          "Appointment save response mein MongoDB ID nahi mili. Controller response check karo."
        );
      }

      console.log("Saved Appointment:", savedAppointment);
      console.log("Appointment ID:", savedAppointment._id);

      // Navigate with saved MongoDB appointment
      navigate("/paymentpage", {
        state: {
          appointment: savedAppointment,
        },
      });
    } catch (err) {
      console.error("Appointment Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // ================= FAQ TOGGLE =================

  const toggleFAQ = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <main className="w-full overflow-hidden bg-[#fcf8ed] font-sans">
      {/* HERO BANNER */}

      <section className="relative min-h-[380px] w-full overflow-hidden border-y border-[#d4af37]/40 bg-[#031e13] sm:min-h-[440px] lg:min-h-[480px]">
        <div className="absolute inset-0">
          <img
            src={mosqueImage}
            alt="Grand Mosque"
            className="h-full w-full object-cover object-right"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #031e13 0%, #031e13 35%, rgba(3,30,19,.88) 56%, rgba(3,30,19,.35) 80%, transparent 100%)",
            }}
          />
        </div>

        <div className="absolute left-0 top-0 z-20 hidden h-full w-20 flex-col items-center pointer-events-none sm:flex sm:w-36 lg:w-48">
          <div
            className="absolute inset-0 border-r-2 border-[#d4af37]/70"
            style={{
              background:
                "radial-gradient(circle at left center, rgba(212,175,55,.18), rgba(3,30,19,.96) 75%)",
              clipPath:
                "polygon(0 0,100% 0,82% 18%,95% 35%,80% 50%,95% 65%,82% 82%,100% 100%,0 100%)",
            }}
          />

          <div className="relative flex flex-col items-center">
            <div className="h-20 w-px bg-[#d4af37] lg:h-24" />
            <div className="flex h-16 w-10 items-center justify-center rounded-xl border-2 border-[#ebd082] bg-amber-400/50 shadow-[0_0_30px_rgba(235,208,130,.85)]">
              <div className="h-7 w-3 rounded-full bg-amber-100 blur-[1px]" />
            </div>
          </div>
        </div>

        <div className="relative z-30 mx-auto flex min-h-[380px] max-w-7xl items-center px-6 py-16 sm:min-h-[440px] sm:px-16 lg:min-h-[480px] lg:px-28">
          <div className="flex w-full flex-col items-center text-center text-white sm:pl-12 lg:w-3/5">
            <h1 className="bg-gradient-to-b from-[#f6e29c] via-[#ebd082] to-[#c99b32] bg-clip-text font-serif text-3xl font-bold leading-tight tracking-wide text-transparent sm:text-5xl lg:text-[3.25rem]">
              {t.bookAppointment}
            </h1>

            <p className="mb-5 mt-3 font-serif text-lg italic text-amber-100 sm:text-2xl">
              {t.personalGuidance}
            </p>

            <div className="mb-5 flex w-full max-w-sm items-center gap-3">
              <span className="h-px flex-grow bg-gradient-to-r from-transparent to-[#d4af37]" />
              <FaMosque className="text-xl text-[#ebd082]" />
              <span className="h-px flex-grow bg-gradient-to-l from-transparent to-[#d4af37]" />
            </div>

            <p className="mb-8 max-w-md text-xs leading-relaxed text-emerald-100/85 sm:text-sm lg:text-base">
              {t.heroDescription}
            </p>

            <a
              href="#book-appointment"
              className="inline-flex items-center gap-3 rounded-full border border-amber-200 bg-gradient-to-r from-[#f3da8b] via-[#dfb85a] to-[#c7992e] px-7 py-3.5 text-xs font-bold text-[#031e13] shadow-lg transition-all duration-300 hover:brightness-110 sm:text-sm"
            >
              <FaCalendarAlt />
              {t.bookYourAppointment}
              <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}

      <section
        id="book-appointment"
        className="relative w-full bg-[#fcf8ed] px-4 py-16 sm:px-6 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* FORM LEFT */}

            <div className="relative pt-6 lg:col-span-8">
              <div className="absolute left-1/2 top-0 z-20 w-[90%] max-w-md -translate-x-1/2">
                <div className="flex items-center justify-center gap-2 rounded-full border-2 border-[#d4af37] bg-[#031e13] px-4 py-3 text-amber-50 shadow-lg sm:px-6">
                  <FaCalendarAlt className="text-[#ebd082]" />
                  <h2 className="font-serif text-sm font-bold sm:text-xl">
                    {t.bookingForm}
                  </h2>
                </div>
              </div>

              <div className="h-full rounded-3xl border-2 border-[#d4af37]/50 bg-[#f7f2e1] p-5 pt-12 shadow-md sm:p-8 sm:pt-12 lg:p-10 lg:pt-12">
                <p className="mb-7 text-center text-xs font-medium text-amber-950/75 sm:text-sm">
                  {t.formDescription}
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* NAME & PHONE */}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.fullName} *
                      </label>

                      <div className="relative">
                        <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#09261b]/70" />

                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder={t.enterFullName}
                          className="w-full rounded-xl border border-[#d4af37]/40 bg-white py-3 pl-9 pr-3 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.mobileNumber} *
                      </label>

                      <div className="relative">
                        <FaPhoneAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#09261b]/70" />

                        <input
                          type="tel"
                          name="mobileNumber"
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          value={formData.mobileNumber}
                          onChange={handleChange}
                          placeholder={t.enterMobile}
                          className="w-full rounded-xl border border-[#d4af37]/40 bg-white py-3 pl-9 pr-3 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* EMAIL & SERVICE */}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.emailAddress}
                      </label>

                      <div className="relative">
                        <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#09261b]/70" />

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t.enterEmail}
                          className="w-full rounded-xl border border-[#d4af37]/40 bg-white py-3 pl-9 pr-3 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.selectService} *
                      </label>

                      <div className="relative">
                        <FaStar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#09261b]/70" />

                        <select
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl border border-[#d4af37]/40 bg-white py-3 pl-9 pr-9 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                        >
                          <option value="">{t.chooseService}</option>

                          {servicesList.map((service, index) => (
                            <option key={service} value={service}>
                              {t.services[index]}
                            </option>
                          ))}
                        </select>

                        <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-amber-950/60" />
                      </div>
                    </div>
                  </div>

                  {/* CONSULTATION MODE */}

                  <div>
                    <label className="mb-3 block text-xs font-bold text-[#09261b]">
                      {t.consultationMode} *
                    </label>

                    <div className="flex items-center gap-7">
                      {[
                        { value: "In Person", label: t.inPerson },
                        { value: "Online", label: t.online },
                      ].map((mode) => (
                        <label
                          key={mode.value}
                          className="flex cursor-pointer items-center gap-2 text-sm text-amber-950"
                        >
                          <input
                            type="radio"
                            name="consultationMode"
                            value={mode.value}
                            checked={
                              formData.consultationMode === mode.value
                            }
                            onChange={handleChange}
                            className="h-4 w-4 accent-[#09261b]"
                          />
                          {mode.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* DATE & TIME */}

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.selectDate} *
                      </label>

                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#09261b]/70" />

                        <input
                          type="date"
                          name="date"
                          required
                          min={new Date().toLocaleDateString("en-CA")}
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-[#d4af37]/40 bg-white py-3 pl-9 pr-3 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <label className="mb-2 block text-xs font-bold text-[#09261b]">
                        {t.selectTime} *
                      </label>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {timeSlots.map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                timeSlot: slot,
                              }))
                            }
                            className={`rounded-xl border px-2 py-3 text-xs font-semibold transition-all ${
                              formData.timeSlot === slot
                                ? "border-[#09261b] bg-[#09261b] text-[#ebd082]"
                                : "border-[#d4af37]/40 bg-white text-amber-950 hover:bg-amber-50"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* MESSAGE */}

                  <div>
                    <label className="mb-2 block text-xs font-bold text-[#09261b]">
                      {t.message}
                    </label>

                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.messagePlaceholder}
                      className="w-full resize-none rounded-2xl border border-[#d4af37]/40 bg-white p-4 text-sm text-amber-950 focus:border-[#09261b] focus:outline-none"
                    />
                  </div>

                  {/* TERMS */}

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-amber-950/80">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className="mt-0.5 accent-[#09261b]"
                    />

                    <span>
                      {t.agree}{" "}
                      <a
                        href="#privacy"
                        className="font-semibold text-[#09261b] underline"
                      >
                        {t.privacy}
                      </a>{" "}
                      {t.and}{" "}
                      <a
                        href="#terms"
                        className="font-semibold text-[#09261b] underline"
                      >
                        {t.terms}
                      </a>.
                    </span>
                  </label>

                  {/* ERROR MESSAGE */}

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#c99b32] px-6 py-4 text-sm font-bold text-[#031e13] shadow-md transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                  >
                    <FaPaperPlane />
                    {loading ? "Please Wait..." : t.confirm}
                    {!loading && <FaArrowRight />}
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT INFORMATION CARD */}

            <div className="lg:col-span-4 lg:pt-6">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#d4af37]/70 bg-[#031e13] p-6 text-white shadow-2xl sm:p-7">
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10"
                  style={{ backgroundImage: `url(${mosqueImage})` }}
                />

                <div className="relative z-10">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ebd082] text-[#031e13]">
                      <FaInfoCircle />
                    </div>

                    <h3 className="font-serif text-lg font-bold text-amber-50 sm:text-xl">
                      {t.information}
                    </h3>
                  </div>

                  <div className="mb-5 h-px bg-[#d4af37]/50" />

                  <p className="mb-6 text-sm leading-relaxed text-emerald-100/80">
                    {t.informationDescription}
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ebd082] text-[#031e13]">
                        <FaClock />
                      </div>

                      <div>
                        <h4 className="font-serif text-sm font-bold text-amber-100">
                          {t.workingHours}
                        </h4>
                        <p className="mt-1 text-xs text-emerald-100/85">
                          10:00 AM - 8:00 PM
                        </p>
                        <p className="text-xs text-emerald-100/65">
                          {t.everyDay}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ebd082] text-[#031e13]">
                        <FaPhoneAlt />
                      </div>

                      <div>
                        <h4 className="font-serif text-sm font-bold text-amber-100">
                          {t.contactUs}
                        </h4>
                        <p className="mt-1 text-xs text-emerald-100/85">
                          +91 98765 43210
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ebd082] text-[#031e13]">
                        <FaEnvelope />
                      </div>

                      <div>
                        <h4 className="font-serif text-sm font-bold text-amber-100">
                          {t.emailUs}
                        </h4>
                        <p className="mt-1 text-xs text-emerald-100/85">
                          info@sufiguidance.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ebd082] text-[#031e13]">
                        <FaMapMarkerAlt />
                      </div>

                      <div>
                        <h4 className="font-serif text-sm font-bold text-amber-100">
                          {t.location}
                        </h4>
                        <p className="mt-1 text-xs text-emerald-100/85">
                          Ahmedabad, Gujarat, India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#d4af37] to-[#8a6810] p-1 shadow-lg">
                  <img
                    src={mosqueImage}
                    alt="Beautiful Grand Mosque"
                    className="h-full w-full rounded-xl object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT STEPS */}

      <section className="relative w-full bg-[#fcf8ed] px-4 py-12 sm:px-6 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/70 bg-gradient-to-br from-[#031e13] via-[#073523] to-[#031e13] px-5 py-10 shadow-xl sm:px-8 sm:py-12 lg:px-14 lg:py-14">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#d4af37]/10" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-[#d4af37]/10" />

            <div className="relative z-10">
              <div className="mx-auto mb-10 flex max-w-3xl items-center justify-center gap-4">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4af37]" />

                <div className="text-center">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ebd082]">
                    {t.easyProcess}
                  </p>

                  <h2 className="font-serif text-2xl font-bold text-[#fff8e7] sm:text-3xl lg:text-4xl">
                    {t.simpleSteps}
                    <span className="block text-[#ebd082]">
                      {t.yourAppointment}
                    </span>
                  </h2>
                </div>

                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4af37]" />
              </div>

              <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
                {appointmentSteps.map((item, index) => (
                  <React.Fragment key={item.step}>
                    <div className="group flex items-center gap-4 rounded-xl border border-[#d4af37]/30 bg-white/[0.045] px-4 py-5 transition-all hover:bg-white/[0.09]">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#f3da8b] to-[#c7992e] font-serif text-xl font-bold text-[#031e13]">
                        {item.step}
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 text-xl text-[#ebd082]">
                        {item.icon}
                      </div>

                      <div>
                        <h3 className="font-serif text-sm font-bold text-[#fff8e7] sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-emerald-100/70 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {index < appointmentSteps.length - 1 && (
                      <div className="hidden items-center justify-center text-[#ebd082] lg:flex">
                        <FaAngleDoubleRight className="text-xl" />
                      </div>
                    )}

                    {index < appointmentSteps.length - 1 && (
                      <div className="flex justify-center text-[#ebd082]/70 lg:hidden">
                        <FaChevronDown />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-[#d4af37]/40" />
                <span className="h-2 w-2 rotate-45 border border-[#ebd082] bg-[#d4af37]" />
                <span className="h-px w-12 bg-[#d4af37]/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}

      <section className="relative w-full bg-[#fcf8ed] px-4 py-14 sm:px-6 sm:py-16 lg:px-12">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto mb-10 flex max-w-3xl items-center justify-center gap-3 sm:mb-12 sm:gap-4">
            <span className="h-px flex-grow bg-gradient-to-r from-transparent to-[#c99b32]" />
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c99b32]" />

            <h2 className="text-center font-serif text-xl font-bold text-[#0d3b28] sm:text-3xl lg:text-4xl">
              {t.faqTitle}
            </h2>

            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c99b32]" />
            <span className="h-px flex-grow bg-gradient-to-l from-transparent to-[#c99b32]" />
          </div>

          <div className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT IMAGE */}

            <div className="flex justify-center lg:col-span-4">
              <div
                className="relative aspect-[4/4.2] w-full max-w-xs bg-gradient-to-b from-[#ebd082] via-[#d4af37] to-[#9b741e] p-1.5 shadow-xl sm:max-w-sm"
                style={{
                  clipPath:
                    "polygon(0% 100%,0% 35%,10% 25%,14% 16%,28% 12%,40% 5%,50% 0%,60% 5%,72% 12%,86% 16%,90% 25%,100% 35%,100% 100%)",
                }}
              >
                <div
                  className="h-full w-full overflow-hidden bg-[#031e13]"
                  style={{
                    clipPath:
                      "polygon(0% 100%,0% 35%,10% 25%,14% 16%,28% 12%,40% 5%,50% 0%,60% 5%,72% 12%,86% 16%,90% 25%,100% 35%,100% 100%)",
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop"
                    alt="Holy Quran and Lantern"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT FAQ */}

            <div className="flex flex-col gap-3 lg:col-span-8">
              {t.faqs.map((faq, index) => {
                const id = index + 1;
                const isOpen = openId === id;

                return (
                  <div
                    key={id}
                    className="overflow-hidden rounded-xl border border-[#d4af37]/35 bg-white/90 shadow-sm transition-all hover:border-[#d4af37]/70"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-amber-50/50 sm:px-6"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-bold text-[#09261b] sm:text-sm lg:text-base">
                        <span>{id}.</span>
                        {faq.question}
                      </span>

                      <span className="shrink-0 text-xs text-[#09261b]">
                        {isOpen ? <FaMinus /> : <FaPlus />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-amber-100 px-5 pb-4 pt-3 text-xs leading-relaxed text-amber-950/80 sm:px-6 sm:text-sm">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* PRIVACY NOTE */}

          <div className="mx-auto max-w-2xl">
            <div className="flex items-center justify-center gap-3 rounded-xl border border-[#8fb384]/60 bg-[#e8f0e4]/90 px-5 py-4 text-center shadow-sm">
              <FaShieldAlt className="shrink-0 text-base text-[#09261b]" />

              <p className="text-xs font-medium text-[#09261b] sm:text-sm">
                {t.privacyNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Appointmentpage;
