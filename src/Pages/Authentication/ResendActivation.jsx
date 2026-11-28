import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import "../../Style/btn.css";

const BACKEND_URL = "https://backend.icfls.com";

export default function ResendActivation() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResendActivation = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${BACKEND_URL}/user/resend-activation-email`,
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
          data.message || "activation link has been successfully sent to your email.",
          { duration: 5000 }
        );
        setEmail("");
      } else {
        toast.error(data?.message || "The sending operation failed. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred. Please check your connection and try again later.");
      console.error("Resend Activation error:", error);
    } finally {
      setLoading(false);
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
          className="resend-activation-card-container"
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
          {/* هيدر البطاقة: Resend Activation Email */}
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
              Resend Activation Email
            </h3>
            <p
              style={{
                textAlign: "start",
                margin: "6px 0 0",
                fontSize: "0.9rem",
                color: "#DDD6FE",
              }}
            >
              Enter the email you registered with to receive a new activation link.
            </p>
          </div>

          <form
            className="resend-activation-form"
            onSubmit={handleResendActivation}
            style={{ padding: "28px 28px 12px" }}
          >
            {/* حقل الإدخال: Email Address */}
            <div className="form-group mb-3">
              <label htmlFor="emailInput" style={labelStyle}>
                Email Address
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
                disabled={loading}
              />
            </div>

            {/* زر Resend Activation */}
            <div className="text-center mt-4 mb-3">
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
                  textDecoration: "none",
                  fontWeight: 600,
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                  boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                  transition: "all 0.2s ease",
                }}
                type="submit"
                aria-label="Resend Activation"
                disabled={loading}
              >
                {loading ? "Sending..." : "Resend Activation"}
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