import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import "../../Style/btn.css";

const BACKEND_URL = "https://backend.icfls.com";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false); // لإدارة حالة التحميل

  const handleSendResetLink = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/user/forgotPassword`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: email }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          "A password reset link has been sent to your email. Please check your inbox.",
          { duration: 6000 }
        );
        // يمكنك إفراغ حقل البريد بعد الإرسال
        setEmail("");
      } else {
        // رسالة خطأ من السيرفر (مثلاً: "المستخدم غير موجود")
        toast.error(data?.message || "Submission failed. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred. Please check your connection and try again later.");
      console.error("Forgot Password error:", error);
    } finally {
      setLoading(false); // إنهاء التحميل
    }
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.92rem",
    fontWeight: 600,
    color: "#1F1547",
    marginBottom: "8px",
  };

  const inputStyle = {
    height: "44px",
    padding: "10px 14px",
    backgroundColor: "#FAF9FD",
    border: "1.5px solid rgba(31, 21, 71, 0.16)",
    borderRadius: "10px",
    color: "#1F1547",
    fontSize: "0.96rem",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
  };

  const handleFocus = (e) => {
    e.currentTarget.style.borderColor = "#1F1547";
    e.currentTarget.style.backgroundColor = "#FFFFFF";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(31, 21, 71, 0.09)";
  };

  const handleBlur = (e) => {
    e.currentTarget.style.borderColor = "rgba(31, 21, 71, 0.16)";
    e.currentTarget.style.backgroundColor = "#FAF9FD";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <>
      <Toaster position="top-center" />
      <MainNav />

      <section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 70px)",
          padding: "56px 16px",
          backgroundColor: "#F6F7FB",
          fontFamily: '"Inter", sans-serif',
        }}
      >
        <motion.div
          className="password-reset-card-container"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{
            width: "100%",
            maxWidth: "540px",
            padding: "0",
            backgroundColor: "#FFFFFF",
            borderRadius: "18px",
            boxShadow: "0 14px 36px rgba(31, 21, 71, 0.06)",
            border: "1px solid rgba(31, 21, 71, 0.1)",
            overflow: "hidden",
          }}
        >
          {/* هيدر البطاقة: Password Reset */}
          <div
            style={{
              backgroundColor: "#1F1547",
              color: "#FFFFFF",
              padding: "22px 28px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <h3
              style={{
                textAlign: "start",
                margin: 0,
                fontWeight: 700,
                fontSize: "1.45rem",
                letterSpacing: "-0.3px",
              }}
            >
              Password Reset
            </h3>
            <p
              style={{
                textAlign: "start",
                margin: "6px 0 0",
                fontSize: "0.9rem",
                color: "#DDD6FE",
              }}
            >
              Enter your email address and we will send you a link to reset your password.
            </p>
          </div>

          <form
            className="password-reset-form"
            onSubmit={handleSendResetLink}
            style={{ padding: "28px 28px 12px" }}
          >
            {/* حقل الإدخال: Email */}
            <div className="form-group mb-4">
              <label htmlFor="emailInput" style={labelStyle}>
                Email:
              </label>
              <input
                id="emailInput"
                type="email"
                className="form-control"
                style={inputStyle}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
                disabled={loading} // تعطيل الحقل أثناء التحميل
              />
            </div>

            {/* زر Send Reset Link */}
            <div className="text-center mb-3">
              <motion.button
                whileHover={!loading ? { opacity: 0.95 } : undefined}
                whileTap={!loading ? { scale: 0.98 } : undefined}
                className="btn"
                style={{
                  width: "100%",
                  height: "46px",
                  borderRadius: "10px",
                  backgroundColor: "#1F1547",
                  color: "#FFFFFF",
                  fontSize: "16px",
                  fontWeight: 600,
                  textDecoration: "none",
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer", // تغيير شكل المؤشر أثناء التحميل
                  opacity: loading ? 0.7 : 1,
                  boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                  transition: "all 0.2s ease",
                }}
                type="submit"
                aria-label="Send Reset Link"
                disabled={loading} // تعطيل الزر أثناء التحميل
              >
                {loading ? "جاري الإرسال..." : "Send Reset Link"}
              </motion.button>
            </div>
          </form>

          {/* رابط Back to login */}
          <div
            style={{
              textAlign: "center",
              fontSize: "0.9rem",
              backgroundColor: "#FAF9FD",
              padding: "14px 24px",
              borderTop: "1px solid rgba(31, 21, 71, 0.1)",
            }}
          >
            <Link
              to="/accounts/login/"
              style={{
                color: "#1F1547",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              Back to login
            </Link>
          </div>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}