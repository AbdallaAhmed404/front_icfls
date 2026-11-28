import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChalkboardTeacher, faUserGraduate } from "@fortawesome/free-solid-svg-icons";

// نقطة التوقف للموبايل
const MOBILE_BREAKPOINT = 768;

// ==========================================================
// بيانات الأدوار ومكون RoleCard
// ==========================================================

const roles = [
    {
        id: "Teacher",
        icon: faChalkboardTeacher,
        title: "Teacher",
        description:
            "Create classes, access learning and supporting resources, and join or create a school in Cambridge GO to become an admin and manage your users.",
    },
    {
        id: "Student",
        icon: faUserGraduate,
        title: "Student",
        description:
            "Activate resources and join existing schools or classes in Cambridge GO.",
    },
];

const RoleCard = ({ role, onSelect, selectedRole }) => {
    const isSelected = selectedRole === role.id;

    return (
        <motion.div
            className="role-card"
            onClick={() => onSelect(role.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            style={{
                padding: "18px 20px",
                marginBottom: "14px",
                borderRadius: "12px",
                border: `1.5px solid ${
                    isSelected ? "#1F1547" : "rgba(31, 21, 71, 0.14)"
                }`,
                cursor: "pointer",
                transition: "all 0.2s ease",
                backgroundColor: isSelected ? "rgba(31, 21, 71, 0.05)" : "#FAF9FD",
                boxShadow: isSelected
                    ? "0 8px 20px rgba(31, 21, 71, 0.08)"
                    : "none",
            }}
        >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <div
                    style={{
                        width: "44px",
                        height: "44px",
                        minWidth: "44px",
                        borderRadius: "10px",
                        backgroundColor: isSelected ? "#1F1547" : "rgba(31, 21, 71, 0.08)",
                        color: isSelected ? "#FFFFFF" : "#1F1547",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s ease",
                    }}
                >
                    <FontAwesomeIcon
                        icon={role.icon}
                        style={{
                            fontSize: "1.15rem",
                        }}
                    />
                </div>
                <div>
                    <h4
                        style={{
                            margin: "0 0 5px 0",
                            color: "#1F1547",
                            fontSize: "1.05rem",
                            fontWeight: 700,
                        }}
                    >
                        {role.title}
                    </h4>
                    <p
                        style={{
                            margin: 0,
                            fontSize: "0.9rem",
                            color: "#524B6B",
                            lineHeight: 1.55,
                        }}
                    >
                        {role.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

// ==========================================================
// المكون الرئيسي SelectRole (بدون الجزء الجانبي على اليسار)
// ==========================================================

export default function SelectRole() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState(null);

    // منطق العرض المتجاوب
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    const isMobile = windowWidth < MOBILE_BREAKPOINT;

    const handleContinue = () => {
        if (selectedRole) {
            localStorage.setItem("userRole", selectedRole);
            navigate("/accounts/register");
        } else {
            alert("Please select your role to continue.");
        }
    };

    return (
        <>
            <MainNav />

            <div
                style={{
                    display: "flex",
                    minHeight: "calc(100vh - 70px)",
                    backgroundColor: "#F6F7FB",
                    padding: "0",
                    justifyContent: "center",
                    alignItems: "center",
                    fontFamily: '"Inter", sans-serif',
                }}
            >
                <div
                    style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: isMobile ? "28px 14px 48px" : "48px 20px 64px",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        style={{
                            width: "100%",
                            maxWidth: "540px",
                            padding: "0 0 28px 0",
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
                            <h2
                                style={{
                                    textAlign: "left",
                                    margin: "0 0 6px 0",
                                    fontSize: isMobile ? "1.4rem" : "1.6rem",
                                    fontWeight: 700,
                                    letterSpacing: "-0.3px",
                                }}
                            >
                                Select your role
                            </h2>
                            <p
                                style={{
                                    textAlign: "left",
                                    margin: 0,
                                    color: "#DDD6FE",
                                    fontSize: "0.92rem",
                                }}
                            >
                                Make sure you choose the right role for you.
                            </p>
                        </div>

                        <div style={{ padding: isMobile ? "22px 18px 0" : "26px 28px 0" }}>
                            {roles.map((role) => (
                                <RoleCard
                                    key={role.id}
                                    role={role}
                                    onSelect={setSelectedRole}
                                    selectedRole={selectedRole}
                                />
                            ))}

                            <motion.button
                                onClick={handleContinue}
                                disabled={!selectedRole}
                                whileHover={selectedRole ? { opacity: 0.95 } : undefined}
                                whileTap={selectedRole ? { scale: 0.98 } : undefined}
                                style={{
                                    width: "100%",
                                    height: "46px",
                                    borderRadius: "10px",
                                    backgroundColor: selectedRole
                                        ? "#1F1547"
                                        : "rgba(31, 21, 71, 0.25)",
                                    fontSize: "16px",
                                    fontWeight: 600,
                                    color: "#FFFFFF",
                                    border: "none",
                                    marginTop: "12px",
                                    cursor: selectedRole ? "pointer" : "not-allowed",
                                    boxShadow: selectedRole
                                        ? "0 8px 20px rgba(31, 21, 71, 0.18)"
                                        : "none",
                                    transition: "all 0.2s ease",
                                }}
                            >
                                Continue
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </>
    );
}