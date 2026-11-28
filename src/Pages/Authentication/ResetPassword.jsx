import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import "../../Style/btn.css";

const BACKEND_URL = "https://backend.icfls.com";

export default function ResetPassword() {
  // استخدام useParams لقراءة الـ token من الرابط (المسار المتوقع: /reset-password/:token)
  const { token } = useParams();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    // 1. التحقق من التوكن
    if (!token) {
      toast.error("Error: The password reset link is incomplete.");
      return;
    }

    // 2. التحقق من تطابق كلمات المرور
    if (newPassword !== confirmPassword) {
      toast.error("The new password and its confirmation do not match.");
      return;
    }

    // 3. التحقق من الحد الأدنى لطول كلمة المرور (لزيادة الأمان)
    if (newPassword.length < 6) {
      toast.error("The password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    // 4. إرسال البيانات (كلمة المرور الجديدة) والتوكن إلى الـ Backend
    try {
      const response = await fetch(
        `${BACKEND_URL}/user/resetPassword/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ newPassword }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          data.message || "Password updated successfully. You will be redirected to the login page.",
          { duration: 5000 }
        );
        // التوجيه لصفحة الدخول بعد النجاح
        setTimeout(() => {
          navigate("/accounts/login/");
        }, 5000);
      } else {
        // رسائل الخطأ من السيرفر (مثل: "التوكن غير صالح" أو "انتهت صلاحيته")
        toast.error(data?.message || "Password update failed.");
      }
    } catch (error) {
      toast.error("A server connection error occurred. Please try again later.");
      console.error("Reset Password error:", error);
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
          className="reset-password-card-container"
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
          {/* هيدر البطاقة: Reset Password */}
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
              Reset Password
            </h3>
            <p
              style={{
                textAlign: "start",
                margin: "6px 0 0",
                fontSize: "0.9rem",
                color: "#DDD6FE",
              }}
            >
              Choose a new password for your account and confirm it below.
            </p>
          </div>

          <form
            className="reset-password-form"
            onSubmit={handleResetPassword}
            style={{ padding: "28px 28px 12px" }}
          >
            {/* حقل 1: New Password */}
            <div className="form-group mb-3">
              <label htmlFor="newPasswordInput" style={labelStyle}>
                New password:
              </label>
              <input
                id="newPasswordInput"
                type="password"
                className="form-control"
                style={inputStyle}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
                disabled={loading}
              />
            </div>

            {/* حقل 2: Confirm Password */}
            <div className="form-group mb-4">
              <label htmlFor="confirmPasswordInput" style={labelStyle}>
                Confirm password:
              </label>
              <input
                id="confirmPasswordInput"
                type="password"
                className="form-control"
                style={inputStyle}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
                disabled={loading}
              />
            </div>

            {/* زر Reset Password */}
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
                  textDecoration: "none",
                  fontSize: "16px",
                  fontWeight: 600,
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                  boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                  transition: "all 0.2s ease",
                }}
                type="submit"
                aria-label="Reset Password"
                disabled={loading}
              >
                {loading ? "Updating..." : "Reset Password"}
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