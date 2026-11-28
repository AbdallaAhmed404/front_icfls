import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../Style/btn.css";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  const fullText =
    "Create your account to unlock interactive digital resources, activate school and ISBN access codes seamlessly, and explore structured learning materials for teachers and students in one organized hub.";

  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [startTyping, setStartTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartTyping(true);
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!startTyping) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsTypingComplete(true);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [startTyping, fullText]);

  // عناصر عائمة تعبر عن هوية المنصة (كتب، أكواد ISBN، وسائط، تعليم)
  const floatingNodes = [
    {
      id: "book",
      top: "14%",
      left: "8%",
      delay: 0,
      duration: 6,
      label: "E-Book",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F1547" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )
    },
    {
      id: "hub",
      bottom: "18%",
      right: "8%",
      delay: 1.8,
      duration: 7.5,
      label: "School Hub",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F1547" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      )
    }
  ];

  return (
    <section
      className="d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "calc(100vh - 70px)",
        backgroundColor: "#FFFFFF",
        width: "100%",
        margin: 0,
        padding: "56px 20px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* 1. شبكة هندسية خفيفة جداً تمثل التنظيم الرقمي وتختفي تدريجياً عند الأطراف */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(31, 21, 71, 0.09) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(31, 21, 71, 0.09) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          pointerEvents: "none",
          zIndex: 0
        }}
      />

      {/* 2. هالات ضوئية ناعمة متحركة ببطء */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.55, 0.85, 0.55]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: "absolute",
          top: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "640px",
          height: "320px",
          background:
            "radial-gradient(circle, rgba(31, 21, 71, 0.07) 0%, rgba(108, 92, 231, 0.03) 45%, rgba(255, 255, 255, 0) 75%)",
          pointerEvents: "none",
          zIndex: 0
        }}
      />

      {/* 3. بطاقات الموارد العائمة في الأطراف (تظهر على الشاشات المتوسطة والكبيرة فقط لعدم تزاحم الموبايل) */}
      <div className="d-none d-md-block">
        {floatingNodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: [0.65, 0.95, 0.65],
              y: [-10, 10, -10],
              rotate: [-1.5, 1.5, -1.5]
            }}
            transition={{
              duration: node.duration,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              position: "absolute",
              top: node.top,
              bottom: node.bottom,
              left: node.left,
              right: node.right,
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 16px",
              borderRadius: "14px",
              backgroundColor: "rgba(255, 255, 255, 0.82)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(31, 21, 71, 0.09)",
              boxShadow: "0 12px 30px rgba(31, 21, 71, 0.06)",
              pointerEvents: "none",
              zIndex: 0
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                backgroundColor: "rgba(31, 21, 71, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {node.icon}
            </div>
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "#1F1547",
                letterSpacing: "0.2px",
                opacity: 0.85
              }}
            >
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* المحتوى الأساسي */}
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="row justify-content-center">
          <div className="col-lg-9 col-md-11">
            {/* 1. العنوان الرئيسي */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-4"
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                color: "#1F1547",
                fontWeight: "700",
                lineHeight: 1.18,
                letterSpacing: "-0.5px"
              }}
            >
              Teach, learn and achieve lasting success with digital resources
            </motion.h1>

            {/* 2. النص الطويل بتأثير الكتابة التدريجية والمؤشر */}
            <div
              className="mb-4 mx-auto d-flex align-items-center justify-content-center"
              style={{
                color: "#4B4468",
                fontSize: "clamp(1.08rem, 2vw, 1.32rem)",
                fontWeight: 400,
                lineHeight: 1.65,
                maxWidth: "700px",
                minHeight: "5.5rem"
              }}
            >
              <p className="m-0 text-center">
                {displayedText}
                {!isTypingComplete && (
                  <span
                    className="inline-block"
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "1.1em",
                      marginLeft: "4px",
                      backgroundColor: "#1F1547",
                      verticalAlign: "middle",
                      animation: "pulse 1s infinite"
                    }}
                  />
                )}
              </p>
            </div>

            {/* 3. زر إنشاء الحساب يظهر ويتفاعل بعد انتهاء الكتابة */}
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.96 }}
              animate={
                isTypingComplete
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 15, scale: 0.96 }
              }
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{
                pointerEvents: isTypingComplete ? "auto" : "none"
              }}
              className="d-flex justify-content-center mt-3"
            >
              <motion.div
                animate={isTypingComplete ? { scale: [1, 1.025, 1] } : {}}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <button
                  className="btn teacher-btn"
                  style={{
                    textDecoration: "none",
                    padding: "14px 48px",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    borderRadius: "10px",
                    backgroundColor: "#1F1547",
                    color: "#FFFFFF",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 10px 24px rgba(31, 21, 71, 0.18)"
                  }}
                  onClick={() => navigate("/accounts/select-role")}
                >
                  Create an account
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}