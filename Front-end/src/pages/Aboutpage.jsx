
import React from 'react';
import {
  FaHome,
  FaChevronRight,
  FaMosque,
  FaBookOpen,
  FaEye,
  FaHeart,
  FaHandshake,
  FaSeedling,
  FaUsers,
  FaStar,
  FaCheckCircle,
  FaQuoteLeft,
  FaUserTie,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import aboutBack from '../assets/aboutus.png';

function Aboutpage() {
  const { lang } = useLanguage();

  // About Page Translations
  const translations = {
    en: {
      home: 'Home',
      aboutUs: 'About Us',
      heroSubtitle: 'A Path of Knowledge, Compassion & Spiritual Growth',

      ourStory: 'Our Story',
      storyPara1:
        'Our journey is rooted in the timeless teachings of Islam and the profound wisdom of Sufism. We are dedicated to spreading true knowledge, promoting spiritual well-being, and guiding individuals towards a peaceful and purposeful life.',
      storyPara2:
        'Through authentic Islamic teachings, spiritual guidance, and compassionate service, we strive to build a community that lives with faith, kindness and selflessness. Our mission is not just to share knowledge, but to inspire positive change in hearts and society.',

      mission: 'Our Mission',
      missionDesc:
        'To spread authentic Islamic knowledge, provide spiritual guidance, and serve humanity with compassion and sincerity.',
      vision: 'Our Vision',
      visionDesc:
        'To build a peaceful, knowledgeable and compassionate society rooted in faith, where every individual finds spiritual peace.',

      valuesHeading: 'Our Values',
      values: [
        {
          title: 'Faith',
          description: 'Strengthening our connection with Allah.',
        },
        {
          title: 'Knowledge',
          description: 'Seeking and sharing beneficial knowledge.',
        },
        {
          title: 'Compassion',
          description: 'Caring for humanity with kindness.',
        },
        {
          title: 'Service',
          description: 'Serving others selflessly.',
        },
      ],

      journeyHeading: 'Our Journey',
      journey: [
        {
          title: 'Early Days',
          description: 'A humble beginning with a big purpose.',
        },
        {
          title: 'Knowledge Spread',
          description: 'Sharing Islamic teachings with the community.',
        },
        {
          title: 'Growing Community',
          description: 'Connecting with seekers across regions.',
        },
        {
          title: 'Expanding Services',
          description: 'Guidance, courses and spiritual support.',
        },
        {
          title: 'A Brighter Future',
          description: 'Continuing our mission for generations.',
        },
      ],

      spiritualGuide: 'Our Spiritual Guide',
      guideBadge: 'Spiritual Guide & Founder',
      guideDescription:
        'A dedicated scholar and spiritual guide, committed to the teachings of Islam and the principles of Sufism. With years of experience in Islamic knowledge, spiritual counseling and community service, he continues to inspire thousands towards a righteous and peaceful life.',
      credentials: 'Credentials',
      qualifications: [
        'Islamic Scholar',
        'Spiritual Guide',
        'Community Leader',
        'Peace Advocate',
      ],
      quote:
        'True knowledge brings peace, and compassion builds a better world.',
      quoteAuthor: '— Your Name',
    },

    hi: {
      home: 'होम',
      aboutUs: 'हमारे बारे में',
      heroSubtitle: 'ज्ञान, करुणा और आध्यात्मिक विकास का एक मार्ग',

      ourStory: 'हमारी कहानी',
      storyPara1:
        'हमारी यात्रा इस्लाम की शाश्वत शिक्षाओं और सूफीवाद की गहरी बुद्धिमत्ता पर आधारित है। हम सच्चे ज्ञान का प्रसार करने, आध्यात्मिक कल्याण को बढ़ावा देने और लोगों को शांतिपूर्ण एवं उद्देश्यपूर्ण जीवन की ओर मार्गदर्शन करने के लिए समर्पित हैं।',
      storyPara2:
        'प्रामाणिक इस्लामी शिक्षाओं, आध्यात्मिक मार्गदर्शन और करुणामय सेवा के माध्यम से हम एक ऐसे समाज का निर्माण करना चाहते हैं जो ईमान, दयालुता और निस्वार्थ सेवा के साथ जीवन जीए। हमारा उद्देश्य केवल ज्ञान बांटना नहीं, बल्कि लोगों के दिलों और समाज में सकारात्मक बदलाव लाना है।',

      mission: 'हमारा मिशन',
      missionDesc:
        'प्रामाणिक इस्लामी ज्ञान का प्रसार करना, आध्यात्मिक मार्गदर्शन प्रदान करना और करुणा एवं ईमानदारी के साथ मानवता की सेवा करना।',
      vision: 'हमारा विजन',
      visionDesc:
        'ईमान पर आधारित एक शांतिपूर्ण, ज्ञानवान और दयालु समाज का निर्माण करना, जहां हर व्यक्ति को आध्यात्मिक शांति मिले।',

      valuesHeading: 'हमारे मूल्य',
      values: [
        {
          title: 'ईमान',
          description: 'अल्लाह के साथ अपने रिश्ते को मजबूत बनाना।',
        },
        {
          title: 'ज्ञान',
          description: 'लाभदायक ज्ञान प्राप्त करना और दूसरों तक पहुंचाना।',
        },
        {
          title: 'करुणा',
          description: 'दयालुता के साथ पूरी मानवता की सेवा करना।',
        },
        {
          title: 'सेवा',
          description: 'निस्वार्थ भाव से दूसरों की सेवा करना।',
        },
      ],

      journeyHeading: 'हमारी यात्रा',
      journey: [
        {
          title: 'शुरुआती दिन',
          description: 'एक बड़े उद्देश्य के साथ एक विनम्र शुरुआत।',
        },
        {
          title: 'ज्ञान का प्रसार',
          description: 'समाज के लोगों तक इस्लामी शिक्षाओं को पहुंचाना।',
        },
        {
          title: 'बढ़ता हुआ समुदाय',
          description: 'अलग-अलग क्षेत्रों के साधकों को जोड़ना।',
        },
        {
          title: 'सेवाओं का विस्तार',
          description: 'मार्गदर्शन, पाठ्यक्रम और आध्यात्मिक सहायता।',
        },
        {
          title: 'एक उज्ज्वल भविष्य',
          description: 'आने वाली पीढ़ियों तक अपने मिशन को जारी रखना।',
        },
      ],

      spiritualGuide: 'हमारे आध्यात्मिक मार्गदर्शक',
      guideBadge: 'आध्यात्मिक मार्गदर्शक एवं संस्थापक',
      guideDescription:
        'इस्लाम की शिक्षाओं और सूफीवाद के सिद्धांतों के प्रति समर्पित एक विद्वान और आध्यात्मिक मार्गदर्शक। इस्लामी ज्ञान, आध्यात्मिक परामर्श और सामुदायिक सेवा के वर्षों के अनुभव के साथ, वे हजारों लोगों को नेक और शांतिपूर्ण जीवन की ओर प्रेरित करते हैं।',
      credentials: 'योग्यताएं',
      qualifications: [
        'इस्लामी विद्वान',
        'आध्यात्मिक मार्गदर्शक',
        'समुदाय के नेता',
        'शांति के समर्थक',
      ],
      quote:
        'सच्चा ज्ञान शांति लाता है और करुणा एक बेहतर दुनिया का निर्माण करती है।',
      quoteAuthor: '— आपका नाम',
    },
  };

  const t = translations[lang] || translations.en;

  const valuesIcons = [
    <FaMosque />,
    <FaBookOpen />,
    <FaHeart />,
    <FaHandshake />,
  ];

  const journeyIcons = [
    <FaSeedling />,
    <FaBookOpen />,
    <FaUsers />,
    <FaHeart />,
    <FaStar />,
  ];

  return (
    <div>
      <main>
        {/* 1. About Hero Banner */}
        <section className="relative w-full overflow-hidden mt-12 bg-[#031e13] font-sans">
          <div
            className="relative w-full h-[250px] sm:h-[270px] lg:h-[286px] overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${aboutBack})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent"></div>

            <div className="relative z-10 flex h-full w-full items-center">
              <div className="w-full max-w-2xl pl-6 sm:pl-12 md:pl-16 lg:pl-[8%] pr-4 text-white">

                {/* Breadcrumb */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#062417]/85 px-3 py-1.5 text-[11px] sm:text-sm text-amber-100 backdrop-blur-sm shadow-md mb-4 sm:mb-5">
                  <FaHome className="text-amber-300" />
                  <Link to="/" className="transition-colors hover:text-amber-300">
                    {t.home}
                  </Link>
                  <FaChevronRight className="text-[10px] text-amber-300/80" />
                  <span className="font-medium text-amber-200">
                    {t.aboutUs}
                  </span>
                </div>

                {/* Heading */}
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[68px] leading-none font-medium tracking-wide text-[#fffaf0] drop-shadow-lg mb-3">
                  {t.aboutUs}
                </h1>

                {/* Subtitle */}
                <p className="text-xs sm:text-base lg:text-lg font-medium leading-relaxed text-white/95 drop-shadow-md mb-5">
                  {t.heroSubtitle}
                </p>

                <div className="flex items-center gap-3 w-full max-w-[270px]">
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-[#d4af37] to-[#d4af37]/30"></span>
                  <FaMosque className="shrink-0 text-[#d4af37] text-sm" />
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-[#d4af37] to-[#d4af37]/30"></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Our Story Section */}
        <section className="relative w-full bg-[#fcf8ed] py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">

            {/* Story */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">

              <div className="lg:col-span-6 flex justify-center">
                <div className="relative w-full max-w-xl aspect-[16/9] p-2">
                  <div className="w-full h-full rounded-3xl border-2 border-[#d4af37]/60 p-1.5 shadow-xl bg-[#fcf8ed] relative">
                    <div className="w-full h-full rounded-2xl overflow-hidden relative">
                      <img
                        src="https://images.openai.com/static-rsc-4/mWTREwBJY13889xiZVx9M8Ha4mJwcZ-u0Fb5yv1XneuJuF-TbAMo_Qth29S8E2GFiGYOQe2w2b5Nppc2boeOO-nwN-xlXZO9_Mh0mH-19Q-IRW7ids4E6o-n2NrjgZxR7iPh-Hy7Z4mOhAbdsO69FEFLgh44YNTJqg0dvFUAKqygA5v-Tco25L8gRCfBT12D?purpose=fullsize"
                        alt="Sheikh Zayed Mosque"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="w-10 h-[1.5px] bg-[#d4af37]"></span>
                  <FaMosque className="text-[#d4af37] text-sm" />
                  <span className="w-10 h-[1.5px] bg-[#d4af37]"></span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0d3b28] mb-6">
                  {t.ourStory}
                </h2>

                <p className="text-amber-950/80 text-sm sm:text-base leading-relaxed mb-4 font-normal">
                  {t.storyPara1}
                </p>

                <p className="text-amber-950/80 text-sm sm:text-base leading-relaxed font-normal">
                  {t.storyPara2}
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="relative bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 flex items-start space-x-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-[#09261b] text-amber-300 flex items-center justify-center text-2xl shrink-0 shadow-md">
                  <FaBookOpen />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-2xl text-[#0d3b28] mb-2">
                    {t.mission}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-950/80 font-normal leading-relaxed">
                    {t.missionDesc}
                  </p>
                </div>
              </div>

              <div className="relative bg-white/70 backdrop-blur-sm border border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 flex items-start space-x-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-[#09261b] text-amber-300 flex items-center justify-center text-2xl shrink-0 shadow-md">
                  <FaEye />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-2xl text-[#0d3b28] mb-2">
                    {t.vision}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-950/80 font-normal leading-relaxed">
                    {t.visionDesc}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. Our Values Section */}
        <section className="relative w-full bg-[#fcf8ed] py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">

            <div className="text-center mb-12 flex flex-col items-center">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <span className="w-12 sm:w-20 h-[1.5px] bg-[#d4af37]"></span>
                <FaMosque className="text-[#d4af37] text-base" />
                <span className="w-12 sm:w-20 h-[1.5px] bg-[#d4af37]"></span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0d3b28] tracking-wide">
                {t.valuesHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.values.map((val, index) => (
                <div
                  key={index}
                  className="relative bg-white/80 backdrop-blur-sm border border-[#d4af37]/40 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
                    <div
                      className="absolute inset-0 bg-[#09261b] shadow-md transition-transform duration-300 group-hover:rotate-45"
                      style={{
                        borderRadius: '35% 65% 65% 35% / 35% 35% 65% 65%',
                      }}
                    ></div>
                    <div className="relative z-10 text-amber-300 text-2xl">
                      {valuesIcons[index]}
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#0d3b28] mb-2">
                    {val.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-amber-950/80 font-normal leading-relaxed max-w-[200px]">
                    {val.description}
                  </p>

                  <div className="absolute top-1.5 left-1.5 w-4 h-4 border-t border-l border-[#d4af37]/60 rounded-tl-lg pointer-events-none"></div>
                  <div className="absolute top-1.5 right-1.5 w-4 h-4 border-t border-r border-[#d4af37]/60 rounded-tr-lg pointer-events-none"></div>
                  <div className="absolute bottom-1.5 left-1.5 w-4 h-4 border-b border-l border-[#d4af37]/60 rounded-bl-lg pointer-events-none"></div>
                  <div className="absolute bottom-1.5 right-1.5 w-4 h-4 border-b border-r border-[#d4af37]/60 rounded-br-lg pointer-events-none"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Our Journey Section */}
        <section className="relative w-full bg-[#fcf8ed] py-20 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">

            <div className="text-center mb-16 flex flex-col items-center">
              <div className="flex items-center justify-center space-x-3 mb-2 w-full max-w-md">
                <span className="flex-grow h-[1.5px] bg-gradient-to-r from-transparent to-[#d4af37]"></span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0d3b28] tracking-wide px-2">
                  {t.journeyHeading}
                </h2>
                <span className="flex-grow h-[1.5px] bg-gradient-to-l from-transparent to-[#d4af37]"></span>
              </div>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute top-10 left-12 right-12 h-[2px] bg-[#d4af37]/65 z-0"></div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
                {t.journey.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
                      <div
                        className="absolute inset-0 bg-[#09261b] shadow-md transition-transform duration-300 group-hover:scale-110"
                        style={{
                          borderRadius: '35% 65% 65% 35% / 35% 35% 65% 65%',
                        }}
                      ></div>
                      <div className="relative z-10 text-amber-300 text-xl">
                        {journeyIcons[index]}
                      </div>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-[#0d3b28] mb-1.5">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-amber-950/75 font-normal leading-relaxed max-w-[210px]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Spiritual Guide Section */}
        <section className="relative w-full bg-[#fcf8ed] py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">

            <div className="bg-[#f7f2e1]/70 backdrop-blur-sm border border-[#d4af37]/40 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

                {/* Guide Image */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center">
                  <div className="relative w-full max-w-[280px] sm:max-w-[300px]">

                    <div
                      className="w-full aspect-[4/5] bg-gradient-to-b from-[#d4af37] via-[#c59b27] to-[#8a6810] p-[3px] shadow-lg"
                      style={{
                        clipPath:
                          'polygon(0% 100%, 0% 25%, 15% 12%, 35% 3%, 50% 0%, 65% 3%, 85% 12%, 100% 25%, 100% 100%)',
                        borderRadius: '0 0 1.5rem 1.5rem',
                      }}
                    >
                      <div
                        className="w-full h-full bg-gradient-to-b from-[#082e1d] to-[#031910] overflow-hidden flex items-end justify-center relative"
                        style={{
                          clipPath:
                            "polygon(0% 100%, 0% 25%, 15% 12%, 35% 3%, 50% 0%, 65% 3%, 85% 12%, 100% 25%, 100% 100%)",
                          borderRadius: "0 0 1.4rem 1.4rem",
                        }}
                      >
                        <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR74_Qjtw2dgqWYVUqqeVkx8QsnAOaDKHBB1pByUvMzbw&s=10"
                          alt="Profile"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 bg-[#09261b] border border-[#d4af37]/60 text-amber-100 text-xs sm:text-sm font-medium py-2 rounded-full text-center shadow-md whitespace-nowrap">
                      {t.guideBadge}
                    </div>
                  </div>
                </div>

                {/* Guide Details */}
                <div className="lg:col-span-5 flex flex-col justify-center text-left pt-4 lg:pt-0">
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0d3b28] mb-4">
                    {t.spiritualGuide}
                  </h2>

                  <p className="text-amber-950/80 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {t.guideDescription}
                  </p>

                  <div className="pt-2">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="font-serif font-bold text-base text-[#0d3b28]">
                        {t.credentials}
                      </h3>
                      <span className="w-16 h-[1px] bg-[#d4af37]/60"></span>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 text-xs sm:text-sm text-amber-950 font-medium">
                      {t.qualifications.map((item, index) => (
                        <div key={index} className="flex items-center space-x-1.5">
                          <FaCheckCircle className="text-[#09261b] text-sm shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote Card */}
                <div className="lg:col-span-3 flex justify-center lg:justify-end">
                  <div className="bg-white/80 backdrop-blur-sm border border-[#d4af37]/50 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-sm w-full max-w-sm relative">

                    <FaQuoteLeft className="text-[#c29b38] text-3xl mb-3 opacity-80" />

                    <p className="text-amber-950/90 text-sm sm:text-base font-serif italic leading-relaxed mb-4">
                      "{t.quote}"
                    </p>

                    <span className="text-amber-900 text-xs sm:text-sm font-semibold">
                      {t.quoteAuthor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Corners */}
              <div className="absolute top-2 left-2 w-5 h-5 border-t border-l border-[#d4af37]/60 rounded-tl-xl pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-5 h-5 border-t border-r border-[#d4af37]/60 rounded-tr-xl pointer-events-none"></div>
              <div className="absolute bottom-2 left-2 w-5 h-5 border-b border-l border-[#d4af37]/60 rounded-bl-xl pointer-events-none"></div>
              <div className="absolute bottom-2 right-2 w-5 h-5 border-b border-r border-[#d4af37]/60 rounded-br-xl pointer-events-none"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Aboutpage;
