
import React, { useState } from "react";

import {
  FaHome,
  FaChevronRight,
  FaCheckCircle,
  FaMosque,
  FaHandHoldingHeart,
  FaCreditCard,
  FaUniversity,
  FaWallet,
  FaEllipsisH,
  FaShieldAlt,
  FaBookOpen,
  FaRegHeart,
  FaUsers,
  FaHandsHelping,
  FaPlus,
  FaMinus,
  FaRegCircle,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext";

// ================= API CONFIGURATION =================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:8080/api"
).replace(/\/$/, "");

// ================= IMAGES =================

const mosqueImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuTyN47RCg9dGchUWJYIrwetHFVodlDmuyry_fGPLckQ&s=10";

const quranImage =
  "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=900&auto=format&fit=crop";

// ================= RAZORPAY SCRIPT =================

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

// ================= TRANSLATIONS =================

const translations = {
  en: {
    support: "Support Our",
    mission: "Mission",
    heroDescription:
      "Your generosity helps spread Islamic knowledge, provide spiritual guidance and serve humanity.",
    home: "Home",
    donate: "Donate",

    purpose: "OUR PURPOSE",
    purposeTitle: "Your Support Makes a Difference",
    purposeDescription:
      "We are committed to spreading authentic Islamic knowledge, offering spiritual guidance and helping those in need. Your donations enable us to:",
    purposePoints: [
      "Share valuable Islamic knowledge and teachings",
      "Provide spiritual guidance and counselling",
      "Support the needy and build a better society",
    ],
    charityQuote:
      "Charity does not decrease wealth, but it increases blessings.",

    donationTitle: "Choose Your Donation Amount",
    donationSubtitle:
      "Select an amount or enter your own contribution",
    mostPopular: "Most Popular",

    presets: [
      {
        amount: 501,
        display: "₹ 501",
        subtitle: "Support Our Mission",
      },
      {
        amount: 1001,
        display: "₹ 1,001",
        subtitle: "Greater Impact",
      },
      {
        amount: 5001,
        display: "₹ 5,001",
        subtitle: "For a Better Tomorrow",
      },
    ],

    oneTime: "One Time",
    monthly: "Monthly",
    donateNow: "Donate Now",
    donateMessage:
      "Be a part of our journey to spread peace, knowledge and kindness.",

    fullName: "Full Name",
    enterName: "Enter your name",
    email: "Email Address",
    enterEmail: "Enter your email",
    phone: "Phone Number",
    enterPhone: "Enter your phone number",
    amount: "Amount (INR)",
    enterAmount: "Enter amount",
    paymentMethod: "Payment Method",

    paymentMethods: [
      { id: "upi", label: "UPI / Cards" },
      { id: "netbanking", label: "Net Banking" },
      { id: "wallets", label: "Wallets" },
      { id: "other", label: "Other" },
    ],

    donateSecurely: "Donate Securely",
    processing: "Processing...",
    thankYou: "Thank you",
    donor: "Donor",
    proceeding: "Proceeding with",

    impactTitle: "Your Impact",

    impactCards: [
      {
        title: "Spread Knowledge",
        description: "Help us share authentic Islamic teachings",
      },
      {
        title: "Support the Needy",
        description: "Bring hope and relief to deserving people",
      },
      {
        title: "Build Community",
        description: "Strengthen the bond of brotherhood",
      },
      {
        title: "Earn Blessings",
        description: "Be a reason for goodness",
      },
    ],

    gratitudeTitle: "A Message of Gratitude",
    gratitudeDescription:
      "May Allah accept your donation and reward you with countless blessings in this world and the Hereafter. Ameen.",

    faqTitle: "Frequently Asked Questions",

    faqs: [
      {
        question: "How can I donate?",
        answer:
          "You can easily donate online by choosing a preset amount or entering your custom contribution, filling in your details, and paying securely via UPI, Net Banking, or Wallets.",
      },
      {
        question: "Is my donation secure?",
        answer:
          "Yes, all online transactions and donations are processed through secure, encrypted payment gateways to ensure your financial data is fully protected.",
      },
      {
        question: "Can I donate monthly?",
        answer:
          'Yes! You can select the "Monthly" option above the donation form to choose a monthly donation preference. Automatic recurring payments require a separate subscription setup.',
      },
      {
        question: "Will I get a receipt?",
        answer:
          "A donation confirmation can be generated after successful payment. Contact the organization for an official receipt.",
      },
      {
        question: "How will my donation be used?",
        answer:
          "Your contributions support the spread of authentic Islamic knowledge, spiritual counselling services, and community welfare initiatives.",
      },
      {
        question: "Can I donate in other ways?",
        answer:
          "Yes, apart from online payments, you can reach out to our team directly via phone or email for direct bank transfers and offline contributions.",
      },
    ],
  },

  hi: {
    support: "हमारे",
    mission: "मिशन का समर्थन करें",
    heroDescription:
      "आपका सहयोग इस्लामी ज्ञान फैलाने, आध्यात्मिक मार्गदर्शन प्रदान करने और मानवता की सेवा करने में मदद करता है।",
    home: "होम",
    donate: "दान करें",

    purpose: "हमारा उद्देश्य",
    purposeTitle: "आपका सहयोग बदलाव ला सकता है",
    purposeDescription:
      "हम प्रामाणिक इस्लामी ज्ञान फैलाने, आध्यात्मिक मार्गदर्शन देने और जरूरतमंद लोगों की मदद करने के लिए प्रतिबद्ध हैं। आपका दान हमें इन कार्यों में सहायता करता है:",
    purposePoints: [
      "महत्वपूर्ण इस्लामी ज्ञान और शिक्षाओं को साझा करना",
      "आध्यात्मिक मार्गदर्शन और परामर्श प्रदान करना",
      "जरूरतमंदों की सहायता करना और बेहतर समाज बनाना",
    ],
    charityQuote:
      "दान करने से धन कम नहीं होता, बल्कि बरकत बढ़ती है।",

    donationTitle: "दान की राशि चुनें",
    donationSubtitle:
      "राशि चुनें या अपनी इच्छानुसार योगदान दर्ज करें",
    mostPopular: "सबसे लोकप्रिय",

    presets: [
      {
        amount: 501,
        display: "₹ 501",
        subtitle: "हमारे मिशन का समर्थन करें",
      },
      {
        amount: 1001,
        display: "₹ 1,001",
        subtitle: "अधिक योगदान",
      },
      {
        amount: 5001,
        display: "₹ 5,001",
        subtitle: "बेहतर कल के लिए",
      },
    ],

    oneTime: "एक बार",
    monthly: "मासिक",
    donateNow: "अभी दान करें",
    donateMessage:
      "शांति, ज्ञान और दयालुता फैलाने की हमारी यात्रा का हिस्सा बनें।",

    fullName: "पूरा नाम",
    enterName: "अपना नाम लिखें",
    email: "ईमेल एड्रेस",
    enterEmail: "अपना ईमेल लिखें",
    phone: "फोन नंबर",
    enterPhone: "अपना फोन नंबर लिखें",
    amount: "राशि (INR)",
    enterAmount: "राशि दर्ज करें",
    paymentMethod: "भुगतान का तरीका",

    paymentMethods: [
      { id: "upi", label: "UPI / कार्ड" },
      { id: "netbanking", label: "नेट बैंकिंग" },
      { id: "wallets", label: "वॉलेट" },
      { id: "other", label: "अन्य" },
    ],

    donateSecurely: "सुरक्षित तरीके से दान करें",
    processing: "प्रोसेस हो रहा है...",
    thankYou: "धन्यवाद",
    donor: "दाता",
    proceeding: "आपका भुगतान",

    impactTitle: "आपके योगदान का प्रभाव",

    impactCards: [
      {
        title: "ज्ञान फैलाएँ",
        description:
          "प्रामाणिक इस्लामी शिक्षाओं को साझा करने में मदद करें",
      },
      {
        title: "जरूरतमंदों की सहायता",
        description:
          "जरूरतमंद लोगों के जीवन में उम्मीद और राहत लाएँ",
      },
      {
        title: "समुदाय का निर्माण",
        description:
          "भाईचारे और एकता के रिश्ते को मजबूत करें",
      },
      {
        title: "बरकत प्राप्त करें",
        description: "अच्छाई का कारण बनें",
      },
    ],

    gratitudeTitle: "आभार का संदेश",
    gratitudeDescription:
      "अल्लाह आपका दान स्वीकार करे और आपको इस दुनिया और आखिरत में अनगिनत बरकतें प्रदान करे। आमीन।",

    faqTitle: "अक्सर पूछे जाने वाले सवाल",

    faqs: [
      {
        question: "मैं दान कैसे कर सकता हूँ?",
        answer:
          "आप दी गई राशि में से कोई राशि चुनकर या अपनी पसंद की राशि दर्ज करके, अपनी जानकारी भरकर UPI, नेट बैंकिंग या वॉलेट के माध्यम से सुरक्षित रूप से ऑनलाइन दान कर सकते हैं।",
      },
      {
        question: "क्या मेरा दान सुरक्षित है?",
        answer:
          "जी हाँ, सभी ऑनलाइन लेनदेन सुरक्षित और एन्क्रिप्टेड पेमेंट गेटवे के माध्यम से किए जाते हैं ताकि आपकी वित्तीय जानकारी सुरक्षित रहे।",
      },
      {
        question: "क्या मैं हर महीने दान कर सकता हूँ?",
        answer:
          "जी हाँ, आप मासिक विकल्प चुन सकते हैं। अपने आप हर महीने भुगतान के लिए अलग से सब्सक्रिप्शन सेटअप जरूरी है।",
      },
      {
        question: "क्या मुझे रसीद मिलेगी?",
        answer:
          "सफल भुगतान के बाद दान की पुष्टि दी जा सकती है। आधिकारिक रसीद के लिए संस्था से संपर्क करें।",
      },
      {
        question: "मेरे दान का उपयोग कैसे किया जाएगा?",
        answer:
          "आपका योगदान प्रामाणिक इस्लामी ज्ञान फैलाने, आध्यात्मिक परामर्श सेवाओं और सामुदायिक कल्याण के कार्यों में उपयोग किया जाएगा।",
      },
      {
        question: "क्या मैं दूसरे तरीकों से भी दान कर सकता हूँ?",
        answer:
          "जी हाँ, ऑनलाइन भुगतान के अलावा आप सीधे फोन या ईमेल के माध्यम से हमारी टीम से संपर्क करके बैंक ट्रांसफर या ऑफलाइन दान कर सकते हैं।",
      },
    ],
  },
};

