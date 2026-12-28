"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

type Lang = "ar" | "en";
type Filter = "all" | "drinks" | "mafia";

const APK_URL = "/fel-qahwa/downloads/fel-qahwa-latest.apk";

const COPY: Record<Lang, Record<string, string>> = {
  ar: {
    brandName: "ف القهوة",
    backCitadel: "← Citadel",
    navHow: "بنلعب إزاي؟",
    navCast: "الشخصيات",
    navInstall: "التثبيت",
    navDownload: "حمّل APK",
    introTag: "موبايل واحد، والشلة كلها بتلعب!",
    introSkip: "تخطّي ✕",
    heroBadge1: "متاحة دلوقتي للأندرويد",
    heroBadge2: "أوفلاين 100%",
    heroTitle: "موبايل واحد، والشلة كلها بتلعب!",
    heroSubtitle:
      "لعبة مافيا القهوة لقعدات الصحاب من ٥ لـ ١٠ لاعبين من غير ما كل واحد يحمّل تطبيق أو حد يسيب اللعب عشان يبقى الراوي.",
    heroCtaDownload: "حمّل التطبيق (APK)",
    heroCtaHow: "بنلعب إزاي؟",
    heroMeta: "الإصدار 1.0.0 • Android APK (59 MB) • مجاني بالكامل وتحديثات تلقائية داخل اللعبة",
    stageLive: "مافيا القهوة",
    stagePlayers: "٥ لـ ١٠ لاعبين",
    vsText: "ضد",
    stageQuestion: "مين فيكم المافيا؟",
    stageSub: "دليل بالنهار • تصويت سرّي • صوت راوي عربي • نتيجة سينمائية",
    hl1Title: "موبايل واحد بس",
    hl1Desc: "الموبايل بيلف على الشلة بالترتيب مع شاشة تسليم آمنة بتخبي الدور لو الشاشة قفلت.",
    hl2Title: "راوي عربي مدمج",
    hl2Desc: "تعارف أول ليلة بصوت راوي حقيقي أوفلاين، ومحدش مضطر يسيب اللعب عشان يدير الجولة.",
    hl3Title: "كشف سينمائي واهتزاز",
    hl3Desc: "كروت 3D، شخصيات متحركة، أصوات تشويق واهتزازات تفاعلية لكل مرحلة في القعدة.",
    hl4Title: "بدون نت ولا حسابات",
    hl4Desc: "تشتغل في القهوة أو السفر بدون إنترنت. لا بنجمع بيانات ولا بنطلب إيميل.",
    howBadge: "طريقة اللعب",
    howTitle: "٤ خطوات وتبدأ القعدة",
    howSub: "كل جولة بتاخد دقائق ومش محتاجة أي شرح طويل.",
    step1Title: "جهّز القعدة والشخصيات",
    step1Desc: "اختاروا عدد اللاعبين (٥–١٠) وعدد المافيا، وكل واحد يختار مشروبه المفضل من ١٤ شخصية قهوة.",
    step2Title: "كشف الدور في السر",
    step2Desc: "سلّم الموبايل لكل لاعب يقلب كارت دوره الـ 3D ويخبّيه قبل ما يسلّم للي بعده.",
    step3Title: "الليل والتمويه الذكي",
    step3Desc: "نفس الشاشة بتظهر للكل بالليل عشان محدش يكشف اللي جنبه! المافيا بتختار ضحية وأهل القهوة بيموّهوا.",
    step4Title: "دليل الصبح والتصويت",
    step4Desc: "الصبح بيظهر دليل من ٣ لاعبين (فيهم مافيا على الأقل). اتناقشوا، صوّتوا سرّيًا، واكشفوا النتيجة!",
    castBadge: "١٤ شخصية + ٢ مافيا",
    castTitle: "شخصيات القعدة المتحركة",
    castSub: "كل شخصية لها حركتها الخاصة وروحها المميزة على القهوة.",
    filterAll: "الكل (١٦)",
    filterDrinks: "أهل القهوة (١٤)",
    filterMafia: "أشكال المافيا (٢)",
    winBadge: "نهايات سينمائية",
    winTitle: "فوز أهل القهوة ولا المافيا؟",
    winSub: "نقط مخفية لحد آخر لحظة وإعادة فورية بنفس الشلة بضغطة واحدة.",
    winVillageTitle: "أهل القهوة كسبوا!",
    winVillageDesc: "نقطة لكل تخمين صح ضد المافيا في كل نهار، حتى لو حد تاني هو اللي خرج.",
    winMafiaTitle: "المافيا كسبت!",
    winMafiaDesc: "نقطتين لكل عضو في فريق المافيا لو قدروا يسيطروا على القعدة.",
    installBadge: "تثبيت سريع في ١٥ ثانية",
    installTitle: "إزاي تثبّت الـ APK على الأندرويد؟",
    inst1Title: "حمّل ملف اللعبة",
    inst1Desc: "اضغط على زرار التحميل عشان ينزل ملف Fel-Qahwa-v1.0.0.apk على موبايلك.",
    inst2Title: "اسمح بالتثبيت",
    inst2Desc: "افتح الملف ولو طلب إذن «التثبيت من مصادر غير معروفة» فعّله للمتصفح ودوس تثبيت.",
    inst3Title: "افتح والعب مع الشلة!",
    inst3Desc: "اكتب اسمك، اختار صحابك، وابدأ أول جولة أوفلاين فورًا من غير إنترنت.",
    finalCta: "حمّل ف القهوة الآن (APK — مجاني)",
    iosNote: "متاحة حاليًا لأجهزة Android (arm64) • نسخة iOS ولعبة الأسئلة قريبًا",
    footerTagline: "موبايل واحد، والشلة كلها بتلعب.",
    footerCitadel: "زور موقع Citadel ←",
    toggleBtn: "EN",
  },
  en: {
    brandName: "Fel Qahwa",
    backCitadel: "← Citadel",
    navHow: "How to Play",
    navCast: "The Cast",
    navInstall: "Install APK",
    navDownload: "Download APK",
    introTag: "One Phone. The Whole Squad Plays!",
    introSkip: "Skip ✕",
    heroBadge1: "Available Now for Android",
    heroBadge2: "100% Offline",
    heroTitle: "One Phone. The Whole Squad Plays!",
    heroSubtitle:
      "Egyptian café Mafia for 5–10 friends on a single phone — no one has to download an app or sit out as the narrator.",
    heroCtaDownload: "Download Android APK",
    heroCtaHow: "How to Play",
    heroMeta: "v1.0.0 • Android APK (59 MB) • 100% Free with Instant In-App Update Checks",
    stageLive: "Mafia El Qahwa",
    stagePlayers: "5–10 Players",
    vsText: "VS",
    stageQuestion: "Who’s the Mafia?",
    stageSub: "Morning Clues • Secret Voting • Built-in Narrator • Cinematic Reveals",
    hl1Title: "Single-Phone Pass & Play",
    hl1Desc: "Safe handoff screens automatically hide secret roles if the phone locks or switches apps.",
    hl2Title: "Built-in Arabic Narrator",
    hl2Desc: "Night 1 Mafia acquaintance runs with offline Arabic voice cues so everyone stays in the game.",
    hl3Title: "Cinematic Reveals & Haptics",
    hl3Desc: "3D card flips, animated characters, drumroll suspense, confetti/embers, and tactile vibrations.",
    hl4Title: "Zero Internet, Zero Tracking",
    hl4Desc: "Play anywhere — cafés, road trips, or hangouts. No login, no cloud tracking, no ads.",
    howBadge: "HOW TO PLAY",
    howTitle: "4 Simple Steps to Start",
    howSub: "Rounds take minutes and anyone can jump in without a long explanation.",
    step1Title: "Set Up the Squad",
    step1Desc: "Pick 5–10 players, set Mafia count, and choose from 14 unique Egyptian café drink characters.",
    step2Title: "Secret 3D Role Reveal",
    step2Desc: "Pass the phone around — each player flips their secret 3D card and hides it before handing off.",
    step3Title: "Identical Night Screen",
    step3Desc: "Every player gets the exact same Night UI so nobody leaks their role! Mafia pick a target while citizens decoy.",
    step4Title: "Morning Clue & Secret Vote",
    step4Desc: "Morning reveals 3 suspects (guaranteed ≥1 Mafia). Debate, vote secretly, and watch the cinematic reveal!",
    castBadge: "14 DRINKS + 2 MAFIA SKINS",
    castTitle: "Meet the Animated Cast",
    castSub: "Every character brings its own personality and custom looping animation.",
    filterAll: "All (16)",
    filterDrinks: "Café Citizens (14)",
    filterMafia: "Mafia Skins (2)",
    winBadge: "CINEMATIC ENDINGS",
    winTitle: "Citizens or Mafia — Who Wins?",
    winSub: "Hidden scoring until the finale + one-tap instant replay with the same squad.",
    winVillageTitle: "Café Citizens Win!",
    winVillageDesc: "+1 point for every day you correctly voted against a Mafia member — even if someone else got eliminated.",
    winMafiaTitle: "Mafia Wins!",
    winMafiaDesc: "+2 points for every Mafia team member when they take over the café.",
    installBadge: "15-SECOND INSTALL",
    installTitle: "How to Install the Android APK",
    inst1Title: "Download the APK",
    inst1Desc: "Tap the download button to save Fel-Qahwa-v1.0.0.apk directly to your Android phone.",
    inst2Title: "Allow Install",
    inst2Desc: "Open the file and enable “Install from unknown sources” for your browser if prompted.",
    inst3Title: "Open & Play Offline!",
    inst3Desc: "Enter your name, add your friends, and start your first match immediately — no internet needed.",
    finalCta: "Download Fel Qahwa APK (Free)",
    iosNote: "Currently available for Android (arm64) • iOS & Trivia Mode coming soon",
    footerTagline: "One phone. The whole squad plays.",
    footerCitadel: "Visit Citadel →",
    toggleBtn: "عربي",
  },
};

