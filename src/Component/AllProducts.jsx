import axios from "axios";
import { useEffect, useState } from "react";
import Footer from "./Footer";
import MainNav from "./MainNav";
import { toast, Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import ActivateResourceModal from "./ActivateResourceModal";
import { motion } from "framer-motion";
import "../Style/btn.css";

const BACKEND_URL = "https://backend.icfls.com";
const DEFAULT_EXPIRY_DAYS = 302;

// ResourceCard Component (بنفس اللوجيك وحساب الأيام والمسارات)
const ResourceCard = ({ resource }) => {
    const bookTitle = resource.title;
    const targetRole = resource.targetRole;

    const isTeacherResource = targetRole === "Teacher";
    const resourcePath = isTeacherResource
        ? `/view-teacher-resource/${resource._id}`
        : `/view-book/${resource._id}`;

    const getRoleStyle = (role) => {
        if (role === "Teacher" || role === "Student") {
            return { color: "#1F1547", fontWeight: "600" };
        }
        return { color: "#6E6787" };
    };

    const roleStyle = getRoleStyle(targetRole);

    const calculateDaysLeft = () => {
        const activationDate = resource.activation_date;
        const explicitExpiryDate = resource.expiry_date;

        if (!activationDate) {
            return "N/A";
        }

        const activated = new Date(activationDate);
        let finalExpiryDate;

        if (explicitExpiryDate) {
            finalExpiryDate = new Date(explicitExpiryDate);
        } else {
            finalExpiryDate = new Date(activated);
            finalExpiryDate.setDate(activated.getDate() + DEFAULT_EXPIRY_DAYS);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        finalExpiryDate.setHours(0, 0, 0, 0);

        const timeDifference = finalExpiryDate.getTime() - today.getTime();
        const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

        if (daysLeft <= 0) {
            return "Expired";
        }

        return `${daysLeft} days left`;
    };

    const daysLeftText = calculateDaysLeft();
    const isExpired = daysLeftText === "Expired";

    return (
        <div className="col-md-3 col-sm-6 col-12 d-flex" key={resource._id} style={{ margin: "0 0 24px 0" }}>
            <Link
                to={resourcePath}
                target="_blank"
                style={{ textDecoration: "none", color: "inherit", width: "100%" }}
            >
                <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="card h-100"
                    style={{
                        width: "100%",
                        borderRadius: "14px",
                        cursor: "pointer",
                        position: "relative",
                        backgroundColor: "#FFFFFF",
                        border: "1px solid rgba(31, 21, 71, 0.1)",
                        boxShadow: "0 8px 24px rgba(31, 21, 71, 0.05)",
                        overflow: "hidden",
                    }}
                >
                    <img
                        src={resource.photo}
                        alt={bookTitle}
                        style={{
                            width: "100%",
                            height: "320px",
                            objectFit: "cover",
                            borderBottom: "1px solid rgba(31, 21, 71, 0.08)",
                        }}
                    />
                    <div style={{ padding: "14px 14px 12px 14px", textAlign: "left" }}>
                        <h6
                            style={{
                                fontWeight: "700",
                                fontSize: "1rem",
                                color: "#1F1547",
                                marginBottom: "8px",
                            }}
                        >
                            {bookTitle}
                        </h6>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                            <span
                                style={{
                                    fontSize: "0.82rem",
                                    ...roleStyle,
                                    backgroundColor: "rgba(31, 21, 71, 0.06)",
                                    padding: "3px 10px",
                                    borderRadius: "999px",
                                }}
                            >
                                {targetRole}
                            </span>

                            <p
                                style={{
                                    fontSize: "0.85rem",
                                    color: isExpired ? "#DC2626" : "#1F1547",
                                    fontWeight: "600",
                                    marginBottom: 0,
                                }}
                            >
                                {daysLeftText}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </Link>
        </div>
    );
};

// AllProducts Component (بدون السلايدر الجانبي وبدون كلمتي Resources و CAMBRIDGE)
export default function AllProducts() {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const fetchResources = async () => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            setError("User ID not found. Cannot fetch activated resources.");
            setLoading(false);
            toast.error("Please log in to view your resources.");
            return;
        }

        const token = localStorage.getItem("token");
        if (!token) {
            toast.error("Authentication error. Please log in.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const response = await axios.get(`${BACKEND_URL}/user/activated-resources`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setResources(response.data);
            setLoading(false);
        } catch (err) {
            setError("Failed to fetch activated resources.");
            setLoading(false);
            toast.error("Error fetching activated resources");
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleResourceAdded = () => {
        fetchResources();
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                backgroundColor: "#F6F7FB",
                fontFamily: '"Inter", sans-serif',
            }}
        >
            <Toaster position="top-center" />
            <MainNav />

            <main style={{ flexGrow: 1, padding: "40px 16px 64px" }}>
                <div className="container" style={{ maxWidth: "1320px" }}>
                    {/* شريط الإجراء العلوي */}
                    <div
                        style={{
                           backgroundColor: "#F6F7FB",
                            borderRadius: "16px",
                            padding: "18px 24px",
                            marginBottom: "32px",
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: "16px",
                        }}
                    >
                        <button
                            className="btn"
                            style={{
                                textDecoration: "none",
                                backgroundColor: "#1F1547",
                                color: "#FFFFFF",
                                border: "none",
                                borderRadius: "10px",
                                padding: "11px 22px",
                                fontSize: "0.95rem",
                                fontWeight: 600,
                                cursor: "pointer",
                                boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                            }}
                            onClick={() => setShowModal(true)}
                        >
                            + Active resources
                        </button>
                    </div>

                    {/* شبكة الموارد */}
                    <section>
                        <div className="row">
                            {loading ? (
                                <div className="col-12">
                                    <p style={{ color: "#524B6B", fontWeight: 500 }}>Loading...</p>
                                </div>
                            ) : error ? (
                                <div className="col-12">
                                    <p className="text-danger" style={{ fontWeight: 500 }}>
                                        {error}
                                    </p>
                                </div>
                            ) : resources.length > 0 ? (
                                resources.map((r) => <ResourceCard key={r._id} resource={r} />)
                            ) : (
                                <div
                                    className="col-12"
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "14px",
                                        padding: "32px 24px",
                                        border: "1px solid rgba(31, 21, 71, 0.1)",
                                        color: "#524B6B",
                                    }}
                                >
                                    <p style={{ margin: 0 }}>
                                        No activated resources found for your account. Click "+ Active resources" to activate a resource.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />

            {showModal && (
                <ActivateResourceModal
                    onClose={() => setShowModal(false)}
                    onResourceAdded={handleResourceAdded}
                />
            )}
        </div>
    );
}