// ================= HERO BANNER =================

const DonateHeroBanner = ({ t }) => {
  return (
    <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] bg-[#031e13] font-sans overflow-hidden border-y border-[#d4af37]/40">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] h-full">
        <img
          src={mosqueImage}
          alt="Illuminated Grand Mosque"
          className="w-full h-full object-cover object-center"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #031e13 0%, rgba(3,30,19,.85) 18%, rgba(3,30,19,.2) 45%, transparent 100%)",
          }}
        />
      </div>

      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#02170e] via-[#042417] to-[#062d1d] z-10"
        style={{
          clipPath:
            "polygon(0% 0%,82% 0%,88% 22%,94% 38%,100% 50%,94% 62%,88% 78%,82% 100%,0% 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
          style={{ backgroundImage: `url(${mosqueImage})` }}
        />
      </div>

      <svg
        className="hidden lg:block absolute inset-y-0 left-0 w-[56.5%] h-full pointer-events-none z-20"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polyline
          points="81.5,0 87.5,22 93.5,38 99.2,50 93.5,62 87.5,78 81.5,100"
          fill="none"
          stroke="#d4af37"
          strokeWidth="0.45"
          strokeOpacity="0.85"
        />

        <polyline
          points="80.3,0 86.3,22 92.3,38 98,50 92.3,62 86.3,78 80.3,100"
          fill="none"
          stroke="#ebd082"
          strokeWidth="0.2"
          strokeOpacity="0.55"
        />
      </svg>

      <div
        className="lg:hidden absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to right, rgba(3,30,19,.96) 0%, rgba(3,30,19,.88) 65%, rgba(3,30,19,.45) 100%)",
        }}
      />

      <div className="relative z-30 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-16 flex items-center min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-bold tracking-wide leading-tight mb-4">
            <span className="text-amber-50">
              {t.support}{" "}
            </span>

            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#f6e29c] via-[#ebd082] to-[#c99b32]">
              {t.mission}
            </span>
          </h1>

          <p className="text-emerald-100/90 font-serif italic text-base sm:text-lg lg:text-xl leading-relaxed max-w-md mb-6">
            {t.heroDescription}
          </p>

          <div className="flex items-center space-x-3 w-full max-w-sm mb-7">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#ebd082]" />
            <span className="flex-grow h-[1.5px] bg-gradient-to-r from-[#ebd082] via-[#d4af37] to-[#ebd082]" />
            <span className="text-[#ebd082] text-base">✺</span>
            <span className="w-14 h-px bg-gradient-to-r from-[#ebd082] to-transparent" />
          </div>

          <div className="inline-flex items-center gap-2.5 bg-[#062b1c]/90 border border-[#d4af37]/70 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium shadow-md">
            <FaHome className="text-[#ebd082]" />

            <a href="/" className="text-amber-50 hover:text-[#ebd082]">
              {t.home}
            </a>

            <FaChevronRight className="text-[#ebd082]/80 text-[10px]" />

            <span className="text-[#ebd082] font-semibold">
              {t.donate}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= PURPOSE SECTION =================