const CAST = [
  { group: "drinks", ar: "مانجا", en: "Mango", motionAr: "ضحكة من القلب", motionEn: "Hearty Laugh", img: "/fel-qahwa/gifs/mango.gif", bg: "#ffe39b" },
  { group: "drinks", ar: "شاي", en: "Tea (Shai)", motionAr: "نطّة الفوز", motionEn: "Victory Jump", img: "/fel-qahwa/static/shai.png", bg: "#ffd58a" },
  { group: "drinks", ar: "ليمون بالنعناع", en: "Lemon Mint", motionAr: "غمزة وإبهام لفوق", motionEn: "Wink & Thumbs Up", img: "/fel-qahwa/gifs/lemon_mint.gif", bg: "#ddf7a1" },
  { group: "drinks", ar: "كركديه", en: "Karkadeh", motionAr: "لمعة النضارة", motionEn: "Shades Shine", img: "/fel-qahwa/gifs/karkadeh.gif", bg: "#ffcad2" },
  { group: "drinks", ar: "سحلب", en: "Sahlab", motionAr: "سلام بإيده", motionEn: "Warm Wave", img: "/fel-qahwa/gifs/sahlab.gif", bg: "#c4e7ff" },
  { group: "drinks", ar: "آيس كوفي", en: "Iced Coffee", motionAr: "رقصة السماعات", motionEn: "Headphone Groove", img: "/fel-qahwa/gifs/ice_coffee.gif", bg: "#ddcbff" },
  { group: "drinks", ar: "حمص الشام", en: "Homos El Sham", motionAr: "الشطّة ولّعت", motionEn: "Spicy Heat", img: "/fel-qahwa/gifs/homos.gif", bg: "#ffc8b6" },
  { group: "drinks", ar: "عصير قصب", en: "Sugarcane", motionAr: "استعراض عضلات", motionEn: "Muscle Flex", img: "/fel-qahwa/gifs/asab.gif", bg: "#deeea9" },
  { group: "drinks", ar: "إسبريسو", en: "Espresso", motionAr: "جري على السريع", motionEn: "Turbo Sprint", img: "/fel-qahwa/gifs/espresso.gif", bg: "#ffc3b4" },
  { group: "drinks", ar: "قهوة عربي", en: "Arabic Coffee", motionAr: "اتفضّل فنجان", motionEn: "Royal Pour", img: "/fel-qahwa/gifs/qahwa_arabi.gif", bg: "#c6eed4" },
  { group: "drinks", ar: "قهوة عادي", en: "Turkish Coffee", motionAr: "تحيّة على الرايق", motionEn: "Chill Salute", img: "/fel-qahwa/gifs/qahwa_adi.gif", bg: "#ffe6bf" },
  { group: "drinks", ar: "فرنساوي بالبندق", en: "French Hazelnut", motionAr: "غمزة وقلب", motionEn: "Wink & Heart", img: "/fel-qahwa/gifs/faransawy.gif", bg: "#ffd1e0" },
  { group: "drinks", ar: "شيشة فاخر", en: "Shisha Fakher", motionAr: "لمعة العدسة", motionEn: "Monocle Glint", img: "/fel-qahwa/gifs/shisha_fakher.gif", bg: "#a9efe3" },
  { group: "drinks", ar: "شيشة معسّل", en: "Shisha Moassel", motionAr: "غفوة وصحيان", motionEn: "Chill Puff", img: "/fel-qahwa/gifs/shisha_moassel.gif", bg: "#ffd0b6" },
  { group: "mafia", ar: "كنكة المافيا", en: "Mafia Kanaka", motionAr: "زعيم القعدة", motionEn: "Café Boss", img: "/fel-qahwa/gifs/mafia_kanaka.gif", bg: "#d1c4ff" },
  { group: "mafia", ar: "فنجان المافيا", en: "Mafia Cup", motionAr: "إشارة السكوت", motionEn: "Hush Signal", img: "/fel-qahwa/static/mafia_fingan.png", bg: "#ffd0c3" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 24 },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export function FelQahwaLanding() {
  const [lang, setLang] = useState<Lang>("ar");
  const [filter, setFilter] = useState<Filter>("all");
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 1850);
    return () => window.clearTimeout(timer);
  }, []);

  const t = COPY[lang];
  const isAr = lang === "ar";
  const visibleCast =
    filter === "all" ? CAST : CAST.filter((c) => c.group === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="fq-page">
        {/* Catchy Animated Splash Intro Curtain */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              key="fq-intro"
              initial={{ y: 0 }}
              exit={{
                y: "-100%",
                transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
              }}
              onClick={() => setShowIntro(false)}
              className="fq-sunburst-teal"
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "18px",
                padding: "24px",
                cursor: "pointer",
                borderBottom: "4px solid #1a102c",
              }}
            >
              <motion.img
                src="/fel-qahwa/branding/logo.svg"
                alt="ف القهوة"
                initial={{ scale: 0.55, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                style={{ height: "105px", width: "auto" }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  maxWidth: "360px",
                }}
              >
                <motion.img
                  src="/fel-qahwa/static/shai.png"
                  alt="Shai"
                  initial={{ x: -80, opacity: 0, rotate: -14 }}
                  animate={{ x: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 240, damping: 18 }}
                  style={{ width: "125px", height: "125px", objectFit: "contain" }}
                />
                <motion.span
                  className="fq-vs"
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.42, type: "spring", stiffness: 360, damping: 15 }}
                >
                  {t.vsText}
                </motion.span>
                <motion.img
                  src="/fel-qahwa/gifs/mafia_kanaka.gif"
                  alt="Mafia Kanaka"
                  initial={{ x: 80, opacity: 0, rotate: 14 }}
                  animate={{ x: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 240, damping: 18 }}
                  style={{ width: "125px", height: "125px", objectFit: "contain" }}
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.35 }}
                style={{
                  fontFamily: "var(--font-fq-display), sans-serif",
                  fontSize: "28px",
                  color: "#ffce43",
                  textShadow: "1px 4px 0 #1a102c",
                  textAlign: "center",
                }}
              >
                {t.introTag}
              </motion.p>

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ delay: 0.8 }}
                style={{
                  position: "absolute",
                  bottom: "28px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#fff2d7",
                }}
              >
                {t.introSkip}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sticky Navbar */}
        <header className="fq-navbar">
          <div className="fq-container fq-nav-inner">
            <div className="fq-brand-lockup">
              <motion.img
                whileHover={{ rotate: -8, scale: 1.06 }}
                src="/fel-qahwa/branding/app_icon.png"
                alt="ف القهوة"
                className="fq-nav-icon"
              />
              <div className="fq-brand-text">
                <span className="fq-brand-name">{t.brandName}</span>
                <Link href="/" className="fq-brand-by">
                  {t.backCitadel}
                </Link>
              </div>
            </div>

            <nav className="fq-nav-links" aria-label="Fel Qahwa sections">
              <a href="#how-to-play">{t.navHow}</a>
              <a href="#cast">{t.navCast}</a>
              <a href="#install">{t.navInstall}</a>
            </nav>

            <div className="fq-nav-actions">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                type="button"
                onClick={() => setLang(isAr ? "en" : "ar")}
                className="fq-btn fq-btn-sm fq-btn-paper"
              >
                {t.toggleBtn}
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                href={APK_URL}
                download="Fel-Qahwa-v1.0.0.apk"
                className="fq-btn fq-btn-sm fq-btn-gold"
              >
                {t.navDownload}
              </motion.a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="fq-hero fq-sunburst-teal">
          <div className="fq-container fq-hero-grid">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={showIntro ? "hidden" : "visible"}
            >
              <motion.div variants={fadeUp} className="fq-pill-row">
                <span className="fq-pill fq-pill-mint">{t.heroBadge1}</span>
                <span className="fq-pill fq-pill-paper">{t.heroBadge2}</span>
              </motion.div>

              <motion.img
                variants={fadeUp}
                src="/fel-qahwa/branding/logo.svg"
                alt="ف القهوة"
                className="fq-hero-logo"
              />

              <motion.h1 variants={fadeUp} className="fq-hero-title">
                {t.heroTitle}
              </motion.h1>
              <motion.p variants={fadeUp} className="fq-hero-subtitle">
                {t.heroSubtitle}
              </motion.p>

              <motion.div variants={fadeUp} className="fq-cta-group">
                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ y: 3, scale: 0.98 }}
                  href={APK_URL}
                  download="Fel-Qahwa-v1.0.0.apk"
                  className="fq-btn fq-btn-gold fq-btn-lg"
                >
                  <span>⬇</span>
                  <span>{t.heroCtaDownload}</span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ y: 3, scale: 0.98 }}
                  href="#how-to-play"
                  className="fq-btn fq-btn-paper fq-btn-lg"
                >
                  <span>{t.heroCtaHow}</span>
                </motion.a>
              </motion.div>

              <motion.p variants={fadeUp} className="fq-hero-meta">
                {t.heroMeta}
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: 2 }}
              animate={
                showIntro
                  ? { opacity: 0, scale: 0.88, rotate: 2 }
                  : { opacity: 1, scale: 1, rotate: 0 }
              }
              transition={{ type: "spring", stiffness: 210, damping: 20, delay: 0.15 }}
            >
              <div className="fq-stage-card fq-sunburst-purple">
                <div className="fq-stage-top">
                  <span className="fq-pill fq-pill-mint">{t.stageLive}</span>
                  <span className="fq-stage-players">{t.stagePlayers}</span>
                </div>
                <div className="fq-stage-fighters">
                  <motion.img
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    src="/fel-qahwa/static/shai.png"
                    alt="Shai"
                    className="fq-fighter"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="fq-vs"
                  >
                    {t.vsText}
                  </motion.span>
                  <img
                    src="/fel-qahwa/gifs/mafia_kanaka.gif"
                    alt="Mafia Kanaka"
                    className="fq-fighter"
                  />
                </div>
                <div className="fq-stage-caption">
                  <h2 className="fq-stage-title">{t.stageQuestion}</h2>
                  <p className="fq-stage-desc">{t.stageSub}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Highlights */}
        <section className="fq-highlights">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="fq-container fq-highlights-grid"
          >
            {[
              { bg: "fq-bg-cream", iconBg: "fq-bg-gold", icon: "📱", title: t.hl1Title, desc: t.hl1Desc },
              { bg: "fq-bg-lavender", iconBg: "fq-bg-mint", icon: "🎙️", title: t.hl2Title, desc: t.hl2Desc },
              { bg: "fq-bg-pink", iconBg: "fq-bg-coral", icon: "🎬", title: t.hl3Title, desc: t.hl3Desc },
              { bg: "fq-bg-cloud", iconBg: "fq-bg-teal-light", icon: "🔒", title: t.hl4Title, desc: t.hl4Desc },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -5, rotate: -0.6 }}
                className={`fq-card fq-hl ${item.bg}`}
              >
                <div className={`fq-hl-icon ${item.iconBg}`}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* How To Play */}
        <section id="how-to-play" className="fq-band fq-sunburst-deep">
          <div className="fq-container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="fq-section-head"
            >
              <span className="fq-pill fq-pill-gold">{t.howBadge}</span>
              <h2 className="fq-section-title">{t.howTitle}</h2>
              <p className="fq-section-sub">{t.howSub}</p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="fq-steps-grid"
            >
              {[
                { num: isAr ? "١" : "1", bg: "fq-bg-gold", title: t.step1Title, desc: t.step1Desc },
                { num: isAr ? "٢" : "2", bg: "fq-bg-lavender", title: t.step2Title, desc: t.step2Desc },
                { num: isAr ? "٣" : "3", bg: "fq-bg-mint", title: t.step3Title, desc: t.step3Desc },
                { num: isAr ? "٤" : "4", bg: "fq-bg-pink", title: t.step4Title, desc: t.step4Desc },
              ].map((step) => (
                <motion.article
                  key={step.num}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="fq-card fq-step"
                >
                  <div className={`fq-step-num ${step.bg}`}>{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Cast Showcase */}
        <section id="cast" className="fq-cast-section">
          <div className="fq-container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="fq-section-head"
            >
              <span className="fq-pill fq-pill-mint">{t.castBadge}</span>
              <h2 className="fq-section-title fq-dark">{t.castTitle}</h2>
              <p className="fq-section-sub fq-dark">{t.castSub}</p>
            </motion.div>

            <div className="fq-filters">
              {(["all", "drinks", "mafia"] as Filter[]).map((f) => (
                <motion.button
                  key={f}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`fq-filter-btn ${filter === f ? "active" : ""}`}
                >
                  {f === "all"
                    ? t.filterAll
                    : f === "drinks"
                    ? t.filterDrinks
                    : t.filterMafia}
                </motion.button>
              ))}
            </div>

            <motion.div layout className="fq-cast-grid">
              <AnimatePresence mode="popLayout">
                {visibleCast.map((c) => (
                  <motion.div
                    layout
                    key={c.en}
                    initial={{ opacity: 0, scale: 0.86 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    whileHover={{ y: -6, rotate: -1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="fq-cast-card"
                    style={{ backgroundColor: c.bg }}
                  >
                    <img src={c.img} alt={isAr ? c.ar : c.en} loading="lazy" />
                    <div className="fq-cast-name">{isAr ? c.ar : c.en}</div>
                    <div className="fq-cast-motion">
                      {isAr ? c.motionAr : c.motionEn}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Victory Showcase */}
        <section className="fq-band fq-sunburst-purple">
          <div className="fq-container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="fq-section-head"
            >
              <span className="fq-pill fq-pill-gold">{t.winBadge}</span>
              <h2 className="fq-section-title">{t.winTitle}</h2>
              <p className="fq-section-sub">{t.winSub}</p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="fq-wins-grid"
            >
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="fq-card fq-win fq-bg-cream"
              >
                <img
                  src="/fel-qahwa/gifs/village_win.gif"
                  alt={t.winVillageTitle}
                  className="fq-win-gif"
                  loading="lazy"
                />
                <h3>{t.winVillageTitle}</h3>
                <p>{t.winVillageDesc}</p>
              </motion.div>
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="fq-card fq-win fq-bg-pink"
              >
                <img
                  src="/fel-qahwa/gifs/mafia_win.gif"
                  alt={t.winMafiaTitle}
                  className="fq-win-gif"
                  loading="lazy"
                />
                <h3>{t.winMafiaTitle}</h3>
                <p>{t.winMafiaDesc}</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* 3-Step Install Guide */}
        <section id="install" className="fq-install fq-sunburst-morning">
          <div className="fq-container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="fq-section-head"
            >
              <span className="fq-pill fq-pill-ink">{t.installBadge}</span>
              <h2 className="fq-section-title fq-dark">{t.installTitle}</h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="fq-install-grid"
            >
              {[
                { num: "1", title: t.inst1Title, desc: t.inst1Desc },
                { num: "2", title: t.inst2Title, desc: t.inst2Desc },
                { num: "3", title: t.inst3Title, desc: t.inst3Desc },
              ].map((s) => (
                <motion.div
                  key={s.num}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="fq-card fq-inst"
                >
                  <span className="fq-inst-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              className="fq-final-cta"
            >
              <motion.a
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ y: 3, scale: 0.98 }}
                href={APK_URL}
                download="Fel-Qahwa-v1.0.0.apk"
                className="fq-btn fq-btn-ink fq-btn-lg"
              >
                <span>⬇</span>
                <span>{t.finalCta}</span>
              </motion.a>
              <p className="fq-ios-note">{t.iosNote}</p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="fq-footer">
          <div className="fq-container fq-footer-inner">
            <div>
              <img
                src="/fel-qahwa/branding/logo.svg"
                alt="ف القهوة"
                className="fq-footer-logo"
              />
              <p className="fq-footer-tag">{t.footerTagline}</p>
            </div>
            <div className="fq-footer-right">
              <Link href="/" className="fq-btn fq-btn-sm fq-btn-gold">
                {t.footerCitadel}
              </Link>
              <span className="fq-footer-copy">© 2026 Citadel Smart Solutions • Fel Qahwa</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
