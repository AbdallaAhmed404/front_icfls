import { Link, useNavigate } from "react-router-dom";
import Footer from "../../Component/Footer";
import MainNav from "../../Component/MainNav";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { toast, Toaster } from "react-hot-toast";
import "../../Style/btn.css";

// نقطة التوقف للموبايل
const MOBILE_BREAKPOINT = 768;

const BACKEND_URL = "https://backend.icfls.com";

const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda",
    "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas",
    "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize",
    "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil",
    "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
    "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China",
    "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Costa Rica", "Croatia",
    "Cuba", "Cyprus", "Czechia (Czech Republic)", "Democratic Republic of the Congo",
    "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor (Timor-Leste)",
    "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
    "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia",
    "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea",
    "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland",
    "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy",
    "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati",
    "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia",
    "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi",
    "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania",
    "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia",
    "Montenegro", "Morocco", "Mozambique", "Myanmar (formerly Burma)", "Namibia",
    "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger",
    "Nigeria", "North Korea", "North Macedonia (formerly Macedonia)", "Norway",
    "Oman", "Pakistan", "Palau", "Palestine State", "Panama", "Papua New Guinea",
    "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar",
    "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia",
    "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe",
    "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore",
    "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa",
    "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname",
    "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania",
    "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey",
    "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates",
    "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu",
    "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

// ==========================================================
// المكون الرئيسي SignUp (بدون الجزء الجانبي على اليسار)
// ==========================================================

