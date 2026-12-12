
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import {
  FaHome,
  FaChevronRight,
  FaMosque,
  FaHandsHelping,
  FaBookOpen,
  FaComments,
  FaCompass,
  FaVideo,
  FaArrowRight,
  FaHeadphones,
  FaDove,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import hero from "../assets/serviceshero.png";

const SectionHeading = ({ children }) => (
  <div className="mb-10 flex w-full items-center justify-center gap-3 sm:gap-5">
    <span className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-[#c49a3a]" />
    <FaMosque className="shrink-0 text-sm text-[#b28a32]" />
    <h2 className="whitespace-nowrap font-serif text-xl font-bold tracking-wide text-[#0d3b28] sm:text-3xl lg:text-4xl">
      {children}
    </h2>
    <FaMosque className="shrink-0 text-sm text-[#b28a32]" />
    <span className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-[#c49a3a]" />
  </div>
);

function Servicespage() {
  const [openId, setOpenId] = useState(1);
  const { lang } = useLanguage();

  const translations = {
    en: {
      ourSpiritual: "OUR SPIRITUAL",
      services: "Services",
      heroDescription:
        "Compassionate spiritual support and guidance for a peaceful and blessed life.",
      home: "Home",
      learnMore: "Learn More",

      servicesData: [
        {
          title: "Istikhara Guidance",
          description:
            "Get Allah's guidance for important decisions in life.",
        },
        {
          title: "Ruqyah Support",
          description: "Spiritual healing through Quran and Sunnah.",
        },
        {
          title: "Spiritual Counseling",
          description: "Find peace and solutions to life's challenges.",
        },
        {
          title: "Personal Guidance",
          description: "Receive personalized spiritual guidance.",
        },
        {
          title: "Online Consultation",
          description: "Get expert advice from anywhere in the world.",
        },
        {
          title: "Islamic Lifestyle Guidance",
          description:
            "Live a righteous and blessed life in accordance with Islam.",
        },
      ],

      howItWorks: "How It Works",
      howDescription:
        "A simple and thoughtful process to help you receive the guidance and support you need.",

      steps: [
        {
          title: "Book Appointment",
          description:
            "Choose your preferred service and book a meeting with us.",
        },
        {
          title: "Get Guidance",
          description:
            "Receive personal spiritual guidance and support from our team.",
        },
        {
          title: "Live Peacefully",
          description:
            "Follow the guidance and move forward with peace and positivity.",
        },
      ],

      faqTitle: "Frequently Asked Questions",
      faqDescription:
        "Find answers to common questions about our spiritual services, consultations and guidance.",
      spiritualGuidance: "Spiritual Guidance",

      faqs: [
        {
          question: "What is Istikhara and how does it work?",
          answer:
            "Istikhara is a prayer of guidance sought from Allah when faced with an important decision in life. Our scholars can guide you through the Sunnah method of seeking Allah's guidance.",
        },
        {
          question: "Do you provide online consultation?",
          answer:
            "Yes, we offer one-on-one virtual consultations via audio or video calls, making our services accessible to people from different locations.",
        },
        {
          question: "Are your products halal and authentic?",
          answer:
            "Our herbal products and literature are selected with care. Please contact our team for specific product ingredients and details.",
        },
        {
          question: "How can I donate for this noble cause?",
          answer:
            "You can contact our team to learn about available donation methods and receive the relevant payment details.",
        },
      ],
    },

    hi: {
      ourSpiritual: "हमारी आध्यात्मिक सेवाएँ",
      services: "सेवाएँ",
      heroDescription:
        "शांतिपूर्ण और बरकत भरी ज़िंदगी के लिए स्नेहपूर्ण आध्यात्मिक सहायता और मार्गदर्शन।",
      home: "होम",
      learnMore: "और जानें",

      servicesData: [
        {
          title: "इस्तिखारा मार्गदर्शन",
          description:
            "जीवन के महत्वपूर्ण फैसलों में अल्लाह से मार्गदर्शन प्राप्त करें।",
        },
        {
          title: "रुक़्या सहायता",
          description: "क़ुरआन और सुन्नत के माध्यम से आध्यात्मिक उपचार।",
        },
        {
          title: "आध्यात्मिक परामर्श",
          description:
            "जीवन की चुनौतियों में सुकून और समाधान प्राप्त करें।",
        },
        {
          title: "व्यक्तिगत मार्गदर्शन",
          description:
            "अपनी ज़रूरतों के अनुसार व्यक्तिगत आध्यात्मिक मार्गदर्शन प्राप्त करें।",
        },
        {
          title: "ऑनलाइन परामर्श",
          description:
            "दुनिया में कहीं से भी विशेषज्ञ मार्गदर्शन प्राप्त करें।",
        },
        {
          title: "इस्लामी जीवनशैली मार्गदर्शन",
          description:
            "इस्लाम के अनुसार नेक और बरकत भरी ज़िंदगी बिताएँ।",
        },
      ],

      howItWorks: "यह कैसे काम करता है",
      howDescription:
        "आपकी ज़रूरत के अनुसार मार्गदर्शन और सहायता प्राप्त करने की एक सरल प्रक्रिया।",

      steps: [
        {
          title: "अपॉइंटमेंट बुक करें",
          description:
            "अपनी पसंदीदा सेवा चुनें और हमारे साथ मुलाकात तय करें।",
        },
        {
          title: "मार्गदर्शन प्राप्त करें",
          description:
            "हमारी टीम से व्यक्तिगत आध्यात्मिक मार्गदर्शन और सहायता प्राप्त करें।",
        },
        {
          title: "सुकून भरी ज़िंदगी जिएँ",
          description:
            "मार्गदर्शन पर अमल करें और सुकून व सकारात्मकता के साथ आगे बढ़ें।",
        },
      ],

      faqTitle: "अक्सर पूछे जाने वाले सवाल",
      faqDescription:
        "हमारी आध्यात्मिक सेवाओं, परामर्श और मार्गदर्शन से जुड़े सामान्य सवालों के जवाब जानें।",
      spiritualGuidance: "आध्यात्मिक मार्गदर्शन",

      faqs: [
        {
          question: "इस्तिखारा क्या है और यह कैसे किया जाता है?",
          answer:
            "इस्तिखारा एक दुआ और नमाज़ है, जो जीवन के महत्वपूर्ण फैसले के समय अल्लाह से मार्गदर्शन माँगने के लिए की जाती है। हमारे विद्वान आपको सुन्नत के तरीके के अनुसार इस्तिखारा करने का मार्गदर्शन दे सकते हैं।",
        },
        {
          question: "क्या आप ऑनलाइन परामर्श की सुविधा देते हैं?",
          answer:
            "जी हाँ, हम ऑडियो या वीडियो कॉल के माध्यम से व्यक्तिगत ऑनलाइन परामर्श प्रदान करते हैं, जिससे अलग-अलग स्थानों के लोग भी हमारी सेवाओं का लाभ ले सकते हैं।",
        },
        {
          question: "क्या आपके उत्पाद हलाल और असली हैं?",
          answer:
            "हमारे हर्बल उत्पाद और धार्मिक साहित्य सावधानीपूर्वक चुने जाते हैं। किसी विशेष उत्पाद की सामग्री और जानकारी के लिए हमारी टीम से संपर्क करें।",
        },
        {
          question: "मैं इस नेक काम के लिए दान कैसे कर सकता हूँ?",
          answer:
            "दान करने के उपलब्ध तरीकों और भुगतान की जानकारी प्राप्त करने के लिए आप हमारी टीम से संपर्क कर सकते हैं।",
        },
      ],
    },
  };

  const t = translations[lang] || translations.en;

  const servicesIcons = [
    <FaHandsHelping />,
    <FaBookOpen />,
    <FaComments />,
    <FaCompass />,
    <FaVideo />,
    <FaMosque />,
  ];

  const serviceLinks = [
    "#istikhara",
    "#ruqyah",
    "#counseling",
    "#personal-guidance",
    "#consultation",
    "#lifestyle",
  ];

  const stepsIcons = [
    <FaHeadphones />,
    <FaComments />,
    <FaDove />,
  ];

  const toggleFAQ = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div>
      <main>
        {/* 1. Spiritual Services Hero Section */}
        <section className="relative w-full overflow-hidden bg-[#031e13] font-sans">
          <div className="absolute inset-0">
            <img
              src={hero}
              alt="Grand mosque at sunset"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#031e13] via-[#031e13]/95 via-[38%] to-transparent" />

          <div className="relative z-10 flex min-h-[300px] w-full items-center px-6 py-12 sm:min-h-[350px] sm:px-12 md:px-16 lg:min-h-[490px] lg:px-24 xl:px-32">
            <div className="w-full max-w-[600px] text-white">
              <div className="mb-1 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#d4af37] sm:w-14" />

                <span className="font-serif text-sm font-semibold tracking-[0.16em] text-[#ebd082] sm:text-xl">
                  {t.ourSpiritual}
                </span>

                <span className="h-[2px] w-10 bg-[#d4af37] sm:w-14" />
              </div>

              <h1 className="mb-3 mt-5 font-serif text-5xl font-bold leading-none tracking-tight text-[#fffdf5] drop-shadow-lg sm:text-6xl md:text-7xl lg:text-[82px]">
                {t.services}
              </h1>

              <p className="max-w-md text-sm leading-relaxed text-emerald-50/90 sm:text-base md:text-lg">
                {t.heroDescription}
              </p>

              <div className="my-7 flex max-w-[400px] items-center gap-2">
                <span className="h-[1px] flex-1 bg-[#d4af37]/80" />
                <FaMosque className="text-lg text-[#ebd082]" />
                <span className="h-[1px] flex-1 bg-[#d4af37]/80" />
              </div>

              <div className="flex items-center gap-3 text-xs font-medium sm:text-sm">
                <Link
                  to="/"
                  className="flex items-center gap-2 text-amber-50 transition hover:text-[#ebd082]"
                >
                  <FaHome className="text-[#d4af37]" />
                  {t.home}
                </Link>

                <FaChevronRight className="text-[10px] text-[#d4af37]" />

                <span className="font-semibold text-[#ebd082]">
                  {t.services}
                </span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 border-y border-[#d4af37]/40" />
        </section>

        {/* 2. Spiritual Services Grid Section */}
        <section className="relative w-full bg-[#fcf8ed] py-14 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.servicesData.map((service, index) => (
                <div
                  key={index}
                  className="bg-[#f7f2e1]/90 backdrop-blur-sm rounded-2xl p-5 border border-[#d4af37]/40 shadow-sm flex items-start space-x-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
                >
                  <div
                    className="w-16 h-20 shrink-0 bg-[#09261b] shadow-md flex items-center justify-center text-[#ebd082] text-2xl border border-[#d4af37]/40 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      clipPath:
                        "polygon(0% 100%, 0% 25%, 20% 12%, 50% 0%, 80% 12%, 100% 25%, 100% 100%)",
                      borderRadius: "0 0 1rem 1rem",
                    }}
                  >
                    {servicesIcons[index]}
                  </div>

                  <div className="flex flex-col flex-grow justify-between h-full pt-1">
                    <div>
                      <h3 className="font-serif font-bold text-amber-950 text-base sm:text-lg mb-1 leading-tight group-hover:text-amber-800 transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-amber-950/75 leading-relaxed mb-4 font-normal">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <a
                        href={serviceLinks[index]}
                        className="inline-flex items-center space-x-1.5 bg-[#09261b] hover:bg-[#061c13] text-amber-100 font-medium text-xs px-4 py-2 rounded-xl transition-colors shadow-sm"
                      >
                        <span>{t.learnMore}</span>
                        <FaArrowRight className="text-[10px]" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How It Works & FAQ Section */}
        <section className="relative w-full overflow-hidden bg-[#fcf8ed] px-4 py-16 sm:px-6 lg:px-12 lg:py-20">
          <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#d4af37]/5 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-[#0d3b28]/5 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl space-y-20">
            {/* HOW IT WORKS */}
            <div>
              <SectionHeading>{t.howItWorks}</SectionHeading>

              <p className="mx-auto -mt-5 mb-12 max-w-xl text-center text-sm leading-relaxed text-amber-950/65 sm:text-base">
                {t.howDescription}
              </p>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
                {t.steps.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="group relative flex h-full min-h-[235px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#d4af37]/40 bg-[#f7f2e1] px-6 py-9 text-center shadow-[0_5px_20px_rgba(3,30,19,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#b28a32]/70 hover:shadow-[0_15px_30px_rgba(3,30,19,0.10)]">
                      <div className="absolute left-1/2 top-0 h-[3px] w-16 -translate-x-1/2 rounded-b-full bg-[#c49a3a] transition-all duration-300 group-hover:w-28" />

                      <div className="absolute right-4 top-4 font-serif text-3xl font-bold text-[#d4af37]/20">
                        0{index + 1}
                      </div>

                      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#09261b] text-2xl text-[#ebd082] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                        {stepsIcons[index]}
                      </div>

                      <h3 className="mb-3 font-serif text-xl font-bold text-[#0d3b28]">
                        {item.title}
                      </h3>

                      <p className="max-w-xs text-sm leading-7 text-amber-950/70">
                        {item.description}
                      </p>

                      <div className="mt-5 h-px w-12 bg-[#d4af37]/60 transition-all duration-300 group-hover:w-20" />
                    </div>

                    {index !== t.steps.length - 1 && (
                      <div className="absolute -right-4 top-1/2 z-20 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#fcf8ed] text-xs text-[#a4771e] shadow-sm md:flex">
                        <FaArrowRight />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ SECTION */}
            <div>
              <SectionHeading>{t.faqTitle}</SectionHeading>

              <p className="mx-auto -mt-5 mb-12 max-w-xl text-center text-sm leading-relaxed text-amber-950/65 sm:text-base">
                {t.faqDescription}
              </p>

              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* LEFT IMAGE */}
                <div className="flex justify-center lg:col-span-4">
                  <div className="relative w-full max-w-[310px]">
                    <div className="rounded-t-[160px] rounded-b-[24px] bg-gradient-to-b from-[#ebd082] via-[#b78b31] to-[#80601c] p-[5px] shadow-[0_15px_35px_rgba(3,30,19,0.18)]">
                      <div className="overflow-hidden rounded-t-[155px] rounded-b-[20px] border-[5px] border-[#fcf8ed]">
                        <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR74_Qjtw2dgqWYVUqqeVkx8QsnAOaDKHBB1pByUvMzbw&s=10"
                          alt="Beautiful mosque architecture"
                          className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#d4af37]/60 bg-[#09261b] px-5 py-3 text-sm font-semibold text-[#ebd082] shadow-lg">
                      <FaMosque />
                      {t.spiritualGuidance}
                    </div>
                  </div>
                </div>

                {/* RIGHT FAQ ACCORDION */}
                <div className="flex flex-col gap-4 lg:col-span-8">
                  {t.faqs.map((faq, index) => {
                    const id = index + 1;
                    const isOpen = openId === id;

                    return (
                      <div
                        key={id}
                        className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? "border-[#c49a3a]/70 bg-[#f7f2e1] shadow-md"
                            : "border-[#d4af37]/30 bg-[#f7f2e1]/70 shadow-sm hover:border-[#c49a3a]/60"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFAQ(id)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        >
                          <div className="flex items-center gap-4">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#09261b] font-serif text-xs font-bold text-[#ebd082]">
                              {String(id).padStart(2, "0")}
                            </span>

                            <span className="font-serif text-sm font-bold text-[#3c2c12] sm:text-base">
                              {faq.question}
                            </span>
                          </div>

                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                              isOpen
                                ? "rotate-180 bg-[#09261b] text-[#ebd082]"
                                : "bg-[#e9dfc4] text-[#795a1d]"
                            }`}
                          >
                            {isOpen ? (
                              <FaMinus className="text-xs" />
                            ) : (
                              <FaPlus className="text-xs" />
                            )}
                          </span>
                        </button>

                        <div
                          className={`grid transition-all duration-300 ease-in-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="border-t border-[#d4af37]/25 px-5 pb-5 pt-4 sm:px-6">
                              <p className="pl-12 text-sm leading-7 text-amber-950/75">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Servicespage;