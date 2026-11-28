import React, { useState, useCallback, useMemo, useEffect } from 'react';
import axios from 'axios';
import { toast, Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

import MainNav from "../Component/MainNav";
import Footer from "../Component/Footer";

// خيارات نوع الكود (16، 12، أو isbn)
const CODE_TYPE_OPTIONS = [
    { value: '16', label: '16-char code', length: 16 },
    { value: '12', label: '12-char code', length: 12 },
    { value: 'isbn', label: 'ISBN (Numbers)', length: null },
];

// نقطة التوقف للتصميم (breakpoint)
const MOBILE_BREAKPOINT = 768;

const BACKEND_URL = "https://backend.icfls.com";

const CodeCheckerPage = ({ onGoBack, onCodeCheckSuccess }) => {
    const [accessCode, setAccessCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [codeType, setCodeType] = useState('16'); // '16', '12', أو 'isbn'
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isMobile = windowWidth < MOBILE_BREAKPOINT;

    const currentOption = CODE_TYPE_OPTIONS.find((opt) => opt.value === codeType) || CODE_TYPE_OPTIONS[0];
    const codeLength = currentOption.length;
    const requiredLengthWithDashes = codeLength
        ? codeLength + Math.floor((codeLength - 1) / 4)
        : undefined;

    // دالة لتنسيق الإدخال: شرطات للأكواد العادية، وأرقام فقط للـ ISBN
    const formatCode = useCallback((input, currentType) => {
        if (currentType === 'isbn') {
            return input.replace(/\D/g, '');
        }

        const maxLen = currentType === '16' ? 16 : 12;
        const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
        let formatted = '';
        const segment = 4;

        for (let i = 0; i < cleaned.length && i < maxLen; i += segment) {
            if (formatted.length > 0) {
                formatted += '-';
            }
            formatted += cleaned.substring(i, i + segment);
        }
        return formatted;
    }, []);

    // معالجة تغيير نوع الكود
    const handleTypeChange = (newType) => {
        setCodeType(newType);
        setAccessCode('');
    };

    // معالجة تغيير الإدخال
    const handleCodeChange = (e) => {
        if (codeType === 'isbn') {
            setAccessCode(e.target.value.replace(/\D/g, ''));
            return;
        }

        const maxLen = codeType === '16' ? 16 : 12;
        const inputWithoutDashes = e.target.value.replace(/-/g, '');
        if (inputWithoutDashes.length <= maxLen) {
            setAccessCode(formatCode(inputWithoutDashes, codeType));
        }
    };

    // معالجة التحقق من الكود أو الـ ISBN
    const handleCheckCode = async () => {
        const codeToSend = accessCode.trim();

        if (codeType === 'isbn') {
            if (!codeToSend) {
                toast.error("Please enter a valid ISBN.");
                return;
            }
        } else {
            const actualCleanedLength = codeToSend.replace(/-/g, '').length;
            if (actualCleanedLength !== codeLength) {
                toast.error(`Access code must be ${codeLength} characters.`);
                return;
            }
        }

        const token = localStorage.getItem('token');
        if (!token) {
            toast.error("Authentication error. Please log in.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${BACKEND_URL}/user/check-code`,
                { code: codeToSend },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message || "Code / ISBN is valid.");
            if (onCodeCheckSuccess) {
                onCodeCheckSuccess(response.data);
            }
        } catch (error) {
            console.error("Code Check Error:", error);
            const errorMessage = error.response?.data?.message || "Invalid code or ISBN. Please try again.";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // حالة زر 'Check code'
    const isButtonDisabled = useMemo(() => {
        if (loading) return true;
        if (codeType === 'isbn') {
            return accessCode.trim().length === 0;
        }
        return accessCode.length !== requiredLengthWithDashes;
    }, [loading, codeType, accessCode, requiredLengthWithDashes]);

    // --- التنسيقات المستجيبة (Responsive Styles) ---

    const contentContainerStyle = {
        minHeight: 'calc(100vh - 70px)',
        backgroundColor: '#F6F7FB',
        padding: isMobile ? '36px 16px' : '64px 24px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: '"Inter", sans-serif',
    };

    const checkerCardStyle = {
        width: '100%',
        maxWidth: '640px',
        backgroundColor: '#FFFFFF',
        borderRadius: '18px',
        padding: isMobile ? '28px 20px' : '44px 48px',
        border: '1px solid rgba(31, 21, 71, 0.1)',
        boxShadow: '0 14px 36px rgba(31, 21, 71, 0.06)',
    };

    const optionChipStyle = (isSelected) => ({
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '11px 16px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '0.95rem',
        fontWeight: isSelected ? 600 : 500,
        color: isSelected ? '#1F1547' : '#585270',
        backgroundColor: isSelected ? 'rgba(31, 21, 71, 0.06)' : '#FAF9FD',
        border: isSelected
            ? '1.5px solid #1F1547'
            : '1px solid rgba(31, 21, 71, 0.14)',
        transition: 'all 0.2s ease',
    });

    const inputStyle = useMemo(() => ({
        fontSize: isMobile ? '1.05rem' : '1.25rem',
        fontWeight: 600,
        letterSpacing: codeType === 'isbn' ? '2px' : '3.5px',
        padding: '14px 16px',
        textTransform: codeType === 'isbn' ? 'none' : 'uppercase',
        color: '#1F1547',
        backgroundColor: '#FAF9FD',
        border: '1.5px solid rgba(31, 21, 71, 0.2)',
        borderRadius: '10px',
        width: '100%',
        boxSizing: 'border-box',
        textAlign: 'center',
        outline: 'none',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    }), [isMobile, codeType]);

    const checkButtonStyle = useMemo(() => ({
        padding: '13px 32px',
        borderRadius: '10px',
        cursor: isButtonDisabled ? 'not-allowed' : 'pointer',
        fontSize: '1rem',
        fontWeight: 600,
        backgroundColor: '#1F1547',
        color: '#FFFFFF',
        border: 'none',
        opacity: isButtonDisabled ? 0.55 : 1,
        display: 'inline-flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px',
        width: isMobile ? '100%' : 'auto',
        boxShadow: isButtonDisabled ? 'none' : '0 8px 20px rgba(31, 21, 71, 0.18)',
        transition: 'all 0.2s ease',
    }), [isButtonDisabled, isMobile]);

    return (
        <>
            <Toaster position="top-center" />
            <MainNav />

            <section style={contentContainerStyle}>
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    style={checkerCardStyle}
                >
                    <h2
                        style={{
                            margin: 0,
                            fontSize: isMobile ? '1.65rem' : '2rem',
                            fontWeight: 700,
                            color: '#1F1547',
                            textAlign: isMobile ? 'center' : 'left',
                            letterSpacing: '-0.3px',
                        }}
                    >
                        Code Checker
                    </h2>

                    <p
                        style={{
                            marginTop: '10px',
                            marginBottom: '26px',
                            color: '#524B6B',
                            fontSize: '0.98rem',
                            lineHeight: 1.6,
                            textAlign: isMobile ? 'center' : 'left',
                        }}
                    >
                        Enter the access code or ISBN found in the front of your textbook, sealed pocket, or email to check your code. This will not activate your resource.
                    </p>

                    {/* اختيار نوع الكود أو ISBN */}
                    <div style={{ marginBottom: '24px' }}>
                        <h4
                            style={{
                                margin: '0 0 10px',
                                fontSize: '0.92rem',
                                fontWeight: 600,
                                color: '#1F1547',
                                textAlign: isMobile ? 'center' : 'left',
                            }}
                        >
                            Select Code Type:
                        </h4>
                        <div
                            style={{
                                display: 'flex',
                                gap: '12px',
                                flexDirection: isMobile ? 'column' : 'row',
                            }}
                        >
                            {CODE_TYPE_OPTIONS.map((opt) => {
                                const isSelected = codeType === opt.value;
                                return (
                                    <label key={opt.value} style={optionChipStyle(isSelected)}>
                                        <input
                                            type="radio"
                                            name="codeType"
                                            value={opt.value}
                                            checked={isSelected}
                                            onChange={(e) => handleTypeChange(e.target.value)}
                                            style={{ accentColor: '#1F1547', cursor: 'pointer' }}
                                        />
                                        <span>{opt.label}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* حقل إدخال الكود أو ISBN */}
                    <div style={{ marginBottom: '28px' }}>
                        <h4
                            style={{
                                margin: '0 0 10px',
                                fontSize: '0.92rem',
                                fontWeight: 600,
                                color: '#1F1547',
                                textAlign: isMobile ? 'center' : 'left',
                            }}
                        >
                            {codeType === 'isbn' ? 'ISBN (Numbers)' : `${codeLength}-character access code`}
                        </h4>

                        <input
                            type="text"
                            value={accessCode}
                            onChange={handleCodeChange}
                            placeholder={
                                codeType === '16'
                                    ? "XXXX-XXXX-XXXX-XXXX"
                                    : codeType === '12'
                                    ? "XXXX-XXXX-XXXX"
                                    : "Enter ISBN numbers"
                            }
                            maxLength={requiredLengthWithDashes}
                            style={inputStyle}
                            disabled={loading}
                            onFocus={(e) => {
                                e.currentTarget.style.borderColor = '#1F1547';
                                e.currentTarget.style.boxShadow = '0 0 0 3px rgba(31, 21, 71, 0.1)';
                            }}
                            onBlur={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(31, 21, 71, 0.2)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        />

                        <p
                            style={{
                                fontSize: '0.88rem',
                                color: '#746D8D',
                                marginTop: '10px',
                                marginBottom: 0,
                                textAlign: isMobile ? 'center' : 'left',
                            }}
                        >
                            {codeType === 'isbn'
                                ? "Enter continuous numbers without dashes."
                                : `For example: ${codeLength === 16 ? "AB12-CD34-EF56-GH78" : "AB12-CD34-EF56"}`}
                        </p>
                    </div>

                    {/* زر التحقق */}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: isMobile ? 'center' : 'flex-start',
                        }}
                    >
                        <button
                            onClick={handleCheckCode}
                            style={checkButtonStyle}
                            disabled={isButtonDisabled}
                        >
                            {loading ? 'Checking...' : (
                                <>
                                    <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>&#x2714;</span>
                                    Check code
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>
            </section>

            <Footer />
        </>
    );
};

export default CodeCheckerPage;