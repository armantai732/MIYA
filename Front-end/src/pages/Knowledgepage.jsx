import React from 'react';
import {
  FaHome,
  FaChevronRight,
  FaMosque,
  FaArrowRight,
  FaBookOpen,
  FaPrayingHands,
  FaBalanceScale,
  FaHandsHelping,
  FaHeart,
  FaStar,
  FaQuoteLeft,
  FaCalendarAlt,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import hero from '../assets/SpiritualKnowledge.png';

function Knowledgepage() {
  const { lang } = useLanguage();

  // Knowledge Page Translations
  const translations = {
    en: {
      home: 'Home',
      pageTitle: 'Spiritual Knowledge',
      heroSubtitle:
        'Learn, Reflect and Grow with the Timeless Wisdom of Islam and the Teachings of Sufism.',
      exploreKnowledge: 'Explore Knowledge',

      exploreDiscover: 'Explore & Discover',
      exploreOur: 'Explore Our',
      knowledgeCategories: 'Knowledge Categories',
      categoriesDescription:
        'Discover meaningful Islamic teachings, spiritual wisdom and timeless guidance through our carefully organized knowledge categories.',
      exploreCategory: 'Explore Category',
      knowledgeQuote: 'Seek knowledge from the cradle to the grave.',

      categories: [
        {
          title: 'Quran & Tafseer',
          description:
            'Understand the Divine Book with authentic explanation and deeper insight.',
        },
        {
          title: 'Sunnah & Hadith',
          description:
            'Explore the teachings and traditions of Prophet Muhammad ﷺ.',
        },
        {
          title: 'Sufism & Tasawwuf',
          description:
            'Discover the journey of spiritual growth and inner peace.',
        },
        {
          title: 'Islamic Ethics',
          description:
            'Learn values of honesty, kindness and righteous living.',
        },
        {
          title: 'Dua & Zikr',
          description:
            'Strengthen your connection with Allah through remembrance.',
        },
        {
          title: 'Spiritual Wellness',
          description:
            'Explore guidance for a peaceful, balanced and mindful life.',
        },
      ],

      featuredLabel: 'Featured Knowledge',
      featuredTitle: 'The Light of Guidance',
      featuredDescription:
        'Islam is a complete way of life, bringing peace to the heart, guidance to the mind and blessings to the soul.',
      readMore: 'Read More',
      knowledgeIsLight: 'Knowledge is Light',
      learnReflectPractice: 'Learn • Reflect • Practice',
      knowledgeBadge: 'Knowledge',
      quote:
        'Indeed, in the remembrance of Allah do hearts find peace.',
      surahReference: '— Surah Ar-Ra’d (13:28)',

      latestArticles: 'Latest Articles & Insights',
      articlesDescription:
        'Read our latest articles for spiritual growth and guidance',

      articles: [
        {
          title: 'The Importance of Quran in Our Daily Life',
          date: 'Nov 01, 2025',
        },
        {
          title: 'Benefits of Salah in Life',
          date: 'Oct 28, 2025',
        },
        {
          title: 'Power of Dua',
          date: 'Oct 25, 2025',
        },
        {
          title: 'Spiritual Peace Tips',
          date: 'Oct 22, 2025',
        },
      ],
    },

    hi: {
      home: 'होम',
      pageTitle: 'आध्यात्मिक ज्ञान',
      heroSubtitle:
        'इस्लाम की शाश्वत बुद्धिमत्ता और सूफीवाद की शिक्षाओं से सीखें, विचार करें और आगे बढ़ें।',
      exploreKnowledge: 'ज्ञान का अन्वेषण करें',

      exploreDiscover: 'जानें और खोजें',
      exploreOur: 'हमारी खोज करें',
      knowledgeCategories: 'ज्ञान की श्रेणियां',
      categoriesDescription:
        'हमारी व्यवस्थित ज्ञान श्रेणियों के माध्यम से इस्लामी शिक्षाओं, आध्यात्मिक ज्ञान और शाश्वत मार्गदर्शन को जानें।',
      exploreCategory: 'श्रेणी देखें',
      knowledgeQuote: 'पालने से लेकर कब्र तक ज्ञान प्राप्त करो।',

      categories: [
        {
          title: 'कुरआन और तफ़सीर',
          description:
            'अल्लाह की किताब को प्रामाणिक व्याख्या और गहरी समझ के साथ जानें।',
        },
        {
          title: 'सुन्नत और हदीस',
          description:
            'पैगंबर मुहम्मद ﷺ की शिक्षाओं और परंपराओं को जानें।',
        },
        {
          title: 'सूफिज्म और तसव्वुफ',
          description:
            'आध्यात्मिक विकास और आंतरिक शांति की यात्रा को समझें।',
        },
        {
          title: 'इस्लामी नैतिकता',
          description:
            'ईमानदारी, दयालुता और नेक जीवन के मूल्यों को सीखें।',
        },
        {
          title: 'दुआ और ज़िक्र',
          description:
            'अल्लाह के ज़िक्र के माध्यम से अपना रिश्ता मजबूत बनाएं।',
        },
        {
          title: 'आध्यात्मिक स्वास्थ्य',
          description:
            'शांतिपूर्ण, संतुलित और जागरूक जीवन के लिए मार्गदर्शन प्राप्त करें।',
        },
      ],

      featuredLabel: 'विशेष आध्यात्मिक ज्ञान',
      featuredTitle: 'मार्गदर्शन का प्रकाश',
      featuredDescription:
        'इस्लाम जीवन जीने का एक संपूर्ण तरीका है, जो दिल को सुकून, मन को मार्गदर्शन और आत्मा को बरकत प्रदान करता है।',
      readMore: 'और पढ़ें',
      knowledgeIsLight: 'ज्ञान ही प्रकाश है',
      learnReflectPractice: 'सीखें • विचार करें • अमल करें',
      knowledgeBadge: 'ज्ञान',
      quote:
        'बेशक, अल्लाह के ज़िक्र से ही दिलों को सुकून मिलता है।',
      surahReference: '— सूरह अर-रअद (13:28)',

      latestArticles: 'नवीनतम लेख और विचार',
      articlesDescription:
        'आध्यात्मिक विकास और मार्गदर्शन के लिए हमारे नवीनतम लेख पढ़ें।',

      articles: [
        {
          title: 'हमारे दैनिक जीवन में कुरआन का महत्व',
          date: '01 नवंबर, 2025',
        },
        {
          title: 'जीवन में नमाज़ के फायदे',
          date: '28 अक्टूबर, 2025',
        },
        {
          title: 'दुआ की ताकत',
          date: '25 अक्टूबर, 2025',
        },
        {
          title: 'आध्यात्मिक शांति के उपाय',
          date: '22 अक्टूबर, 2025',
        },
      ],
    },
  };

  const t = translations[lang] || translations.en;

  const categoryIcons = [
    <FaBookOpen />,
    <FaMosque />,
    <FaPrayingHands />,
    <FaBalanceScale />,
    <FaHandsHelping />,
    <FaHeart />,
  ];

  const categoryLinks = [
    '#quran',
    '#sunnah',
    '#sufism',
    '#ethics',
    '#dua',
    '#wellness',
  ];

  const articlesImages = [
    'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCOyhlADya34yvRBwsSuK7bR6GtINdrMvNIfvTbtHAiQ&s=10',
    'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=800&auto=format&fit=crop',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJyyzTE2F-zez5nXrjNTDHPKr91BVFOfyRhFSFNjLO0Q&s=10',
  ];

  const articlesLinks = [
    '#article-1',
    '#article-2',
    '#article-3',
    '#article-4',
  ];

  return (
    <div>
      <main>

        {/* 1. Spiritual Knowledge Hero Section */}
        <section className="relative w-full bg-[#fcf8ed] py-4 sm:py-6 font-sans overflow-hidden">

          <div
            className="relative w-full overflow-hidden border-y border-[#a88238]/50 shadow-xl"
            style={{
              backgroundImage: `url(${hero})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#031e13]/95 via-[#031e13]/80 to-[#031e13]/20"></div>

            <div className="relative z-10 flex min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] items-center px-6 sm:px-12 lg:px-[8%]">
              <div className="w-full max-w-3xl py-12">

                <div className="flex items-center gap-3 mb-5">
                  <span className="w-12 h-[1px] bg-[#d4af37]"></span>
                  <FaMosque className="text-[#d4af37] text-lg" />
                  <span className="w-12 h-[1px] bg-[#d4af37]"></span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-medium text-[#fffaf0] mb-5 tracking-wide leading-tight drop-shadow-lg">
                  {t.pageTitle}
                </h1>

                <p className="text-emerald-50/90 text-sm sm:text-base lg:text-lg font-light leading-relaxed max-w-xl mb-8">
                  {t.heroSubtitle}
                </p>

                <a
                  href="#explore"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#cba03a] hover:brightness-110 text-[#2b210b] font-semibold px-6 sm:px-7 py-3.5 rounded-lg shadow-lg transition-all duration-300 text-sm sm:text-base"
                >
                  <span>{t.exploreKnowledge}</span>
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <div className="flex items-center gap-3 mt-8 max-w-sm">
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-[#d4af37] to-transparent"></span>
                  <FaMosque className="text-[#d4af37] text-sm" />
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-[#d4af37] to-transparent"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="w-full px-5 sm:px-10 lg:px-[8%] mt-5 flex items-center gap-2 text-xs sm:text-sm text-amber-950 font-medium">
            <FaHome className="text-amber-800" />
            <Link
              to="/"
              className="hover:text-amber-700 hover:underline transition-colors"
            >
              {t.home}
            </Link>
            <FaChevronRight className="text-[10px] text-amber-800/60" />
            <span className="text-amber-900 font-semibold">
              {t.pageTitle}
            </span>
          </div>
        </section>

        {/* 2. Knowledge Categories Section */}
        <section
          id="explore"
          className="relative w-full overflow-hidden bg-[#fcf8ed] py-16 font-sans sm:py-20 lg:py-24"
        >
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d4af37]/10 blur-[100px]" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-900/10 blur-[100px]" />

          <div className="pointer-events-none absolute left-0 top-0 h-24 w-24 border-l border-t border-[#d4af37]/40 sm:h-36 sm:w-36" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 border-b border-r border-[#d4af37]/40 sm:h-36 sm:w-36" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

            {/* Section Header */}
            <div className="mx-auto mb-12 -mt-14 max-w-3xl text-center sm:mb-16">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-5 py-2">
                <FaStar className="text-[10px] text-[#b18a2d]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#8a6810] sm:text-xs">
                  {t.exploreDiscover}
                </span>
                <FaStar className="text-[10px] text-[#b18a2d]" />
              </div>

              <h2 className="font-serif text-3xl font-bold leading-tight text-[#0d3b28] sm:text-4xl lg:text-5xl">
                {t.exploreOur}
                <span className="block text-[#b18a2d]">
                  {t.knowledgeCategories}
                </span>
              </h2>

              <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
                <span className="h-px flex-1 bg-[#d4af37]/70" />
                <FaMosque className="text-sm text-[#b18a2d]" />
                <span className="text-xs text-[#d4af37]">❖</span>
                <span className="h-px flex-1 bg-[#d4af37]/70" />
              </div>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-amber-950/70 sm:text-base">
                {t.categoriesDescription}
              </p>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
              {t.categories.map((cat, index) => (
                <div
                  key={index}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#d4af37]/35 bg-white/80 p-6 shadow-[0_8px_30px_rgba(3,30,19,0.05)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#d4af37]/80 hover:bg-white hover:shadow-[0_20px_45px_rgba(3,30,19,0.12)] sm:p-7"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#d4af37]/10 transition-transform duration-500 group-hover:scale-150" />

                  <div className="absolute right-6 top-6 font-serif text-sm font-bold tracking-widest text-[#b18a2d]/50">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="relative mb-6 flex h-[76px] w-[76px] items-center justify-center">
                    <div className="absolute inset-0 rotate-45 rounded-[19px] border border-[#d4af37]/50 bg-[#031e13] shadow-lg transition-transform duration-500 group-hover:rotate-[60deg] group-hover:scale-105" />

                    <div className="relative z-10 text-2xl text-[#ebd082] transition-transform duration-500 group-hover:scale-110">
                      {categoryIcons[index]}
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col">
                    <h3 className="font-serif text-xl font-bold text-[#0d3b28] transition-colors duration-300 group-hover:text-[#a47b1c] sm:text-2xl">
                      {cat.title}
                    </h3>

                    <div className="my-3 flex w-20 items-center gap-2">
                      <span className="h-[2px] flex-1 bg-[#d4af37]/70 transition-all duration-300 group-hover:w-full" />
                      <span className="text-[9px] text-[#b18a2d]">◆</span>
                    </div>

                    <p className="mb-7 flex-1 text-sm leading-7 text-amber-950/70">
                      {cat.description}
                    </p>

                    <a
                      href={categoryLinks[index]}
                      className="group/link inline-flex w-full items-center justify-between rounded-xl border border-[#0d3b28]/15 bg-[#031e13] px-5 py-3.5 text-sm font-semibold text-amber-50 shadow-sm transition-all duration-300 hover:border-[#d4af37] hover:bg-[#0d3b28]"
                    >
                      <span>{t.exploreCategory}</span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d4af37]/15 text-[#ebd082] transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:bg-[#d4af37] group-hover/link:text-[#031e13]">
                        <FaArrowRight className="text-[10px]" />
                      </span>
                    </a>
                  </div>

                  <div className="pointer-events-none absolute left-2 top-2 h-5 w-5 rounded-tl-lg border-l border-t border-[#d4af37]/50" />
                  <div className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 rounded-br-lg border-b border-r border-[#d4af37]/50" />
                </div>
              ))}
            </div>

            {/* Bottom Note */}
            <div className="mt-12 text-center">
              <p className="font-serif text-sm italic text-[#0d3b28]/70 sm:text-base">
                "{t.knowledgeQuote}"
              </p>
              <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-[#d4af37]/70" />
            </div>
          </div>
        </section>

        {/* 3. Featured Knowledge Section */}
        <section className="relative w-full bg-[#031e13] py-12 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">

          <div
            className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="absolute top-0 left-0 w-24 sm:w-36 h-24 sm:h-36 border-t-2 border-l-2 border-[#d4af37]/60 pointer-events-none z-10"></div>
          <div className="absolute bottom-0 right-0 w-24 sm:w-36 h-24 sm:h-36 border-b-2 border-r-2 border-[#d4af37]/60 pointer-events-none z-10"></div>

          <div className="max-w-7xl mx-auto relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              {/* Image */}
              <div className="flex justify-center lg:col-span-4 lg:justify-start">
                <div className="group relative w-full max-w-[350px]">
                  <div className="absolute -inset-2 rounded-[180px_180px_25px_25px] border border-[#d4af37]/70" />

                  <div className="relative overflow-hidden rounded-[170px_170px_22px_22px] border-[5px] border-[#b8932b] bg-[#06291a] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=1000&auto=format&fit=crop"
                        alt="Holy Quran and Islamic books"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#031e13] via-[#031e13]/60 to-transparent px-6 pb-8 pt-24">
                      <p className="font-serif text-xl font-bold text-amber-50">
                        {t.knowledgeIsLight}
                      </p>
                      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ebd082]">
                        {t.learnReflectPractice}
                      </p>
                    </div>
                  </div>

                  <div className="absolute -right-3 top-12 flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full border-[3px] border-[#031e13] bg-gradient-to-br from-[#ebd082] to-[#c59b27] shadow-xl sm:-right-5">
                    <FaBookOpen className="mb-1 text-xl text-[#031e13]" />
                    <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#031e13]">
                      {t.knowledgeBadge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Featured Content */}
              <div className="lg:col-span-5 flex flex-col items-start text-left text-white">
                <div className="flex items-center space-x-2 text-[#ebd082] text-xs sm:text-sm font-medium mb-2">
                  <FaMosque className="text-sm" />
                  <span className="tracking-wide">
                    {t.featuredLabel}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-amber-50 mb-4 tracking-wide">
                  {t.featuredTitle}
                </h2>

                <p className="text-emerald-100/80 text-xs sm:text-sm font-light leading-relaxed mb-6 max-w-md">
                  {t.featuredDescription}
                </p>

                <a
                  href="#read-more"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#ebd082] via-[#dfb85a] to-[#cba03a] hover:brightness-110 text-amber-950 font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-md transition-all duration-300"
                >
                  <span>{t.readMore}</span>
                  <FaArrowRight className="text-xs" />
                </a>
              </div>

              {/* Quran Quote */}
              <div className="lg:col-span-3 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm bg-[#06291a]/80 backdrop-blur-sm border border-[#d4af37]/50 rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center shadow-lg">

                  <FaQuoteLeft className="text-[#ebd082] text-2xl mb-3 opacity-90" />

                  <p className="text-amber-100/90 font-serif italic text-sm sm:text-base leading-relaxed mb-4">
                    "{t.quote}"
                  </p>

                  <span className="text-[#ebd082] text-xs sm:text-sm font-medium tracking-wide">
                    {t.surahReference}
                  </span>

                  <div className="flex items-center justify-center space-x-2 mt-4 w-full max-w-[120px]">
                    <span className="flex-grow h-[1px] bg-[#d4af37]/60"></span>
                    <span className="text-[#d4af37] text-[10px]">❖</span>
                    <span className="flex-grow h-[1px] bg-[#d4af37]/60"></span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. Latest Articles & Insights Section */}
        <section className="relative w-full bg-[#fcf8ed] py-16 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">

          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-repeat-x bg-bottom"
            style={{
              backgroundImage: `url('')`,
            }}
          ></div>

          <div className="max-w-7xl mx-auto relative z-10">

            {/* Section Header */}
            <div className="text-center mb-12 flex flex-col items-center">
              <div className="flex items-center justify-center space-x-3 mb-2 w-full max-w-lg">
                <span className="flex-grow h-[1.5px] bg-[#d4af37]/70"></span>
                <span className="text-[#d4af37] text-xs">◆</span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0d3b28] tracking-wide px-2">
                  {t.latestArticles}
                </h2>

                <span className="text-[#d4af37] text-xs">◆</span>
                <span className="flex-grow h-[1.5px] bg-[#d4af37]/70"></span>
              </div>

              <p className="text-amber-950/70 text-sm sm:text-base font-light">
                {t.articlesDescription}
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.articles.map((article, index) => (
                <div
                  key={index}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm border border-[#d4af37]/30 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1 group"
                >
                  <div className="relative h-44 sm:h-48 overflow-hidden">
                    <img
                      src={articlesImages[index]}
                      alt={article.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute top-3 left-3 bg-[#09261b] text-amber-200 text-xs font-medium px-3 py-1 rounded-full shadow-md flex items-center space-x-1.5 border border-amber-300/30">
                      <FaCalendarAlt className="text-[10px]" />
                      <span>{article.date}</span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow justify-between">
                    <h3 className="font-serif font-bold text-amber-950 text-base sm:text-lg leading-snug mb-6 group-hover:text-amber-800 transition-colors">
                      {article.title}
                    </h3>

                    <a
                      href={articlesLinks[index]}
                      className="inline-flex items-center space-x-1.5 font-semibold text-xs sm:text-sm text-amber-900 hover:text-amber-950 transition-colors pt-3 border-t border-amber-100"
                    >
                      <span>{t.readMore}</span>
                      <FaArrowRight className="text-[10px]" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Knowledgepage;
