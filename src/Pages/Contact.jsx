import React, { useState } from "react";
import { motion } from "framer-motion";
import Footer from "../Component/Footer";
import MainNav from "../Component/MainNav";
import { toast, Toaster } from "react-hot-toast";
import "../Style/support.css";

const BACKEND_URL = "https://backend.icfls.com";

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
};

export default function Contact() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [helpTopic, setHelpTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!email || !name || !accountEmail || !subject || !description) {
      toast.error("Please fill in all required fields (*).");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("email", email);
    formData.append("name", name);
    formData.append("accountEmail", accountEmail);
    formData.append("helpTopic", helpTopic);
    formData.append("subject", subject);
    formData.append("description", description);

    try {
      const res = await fetch(`${BACKEND_URL}/user/contact`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Message sent successfully!");
        setEmail("");
        setName("");
        setAccountEmail("");
        setHelpTopic("");
        setSubject("");
        setDescription("");
      } else {
        toast.error(data.message || "Failed to send message.");
      }
    } catch (err) {
      console.error("❌ Error sending message:", err);
      toast.error("Server error. Please try again later.");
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
    backgroundColor: "#FAF9FD",
    border: "1.5px solid rgba(31, 21, 71, 0.16)",
    borderRadius: "10px",
    color: "#1F1547",
    fontSize: "0.96rem",
    padding: "10px 14px",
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

      <motion.section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          minHeight: "calc(100vh - 70px)",
          padding: "52px 16px",
          backgroundColor: "#F6F7FB",
          fontFamily: '"Inter", sans-serif',
        }}
        variants={fadeIn}
        initial="initial"
        animate="animate"
      >
        <div
          className="contact-card"
          style={{
            width: "100%",
            maxWidth: "820px",
            padding: "0 0 36px 0",
            backgroundColor: "#FFFFFF",
            borderRadius: "18px",
            boxShadow: "0 14px 36px rgba(31, 21, 71, 0.06)",
            border: "1px solid rgba(31, 21, 71, 0.1)",
            overflow: "hidden",
          }}
        >
          {/* هيدر النموذج */}
          <div
            style={{
              backgroundColor: "#1F1547",
              color: "#FFFFFF",
              padding: "22px 32px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "1.45rem",
                fontWeight: 700,
                letterSpacing: "-0.3px",
              }}
            >
              Contact Us
            </h3>
            <p
              style={{
                margin: "6px 0 0",
                fontSize: "0.92rem",
                color: "#DDD6FE",
              }}
            >
              Have a question or need help with your account or resources? Send us a message.
            </p>
          </div>

          <form
            className="w-100"
            onSubmit={handleSend}
            style={{ padding: "32px 32px 0" }}
          >
            <div className="row g-3">
              {/* الحقل 1: Email */}
              <div className="col-md-6 form-group mb-2">
                <label htmlFor="email" style={labelStyle}>
                  Email: *
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  style={inputStyle}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
              </div>

              {/* الحقل 2: Name */}
              <div className="col-md-6 form-group mb-2">
                <label htmlFor="name" style={labelStyle}>
                  Name: *
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  style={inputStyle}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
              </div>

              {/* الحقل 3: Account email */}
              <div className="col-md-6 form-group mb-2 required-field-container">
                <label htmlFor="account-email" style={labelStyle}>
                  Account email: *
                </label>
                <input
                  type="email"
                  id="account-email"
                  className="form-control"
                  style={inputStyle}
                  value={accountEmail}
                  onChange={(e) => setAccountEmail(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
              </div>

              {/* الحقل 4: Help topic */}
              <div className="col-md-6 form-group mb-2">
                <label htmlFor="help-topic" style={labelStyle}>
                  Help topic:
                </label>
                <input
                  type="text"
                  id="help-topic"
                  className="form-control"
                  style={inputStyle}
                  value={helpTopic}
                  onChange={(e) => setHelpTopic(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              {/* الحقل 5: Subject */}
              <div className="col-12 form-group mb-2">
                <label htmlFor="subject" style={labelStyle}>
                  Subject: *
                </label>
                <input
                  type="text"
                  id="subject"
                  className="form-control"
                  style={inputStyle}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                />
              </div>

              {/* الحقل 6: Description */}
              <div className="col-12 form-group mb-3">
                <label htmlFor="description" style={labelStyle}>
                  Description: *
                </label>
                <textarea
                  id="description"
                  className="form-control"
                  style={{
                    ...inputStyle,
                    height: "150px",
                    resize: "vertical",
                  }}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  required
                ></textarea>
              </div>
            </div>

            {/* زر الإرسال */}
            <div className="text-start mt-3">
              <button
                type="submit"
                disabled={loading}
                className="submit-button"
                style={{
                  backgroundColor: "#1F1547",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 34px",
                  fontSize: "0.98rem",
                  fontWeight: 600,
                  boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.7 : 1,
                  transition: "all 0.2s ease",
                }}
              >
                {loading ? "..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </motion.section>

      <Footer />
    </>
  );
}