export default function SignUp() {
    const navigate = useNavigate();

    // منطق العرض المتجاوب
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handleResize = () => { setWindowWidth(window.innerWidth); };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    const isMobile = windowWidth < MOBILE_BREAKPOINT;

    // الـ States وبقية المنطق
    const initialRole = localStorage.getItem("userRole") || "";
    const [role, setRole] = useState(initialRole);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [confirmEmail, setConfirmEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [schoolName, setSchoolName] = useState("");
    const [schoolCode, setSchoolCode] = useState("");
    const [schoolLocation, setSchoolLocation] = useState("");

    useEffect(() => {
        if (!role) {
            toast.error("Please select a role first.");
            navigate("/accounts/select-role");
        }
    }, [role, navigate]);

    const handleSignUp = async (e) => {
        e.preventDefault();
        const cleanedFirstName = firstName.trim();
        const cleanedLastName = lastName.trim();
        const cleanedEmail = email.trim();
        const cleanedConfirmEmail = confirmEmail.trim();
        const cleanedPassword = password.trim();
        const cleanedConfirmPassword = confirmPassword.trim();
        const cleanedSchoolName = schoolName.trim();
        const cleanedSchoolCode = schoolCode.trim().toUpperCase();

        if (
            !role ||
            !cleanedFirstName ||
            !cleanedLastName ||
            !cleanedEmail ||
            !cleanedConfirmEmail ||
            !cleanedPassword ||
            !cleanedConfirmPassword ||
            !cleanedSchoolName ||
            !cleanedSchoolCode ||
            !schoolLocation
        ) {
            toast.error("Please fill in all required fields.");
            return;
        }

        if (email !== confirmEmail) {
            toast.error("Email and Confirm Email do not match.");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Password and Confirm Password do not match.");
            return;
        }

        const userData = {
            Role: role,
            FirstName: cleanedFirstName,
            LastName: cleanedLastName,
            email: cleanedEmail,
            confirmEmail: cleanedConfirmEmail,
            password: cleanedPassword,
            confirmPassword: cleanedConfirmPassword,
            SchoolName: cleanedSchoolName,
            SchoolCode: cleanedSchoolCode,
            SchoolLocation: schoolLocation,
        };

        try {
            const response = await fetch(`${BACKEND_URL}/user/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Account created successfully!");
                localStorage.removeItem("userRole");
                setTimeout(() => navigate("/accounts/login/"), 1500);
            } else {
                toast.error(data.message || "Registration failed");
            }
        } catch (error) {
            toast.error("An error occurred: " + error.message);
        }
    };

    const labelStyle = {
        display: "block",
        fontSize: "0.9rem",
        fontWeight: 600,
        color: "#1F1547",
        marginBottom: "7px",
    };

    const inputStyle = {
        height: "43px",
        padding: "10px 14px",
        backgroundColor: "#FAF9FD",
        border: "1.5px solid rgba(31, 21, 71, 0.16)",
        borderRadius: "10px",
        color: "#1F1547",
        fontSize: "0.95rem",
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
            <MainNav />
            <Toaster position="top-center" reverseOrder={false} />

            <div
                style={{
                    display: "flex",
                    minHeight: "calc(100vh - 70px)",
                    backgroundColor: "#F6F7FB",
                    padding: "0",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    fontFamily: '"Inter", sans-serif',
                }}
            >
                <section
                    style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-start",
                        padding: isMobile ? "28px 14px 48px" : "48px 20px 64px",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="register-card"
                        style={{
                            width: "100%",
                            maxWidth: "700px",
                            padding: "0 0 32px 0",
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
                                    fontWeight: 700,
                                    fontSize: isMobile ? "1.3rem" : "1.45rem",
                                    margin: 0,
                                    letterSpacing: "-0.3px",
                                }}
                            >
                                Create a {role} account
                            </h3>
                            <p
                                style={{
                                    margin: "6px 0 0",
                                    fontSize: "0.9rem",
                                    color: "#DDD6FE",
                                }}
                            >
                                Fill in your personal and school details to set up your account.
                            </p>
                        </div>

                        <form
                            className="register-form"
                            onSubmit={handleSignUp}
                            style={{ padding: isMobile ? "24px 18px 0" : "28px 28px 0" }}
                        >
                            <div className="row g-3">
                                <div className="col-md-6 form-group mb-2">
                                    <label htmlFor="firstName" style={labelStyle}>First name:</label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        className="form-control"
                                        style={inputStyle}
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-2">
                                    <label htmlFor="lastName" style={labelStyle}>Last name:</label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        className="form-control"
                                        style={inputStyle}
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-2">
                                    <label htmlFor="schoolName" style={labelStyle}>School Name:</label>
                                    <input
                                        id="schoolName"
                                        type="text"
                                        className="form-control"
                                        style={inputStyle}
                                        value={schoolName}
                                        onChange={(e) => setSchoolName(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-2">
                                    <label htmlFor="schoolCode" style={labelStyle}>School Code:</label>
                                    <input
                                        id="schoolCode"
                                        type="text"
                                        className="form-control"
                                        style={{ ...inputStyle, textTransform: "uppercase" }}
                                        value={schoolCode}
                                        onChange={(e) => setSchoolCode(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-12 form-group mb-2">
                                    <label htmlFor="schoolLocation" style={labelStyle}>School Location (Country):</label>
                                    <select
                                        id="schoolLocation"
                                        className="form-control"
                                        style={{ ...inputStyle, padding: "8px 12px" }}
                                        value={schoolLocation}
                                        onChange={(e) => setSchoolLocation(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    >
                                        <option value="">------</option>
                                        {countries.map((country) => (
                                            <option
                                                key={country}
                                                value={country}
                                            >
                                                {country}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-md-6 form-group mb-2">
                                    <label htmlFor="email" style={labelStyle}>Email address:</label>
                                    <input
                                        id="email"
                                        type="email"
                                        className="form-control"
                                        style={inputStyle}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-2 required-field-container">
                                    <label htmlFor="confirmEmail" style={labelStyle}>Confirm email:</label>
                                    <input
                                        id="confirmEmail"
                                        type="email"
                                        className="form-control"
                                        style={inputStyle}
                                        value={confirmEmail}
                                        onChange={(e) => setConfirmEmail(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-3">
                                    <label htmlFor="password" style={labelStyle}>Password:</label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="form-control"
                                        style={inputStyle}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 form-group mb-3">
                                    <label htmlFor="confirmPassword" style={labelStyle}>Confirm password:</label>
                                    <input
                                        id="confirmPassword"
                                        type="password"
                                        className="form-control"
                                        style={inputStyle}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="text-center mt-2">
                                <motion.button
                                    className="btn"
                                    whileHover={{ opacity: 0.95 }}
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        width: "100%",
                                        height: "46px",
                                        borderRadius: "10px",
                                        fontSize: "16px",
                                        fontWeight: 600,
                                        backgroundColor: "#1F1547",
                                        color: "#FFFFFF",
                                        border: "none",
                                        marginBottom: "16px",
                                        cursor: "pointer",
                                        textDecoration: "none",
                                        boxShadow: "0 8px 20px rgba(31, 21, 71, 0.18)",
                                    }}
                                    type="submit"
                                >
                                    Register
                                </motion.button>
                            </div>

                            <div style={{ textAlign: "center", fontSize: "14px", color: "#524B6B" }}>
                                Already have an account?{" "}
                                <Link
                                    to="/accounts/login/"
                                    style={{ color: "#1F1547", fontWeight: 600, textDecoration: "underline" }}
                                >
                                    Login here.
                                </Link>
                            </div>
                        </form>
                    </motion.div>
                </section>
            </div>
            <Footer />
        </>
    );
}