import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const footerTranslations = {
  en: {
    home: "Home",
    breadcrumb: "ICFLS",
    sections: {
      navLinks: "Navigation",
      legalAndHelp: "Information & Legal",
      social: "Follow Us :",
    },
    navLabels: {
      home: "Home",
      codeChecker: "Code-Checker",
      support: "Support",
      resources: "Resources",
      logout: "Logout",
      login: "Login",
      register: "Register",
    },
    infoLinks: [
      { name: "FAQ", href: "/faq" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Use", href: "/terms-of-use" },
      { name: "Contact Us", href: "/support" },
    ],
  },
  ar: {
    home: "الرئيسية",
    breadcrumb: "ICFLS",
    sections: {
      navLinks: "روابط التنقل",
      legalAndHelp: "الأسئلة والسياسات",
      social: "تابعنا",
    },
    navLabels: {
      home: "الرئيسية",
      codeChecker: "فحص الكود",
      support: "الدعم",
      resources: "المصادر",
      logout: "تسجيل الخروج",
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
    },
    infoLinks: [
      { name: "الأسئلة الشائعة (FAQ)", href: "/faq" },
      { name: "سياسة الخصوصية", href: "/privacy-policy" },
      { name: "شروط الاستخدام", href: "/terms-of-use" },
      { name: "تواصل معنا", href: "/support" },
    ],
  },
};

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-2.74-1.46-4.02-3.41-4.02-1.57 0-2.28.86-2.67 1.47V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51v5.88h3.38v-6.48z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.95 2.95 0 0 0-2.08-2.09C17.68 4.6 12 4.6 12 4.6s-5.68 0-7.52.51A2.95 2.95 0 0 0 2.4 7.2 30.8 30.8 0 0 0 1.9 12a30.8 30.8 0 0 0 .5 4.8 2.95 2.95 0 0 0 2.08 2.09c1.84.51 7.52.51 7.52.51s5.68 0 7.52-.51a2.95 2.95 0 0 0 2.08-2.09A30.8 30.8 0 0 0 22.1 12a30.8 30.8 0 0 0-.5-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    ),
  },
];

export default function Footer({ lang = "en" }) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // نفس منطق الناف بار تمامًا
  const isHome = location.pathname !== "/";

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userID");
    setIsLoggedIn(false);
    navigate("/accounts/login/");
  };

  const isAr = lang === "ar";
  const t = footerTranslations[lang] || footerTranslations.en;

  const styles = {
    footer: {
      backgroundColor: "#1F1547",
      color: "#ffffff",
      paddingTop: "64px",
      paddingBottom: "48px",
      borderTop: "1px solid rgba(255, 255, 255, 0.14)",
      direction: isAr ? "rtl" : "ltr",
      fontFamily: "inherit",
    },
    container: {
      maxWidth: "1440px",
      margin: "0 auto",
      paddingLeft: "24px",
      paddingRight: "24px",
    },
    breadcrumb: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "13px",
      color: "rgba(255, 255, 255, 0.68)",
      marginBottom: "48px",
    },
    breadcrumbHome: {
      color: "rgba(255, 255, 255, 0.75)",
      textDecoration: "none",
    },
    breadcrumbSep: {
      color: "rgba(255, 255, 255, 0.35)",
    },
    breadcrumbCurrent: {
      color: "#ffffff",
      fontWeight: 500,
      textTransform: "uppercase",
      letterSpacing: "-0.025em",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "repeat(1, minmax(0, 1fr))"
        : "repeat(3, minmax(0, 1fr))",
      gap: "48px",
      marginBottom: "72px",
    },
    column: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    heading: {
      fontSize: "14px",
      fontWeight: 700,
      textTransform: "uppercase",
      color: "#ffffff",
      letterSpacing: "-0.025em",
      textAlign: isAr ? "right" : "left",
      margin: 0,
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: isAr ? "flex-end" : "flex-start",
      gap: "12px",
      fontSize: "14px",
      color: "rgba(255, 255, 255, 0.85)",
    },
    link: {
      color: "rgba(255, 255, 255, 0.85)",
      textDecoration: "none",
      transition: "color 0.2s ease",
      cursor: "pointer",
    },
    socialRow: {
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "12px",
      justifyContent: isAr ? "flex-end" : "flex-start",
    },
    socialBtn: {
      width: "40px",
      height: "40px",
      borderRadius: "10px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(255, 255, 255, 0.08)",
      border: "1px solid rgba(255, 255, 255, 0.16)",
      color: "#ffffff",
      textDecoration: "none",
      transition: "all 0.2s ease",
    },
    bottomBar: {
      direction: "ltr",
      paddingTop: "36px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "24px",
      borderTop: "1px dashed rgba(255, 255, 255, 0.2)",
      width: "100%",
    },
    signature: {
      display: "flex",
      alignItems: "center",
      gap: "4px",
      opacity: 0.55,
      transition: "opacity 0.5s ease",
    },
    signatureText: {
      fontSize: "7px",
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: "0.4em",
      color: "rgba(255, 255, 255, 0.75)",
      whiteSpace: "nowrap",
      paddingTop: "4px",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>


        {/* Navigation Grid */}
        <div style={styles.grid}>
          {/* العمود الأول: روابط الناف بار بنفس اللوجيك تمامًا */}
          <div style={styles.column}>
            <ul style={styles.list}>
              <li>
                {isHome ? (
                  <Link to="/" style={styles.link}>
                    {t.navLabels.home}
                  </Link>
                ) : (
                  <a href="/go/codecheck" style={styles.link}>
                    {t.navLabels.codeChecker}
                  </a>
                )}
              </li>

              <li>
                <Link to="/support" style={styles.link}>
                  {t.navLabels.support}
                </Link>
              </li>

              {isLoggedIn && (
                <>
                  <li>
                    <Link to="/go/resources/" style={styles.link}>
                      {t.navLabels.resources}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/accounts/login/"
                      style={styles.link}
                      onClick={handleLogout}
                    >
                      {t.navLabels.logout}
                    </Link>
                  </li>
                </>
              )}

              {!isLoggedIn && (
                <>
                  <li>
                    <Link to="/accounts/login/" style={styles.link}>
                      {t.navLabels.login}
                    </Link>
                  </li>
                  <li>
                    <Link to="/accounts/select-role" style={styles.link}>
                      {t.navLabels.register}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* العمود الثاني: FAQ و Privacy Policy و Terms of Use و Contact Us */}
          <div style={styles.column}>
            <ul style={styles.list}>
              {t.infoLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} style={styles.link}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: أيقونات السوشيال ميديا */}
          <div style={styles.column}>
            <h4 style={styles.heading}>{t.sections.social}</h4>
            <div style={styles.socialRow}>
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255, 255, 255, 0.85)",
                    textDecoration: "none",
                    padding: "2px",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C4B5FD";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255, 255, 255, 0.85)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Signature */}
        <div style={styles.bottomBar}>
          <div
            style={styles.signature}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.55")}
          >
            <span style={styles.signatureText}>Powered by scarabix</span>
          </div>
        </div>
      </div>
    </footer>
  );
}