const DonatePurposeSection = ({ t }) => {
  return (
    <section className="relative w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div
              className="relative w-full max-w-sm sm:max-w-md aspect-[4/4.2] p-1.5 bg-gradient-to-b from-[#ebd082] via-[#d4af37] to-[#9b741e] shadow-xl"
              style={{
                clipPath:
                  "polygon(0% 100%,0% 42%,8% 36%,11% 24%,22% 16%,36% 8%,50% 0%,64% 8%,78% 16%,89% 24%,92% 36%,100% 42%,100% 100%)",
              }}
            >
              <div
                className="w-full h-full p-2 bg-[#031e13]"
                style={{
                  clipPath:
                    "polygon(0% 100%,0% 42%,8% 36%,11% 24%,22% 16%,36% 8%,50% 0%,64% 8%,78% 16%,89% 24%,92% 36%,100% 42%,100% 100%)",
                }}
              >
                <div
                  className="w-full h-full p-[2px] bg-[#d4af37]/80 overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0% 100%,0% 42%,8% 36%,11% 24%,22% 16%,36% 8%,50% 0%,64% 8%,78% 16%,89% 24%,92% 36%,100% 42%,100% 100%)",
                  }}
                >
                  <div
                    className="w-full h-full bg-[#031e13] overflow-hidden relative"
                    style={{
                      clipPath:
                        "polygon(0% 100%,0% 42%,8% 36%,11% 24%,22% 16%,36% 8%,50% 0%,64% 8%,78% 16%,89% 24%,92% 36%,100% 42%,100% 100%)",
                    }}
                  >
                    <img
                      src={quranImage}
                      alt="Holy Quran"
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#031e13]/45 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="flex items-center space-x-3 w-full max-w-md mb-3">
              <span className="flex-grow h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-[#c99b32]" />

              <span className="w-1.5 h-1.5 rotate-45 bg-[#c99b32]" />

              <span className="text-[#c99b32] text-xs sm:text-sm font-bold tracking-widest uppercase">
                {t.purpose}
              </span>

              <span className="w-1.5 h-1.5 rotate-45 bg-[#c99b32]" />

              <span className="flex-grow h-px bg-gradient-to-l from-transparent via-[#d4af37]/60 to-[#c99b32]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-bold text-[#09261b] leading-tight mb-4">
              {t.purposeTitle}
            </h2>

            <p className="text-amber-950/80 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
              {t.purposeDescription}
            </p>

            <ul className="space-y-3 mb-8 w-full">
              {t.purposePoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-xs sm:text-sm lg:text-base font-medium text-[#09261b]"
                >
                  <FaCheckCircle className="text-[#09261b] text-base sm:text-lg shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="w-full max-w-2xl">
              <div
                className="relative bg-[#e4e8d8]/90 border border-[#b8c4a6] px-6 sm:px-10 py-4 sm:py-5 shadow-xs flex items-center justify-center text-center"
                style={{
                  clipPath:
                    "polygon(2.5% 0%,97.5% 0%,100% 25%,100% 75%,97.5% 100%,2.5% 100%,0% 75%,0% 25%)",
                }}
              >
                <div className="hidden sm:flex items-center gap-2 text-[#8c7026] mr-4 shrink-0">
                  <span className="text-lg">❧</span>
                  <span className="w-10 h-px bg-[#b5943b]/70" />
                </div>

                <p className="font-serif italic font-bold text-[#09261b] text-xs sm:text-sm lg:text-base leading-snug">
                  “{t.charityQuote}”
                </p>

                <div className="hidden sm:flex items-center gap-2 text-[#8c7026] ml-4 shrink-0">
                  <span className="w-10 h-px bg-[#b5943b]/70" />
                  <span className="text-lg transform scale-x-[-1]">❧</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= DONATION FORM =================

const DonationFormSection = ({ t }) => {
  const [selectedPreset, setSelectedPreset] = useState(1001);
  const [frequency, setFrequency] = useState("One Time");
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    amount: "1001",
  });

  // PRESET SELECTION
  const handlePresetSelect = (amount) => {
    setSelectedPreset(amount);
    setError("");

    setFormData((prev) => ({
      ...prev,
      amount: amount.toString(),
    }));
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setError("");

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "amount") {
      setSelectedPreset(Number(value));
    }
  };

  // RAZORPAY PAYMENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const amount = Number(formData.amount);

    if (!formData.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (
      !Number.isSafeInteger(amount) ||
      amount < 1 ||
      amount > 1000000
    ) {
      setError("Please enter an amount between ₹1 and ₹10,00,000.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Load Razorpay
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error(
          "Razorpay could not be loaded. Please try again."
        );
      }

      // CREATE ORDER
      const orderResponse = await fetch(
        `${API_BASE}/donations/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            amount,
            frequency,
          }),
        }
      );

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(
          orderData.message || "Unable to create donation order."
        );
      }

      if (
        !orderData.orderId ||
        !orderData.keyId ||
        !orderData.donationId
      ) {
        throw new Error("Invalid payment order response from server.");
      }

      // RAZORPAY OPTIONS
      const options = {
        key: orderData.keyId,

        amount: orderData.amount,

        currency: orderData.currency || "INR",

        name: "Sahebaz",

        description: "Donation - Support Our Mission",

        order_id: orderData.orderId,

        prefill: {
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          contact: formData.phone.trim(),
        },

        notes: {
          donationId: orderData.donationId,
        },

        theme: {
          color: "#09261b",
        },

        handler: async function (response) {
          try {
            const verifyResponse = await fetch(
              `${API_BASE}/donations/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  donationId: orderData.donationId,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (!verifyResponse.ok || !verifyData.success) {
              throw new Error(
                verifyData.message ||
                  "Payment verification failed."
              );
            }

            alert(
              `${t.thankYou} ${formData.fullName}! Your donation of ₹${amount} was successful.`
            );

            setFormData({
              fullName: "",
              email: "",
              phone: "",
              amount: "1001",
            });

            setSelectedPreset(1001);
            setFrequency("One Time");
            setPaymentMethod("upi");
          } catch (err) {
            console.error("Payment verification error:", err);

            alert(
              err.message ||
                "Payment verification failed. Please contact support."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      // OPEN RAZORPAY CHECKOUT
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        setLoading(false);

        alert(
          response.error?.description ||
            "Payment failed. Please try again."
        );
      });

      razorpay.open();
    } catch (err) {
      console.error("Donation payment error:", err);

      setError(
        err.message || "Something went wrong. Please try again."
      );

      setLoading(false);
    }
  };

  const paymentIcons = {
    upi: <FaCreditCard />,
    netbanking: <FaUniversity />,
    wallets: <FaWallet />,
    other: <FaEllipsisH />,
  };

  return (
    <section
      id="donate-now"
      className="relative w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">

        {/* HEADING */}

        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto mb-2">
            <div className="flex-grow flex flex-col gap-1">
              <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-[#c99b32]" />
              <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-[#c99b32]" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#09261b] tracking-wide px-2">
              {t.donationTitle}
            </h2>

            <div className="flex-grow flex flex-col gap-1">
              <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/60 to-[#c99b32]" />
              <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/40 to-[#c99b32]" />
            </div>
          </div>

          <p className="text-xs sm:text-sm text-amber-950/75 font-medium">
            {t.donationSubtitle}
          </p>
        </div>

        {/* PRESET AMOUNTS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {t.presets.map((item) => {
            const isSelected = selectedPreset === item.amount;

            return (
              <button
                type="button"
                key={item.amount}
                onClick={() => handlePresetSelect(item.amount)}
                className={`relative cursor-pointer rounded-2xl p-6 sm:p-7 text-center transition-all duration-300 border-2 overflow-hidden flex flex-col items-center justify-center shadow-sm hover:-translate-y-1 ${
                  isSelected
                    ? "bg-gradient-to-b from-[#042417] via-[#073321] to-[#031e13] border-[#d4af37] text-white shadow-xl"
                    : "bg-[#f7f2e1]/90 border-[#d4af37]/40 text-[#09261b] hover:border-[#d4af37]"
                }`}
              >
                {item.amount === 1001 && (
                  <div className="absolute top-3 -right-9 bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#c99b32] text-[#031e13] text-[10px] sm:text-xs font-bold px-10 py-1 rotate-[25deg] shadow-md tracking-wide">
                    {t.mostPopular}
                  </div>
                )}

                <div
                  className={`relative flex flex-col items-center justify-center mb-3 ${
                    isSelected ? "text-[#ebd082]" : "text-[#09261b]"
                  }`}
                >
                  <FaMosque className="text-2xl sm:text-3xl mb-0.5" />
                  <FaHandHoldingHeart className="text-lg sm:text-xl -mt-1 opacity-90" />
                </div>

                <div
                  className={`text-2xl sm:text-3xl font-serif font-bold mb-1.5 ${
                    isSelected ? "text-[#ebd082]" : "text-[#09261b]"
                  }`}
                >
                  {item.display}
                </div>

                <p
                  className={`text-xs sm:text-sm font-medium ${
                    isSelected
                      ? "text-amber-50/90"
                      : "text-amber-950/80"
                  }`}
                >
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* DONATION FREQUENCY */}

        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center bg-[#f4eedc] border border-[#d4af37]/50 rounded-full p-1 shadow-xs">
            {[
              { value: "One Time", label: t.oneTime },
              { value: "Monthly", label: t.monthly },
            ].map((item) => (
              <button
                type="button"
                key={item.value}
                onClick={() => setFrequency(item.value)}
                className={`px-7 sm:px-9 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                  frequency === item.value
                    ? "bg-[#09261b] text-amber-50 shadow-sm"
                    : "text-[#09261b]/80 hover:text-[#09261b]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* DONATION CARD */}

        <div
          className="relative rounded-3xl border-2 border-[#d4af37]/75 shadow-2xl overflow-hidden text-white"
          style={{
            background:
              "linear-gradient(135deg, #02180f 0%, #05291a 55%, #031e13 100%)",
          }}
        >
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-[#d4af37]/50 rounded-bl-3xl pointer-events-none" />

          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-[#d4af37]/50 rounded-br-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">

            {/* LEFT DONATION INFO */}

            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-[#d4af37]/25">
              <div
                className="w-36 h-40 sm:w-40 sm:h-44 border-2 border-[#d4af37]/70 bg-gradient-to-b from-[#d4af37]/20 via-[#073321]/60 to-[#02180f] flex flex-col items-center justify-end p-4 mb-5 shadow-inner relative"
                style={{
                  clipPath:
                    "polygon(0% 100%,0% 42%,12% 28%,30% 12%,50% 0%,70% 12%,88% 28%,100% 42%,100% 100%)",
                }}
              >
                <span className="text-[#ebd082] text-xs mb-1">☪</span>
                <FaMosque className="text-6xl sm:text-7xl text-[#d4af37]/85 drop-shadow" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-50 mb-3">
                {t.donateNow}
              </h3>

              <p className="text-emerald-100/80 font-serif italic text-xs sm:text-sm leading-relaxed max-w-xs">
                {t.donateMessage}
              </p>
            </div>

            {/* RIGHT FORM */}

            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

                {/* NAME */}

                <div>
                  <label className="block text-xs font-bold text-amber-100 mb-1.5">
                    {t.fullName} *
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    required
                    maxLength={100}
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t.enterName}
                    className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/45 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                  />
                </div>

                {/* EMAIL */}

                <div>
                  <label className="block text-xs font-bold text-amber-100 mb-1.5">
                    {t.email} *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.enterEmail}
                    className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/45 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="block text-xs font-bold text-amber-100 mb-1.5">
                    {t.phone} *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength={10}
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 10);

                      setFormData((prev) => ({
                        ...prev,
                        phone: value,
                      }));

                      setError("");
                    }}
                    placeholder={t.enterPhone}
                    className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/45 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                  />
                </div>

                {/* AMOUNT */}

                <div>
                  <label className="block text-xs font-bold text-amber-100 mb-1.5">
                    {t.amount} *
                  </label>

                  <input
                    type="number"
                    name="amount"
                    min="1"
                    max="1000000"
                    step="1"
                    required
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder={t.enterAmount}
                    className="w-full bg-[#fcf8ed] text-amber-950 placeholder-amber-950/45 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                  />
                </div>
              </div>

              {/* PAYMENT METHODS */}

              <div>
                <label className="block text-xs font-bold text-amber-100 mb-2">
                  {t.paymentMethod}
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {t.paymentMethods.map((method) => {
                    const isSelected = paymentMethod === method.id;

                    return (
                      <button
                        type="button"
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                          isSelected
                            ? "bg-[#073321] text-[#ebd082] border-[#d4af37] shadow-sm"
                            : "bg-[#fcf8ed] text-[#09261b] border-transparent hover:border-[#d4af37]/60"
                        }`}
                      >
                        <span className="text-sm">
                          {paymentIcons[method.id]}
                        </span>

                        <span>{method.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <p
                  role="alert"
                  className="text-red-300 text-xs sm:text-sm text-center"
                >
                  {error}
                </p>
              )}

              {/* DONATE BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#c99b32] hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed text-[#031e13] font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-lg border border-amber-200/80 flex items-center justify-center gap-2 transition-all duration-300"
              >
                <FaShieldAlt className="text-sm" />

                <span>
                  {loading ? t.processing : t.donateSecurely}
                </span>
              </button>

              <p className="text-[10px] sm:text-xs text-emerald-100/60 text-center">
                Secure payment powered by Razorpay
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= IMPACT SECTION =================

const impactIcons = [
  <FaBookOpen />,
  <FaRegHeart />,
  <FaUsers />,
  <FaHandsHelping />,
];

const DonateImpactSection = ({ t }) => {
  return (
    <section className="relative w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 sm:gap-5 max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="flex-grow flex flex-col gap-1">
            <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-[#c99b32]" />
            <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-[#c99b32]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#09261b] tracking-wide px-2">
            {t.impactTitle}
          </h2>

          <div className="flex-grow flex flex-col gap-1">
            <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/60 to-[#c99b32]" />
            <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/40 to-[#c99b32]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {t.impactCards.map((card, index) => (
            <div
              key={index}
              className="relative bg-[#f7f2e1]/90 backdrop-blur-sm border border-[#d4af37]/40 rounded-2xl px-5 py-7 sm:py-8 text-center flex flex-col items-center justify-center shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-[#d4af37] group"
            >
              <div className="text-[#09261b] text-3xl sm:text-4xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {impactIcons[index]}
              </div>

              <h3 className="font-serif font-bold text-[#09261b] text-base sm:text-lg mb-2">
                {card.title}
              </h3>

              <p className="text-xs sm:text-sm text-amber-950/80 leading-relaxed max-w-[200px]">
                {card.description}
              </p>

              {index === 3 && (
                <div className="flex items-center justify-center gap-1.5 w-28 mt-3">
                  <span className="flex-grow h-px bg-gradient-to-r from-transparent to-[#c99b32]/80" />
                  <span className="text-[#c99b32] text-[10px]">❖</span>
                  <span className="flex-grow h-px bg-gradient-to-l from-transparent to-[#c99b32]/80" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ================= GRATITUDE BANNER =================

const DonateGratitudeBanner = ({ t }) => {
  return (
    <section className="relative w-full bg-[#fcf8ed] py-10 sm:py-12 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div
          className="relative w-full rounded-2xl sm:rounded-3xl border-2 border-[#d4af37]/80 shadow-xl overflow-hidden min-h-[150px] sm:min-h-[175px] flex items-center"
          style={{
            background:
              "linear-gradient(90deg, #031e13 0%, #05291a 55%, #0a3322 100%)",
          }}
        >
          <div className="absolute inset-y-0 right-0 w-full sm:w-3/5 lg:w-1/2 h-full pointer-events-none">
            <img
              src={mosqueImage}
              alt="Grand Mosque Reflection"
              className="w-full h-full object-cover object-center opacity-35 mix-blend-luminosity"
            />

            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, #031e13 0%, rgba(3,30,19,.85) 35%, rgba(5,41,26,.35) 75%, rgba(3,30,19,.7) 100%)",
              }}
            />
          </div>

          <div
            className="hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-20 border-r border-[#d4af37]/60 pointer-events-none z-10"
            style={{
              background:
                "radial-gradient(circle at left center, rgba(235,208,130,.28) 0%, rgba(3,30,19,.95) 85%)",
              clipPath:
                "polygon(0% 0%,100% 0%,65% 22%,95% 50%,65% 78%,100% 100%,0% 100%)",
            }}
          />

          <div
            className="hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-20 border-l border-[#d4af37]/60 pointer-events-none z-10"
            style={{
              background:
                "radial-gradient(circle at right center, rgba(235,208,130,.28) 0%, rgba(3,30,19,.95) 85%)",
              clipPath:
                "polygon(100% 0%,0% 0%,35% 22%,5% 50%,35% 78%,0% 100%,100% 100%)",
            }}
          />

          <div className="relative z-20 w-full px-6 sm:px-20 lg:px-24 py-7 sm:py-8 flex flex-col md:flex-row items-center justify-start text-center md:text-left gap-5 md:gap-8">
            <div className="shrink-0 flex items-center justify-center">
              <span
                dir="rtl"
                lang="ar"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#f6e29c] via-[#ebd082] to-[#c99b32] leading-normal"
              >
                جَزَاكَ اللَّهُ خَيْرًا
              </span>
            </div>

            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-[#ebd082]/80 to-transparent shrink-0" />

            <div className="md:hidden w-24 h-px bg-gradient-to-r from-transparent via-[#ebd082]/80 to-transparent" />

            <div className="flex flex-col justify-center max-w-xl">
              <h3 className="font-serif font-bold text-xl sm:text-2xl lg:text-[1.65rem] text-[#ebd082] tracking-wide mb-1.5">
                {t.gratitudeTitle}
              </h3>

              <p className="text-amber-50/90 text-xs sm:text-sm lg:text-[15px] font-light leading-relaxed">
                {t.gratitudeDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ================= FAQ SECTION =================

const DonateFAQSection = ({ t }) => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="relative w-full bg-[#fcf8ed] py-14 sm:py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 sm:gap-5 max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex-grow flex flex-col gap-1">
            <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-[#c99b32]" />
            <span className="h-px bg-gradient-to-r from-transparent via-[#d4af37]/40 to-[#c99b32]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#09261b] tracking-wide px-2 text-center">
            {t.faqTitle}
          </h2>

          <div className="flex-grow flex flex-col gap-1">
            <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/60 to-[#c99b32]" />
            <span className="h-px bg-gradient-to-l from-transparent via-[#d4af37]/40 to-[#c99b32]" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {[t.faqs.slice(0, 3), t.faqs.slice(3, 6)].map(
            (group, groupIndex) => (
              <div key={groupIndex} className="flex flex-col gap-3.5">
                {group.map((faq, index) => {
                  const id = groupIndex * 3 + index + 1;
                  const isOpen = openId === id;

                  return (
                    <div
                      key={id}
                      className="bg-[#f7f2e1]/90 backdrop-blur-sm border border-[#d4af37]/40 rounded-xl overflow-hidden shadow-2xs transition-all duration-300 hover:border-[#d4af37]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFAQ(id)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 focus:outline-none hover:bg-amber-100/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-[#09261b]">
                          <FaRegCircle className="text-[#09261b] text-xs shrink-0 opacity-70" />
                          <span>{faq.question}</span>
                        </div>

                        <div className="text-[#09261b] text-xs shrink-0 p-1">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-amber-950/80 leading-relaxed border-t border-amber-200/60">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

// ================= MAIN DONATE PAGE =================

const Donatepage = () => {
  const { lang } = useLanguage();

  const t = translations[lang] || translations.en;

  return (
    <>
      <DonateHeroBanner t={t} />

      <DonatePurposeSection t={t} />

      <DonationFormSection t={t} />

      <DonateImpactSection t={t} />

      <DonateGratitudeBanner t={t} />

      <DonateFAQSection t={t} />
    </>
  );
};

export default Donatepage;
