// Login.js
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";

const BACKEND_URL = "https://backend.icfls.com";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      const response = await fetch(
        `${BACKEND_URL}/user/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const text = await response.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (response.ok) {
        toast.success("Login successful!");
        console.log("Login successful:", data);

        if (typeof data === "object" && data.token) {
          const { token, userID, userRole } = data;

          localStorage.setItem("token", token);
          localStorage.setItem("userId", userID);
          localStorage.setItem("userRole", userRole);
        }

        navigate("/go/resources/");
      } else {
        toast.error(data?.message || data || "Login failed.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Login error:", error);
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
          className="login-card-container"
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
          {/* هيدر البطاقة */}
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
                fontSize: "1.45rem",
                fontWeight: 700,
                letterSpacing: "-0.3px",
              }}
            >
              Login
            </h3>
            <p
              style={{
                textAlign: "start",
                margin: "6px 0 0",
                fontSize: "0.9rem",
                color: "#DDD6FE",
              }}
            >
              Sign in to access your account and activated resources.
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={handleLogin}
            style={{ padding: "28px 28px 12px" }}
          >
            {/* حقل 1: Email */}
            <div className="form-group mb-4">
              <label htmlFor="emailInput" style={labelStyle}>
                Email
              </label>
              <input
                id="emailInput"
                type="email"
                className="form-control"
                style={inputStyle}
                placeholder=""
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
              />
            </div>

            {/* حقل 2: Password */}
            <div className="form-group mb-4">
              <label htmlFor="passwordInput" style={labelStyle}>
                Password
              </label>
              <input
                id="passwordInput"
                type="password"
                className="form-control"
                style={inputStyle}
                placeholder=""
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                required
              />
            </div>

            {/* زر Login */}
            <div className="text-center mb-3">
              <motion.button
                whileHover={{ opacity: 0.95 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: "100%",
                  height: "46px",
                  borderRadius: "10px",
                  backgroundColor: "#1F1547",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                  transition: "all 0.2s ease",
                }}
                type="submit"
                aria-label="Log In"
              >
                Login
              </motion.button>
            </div>
          </form>

          {/* الروابط الإضافية أسفل النموذج */}
          <div
            style={{
              textAlign: "center",
              fontSize: "0.9rem",
              lineHeight: "2.1",
              backgroundColor: "#FAF9FD",
              color: "#524B6B",
              padding: "16px 24px",
              borderTop: "1px solid rgba(31, 21, 71, 0.1)",
            }}
          >
            <p style={{ margin: 0 }}>
              Don't have an account?{" "}
              <Link
                to="/accounts/select-role"
                style={{ color: "#1F1547", fontWeight: 600, textDecoration: "underline" }}
              >
                Register here.
              </Link>
            </p>
            <p style={{ margin: 0 }}>
              Didn't receive activation email?{" "}
              <Link
                to="/accounts/resend-activation/"
                style={{ color: "#1F1547", fontWeight: 600, textDecoration: "underline" }}
              >
                Resend activation.
              </Link>
            </p>
            <p style={{ margin: 0 }}>
              Forgot your password?{" "}
              <Link
                to="/Forget-Password"
                style={{ color: "#1F1547", fontWeight: 600, textDecoration: "underline" }}
              >
                Reset it here.
              </Link>
            </p>
          </div>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}