// ActivateResourceModal.js
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const BACKEND_URL = "https://backend.icfls.com";

const CODE_TYPE_OPTIONS = [
    { value: '16', label: '16-char code' },
    { value: '12', label: '12-char code' },
    { value: 'isbn', label: 'ISBN (Numbers)' },
];

const ActivateResourceModal = ({ onClose, onResourceAdded }) => {
    const [accessCode, setAccessCode] = useState('');
    const [codeType, setCodeType] = useState('16'); // '16', '12', أو 'isbn'
    const [isAgreed, setIsAgreed] = useState(false);
    const [loading, setLoading] = useState(false);

    // دالة لتنسيق الإدخال: إضافة شرطات للأكواد العادية وتجنبها للـ ISBN
    const formatCode = (input) => {
        if (codeType === 'isbn') {
            // للـ ISBN: أرقام متلاصقة فقط بدون شرطات
            return input.replace(/\D/g, '');
        }

        // للأكواد العادية (16 أو 12)
        const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, '');
        let formatted = '';
        let length = codeType === '16' ? 16 : 12;
        let segment = 4;

        for (let i = 0; i < cleaned.length && i < length; i += segment) {
            if (formatted.length > 0) {
                formatted += '-';
            }
            formatted += cleaned.substring(i, i + segment);
        }
        return formatted;
    };

    // معالجة تغيير الإدخال
    const handleCodeChange = (e) => {
        const input = e.target.value.replace(/-/g, '');
        if (codeType === 'isbn') {
            setAccessCode(e.target.value.replace(/\D/g, ''));
        } else {
            const maxLength = codeType === '16' ? 16 : 12;
            if (input.length <= maxLength) {
                setAccessCode(formatCode(input));
            }
        }
    };

    // معالجة تغيير نوع الكود
    const handleCodeTypeChange = (type) => {
        setCodeType(type);
        setAccessCode(''); // مسح المدخل عند تغيير النوع
    };

    const handleActivate = async () => {
        if (!isAgreed) {
            toast.error('You must agree to the terms of use.');
            return;
        }

        const codeToSend = accessCode;

        // التحقق من صحة الطول حسب النوع المختار
        if (codeType === '16' && codeToSend.replace(/-/g, '').length !== 16) {
            toast.error('Access code must be 16 characters.');
            return;
        }
        if (codeType === '12' && codeToSend.replace(/-/g, '').length !== 12) {
            toast.error('Access code must be 12 characters.');
            return;
        }
        if (codeType === 'isbn' && !codeToSend) {
            toast.error('Please enter a valid ISBN.');
            return;
        }

        const userId = localStorage.getItem('userId');
        if (!userId) {
            toast.error('User ID not found. Please log in again.');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            toast.error('Authentication error. Please log in.');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${BACKEND_URL}/user/activate-resource`, {
                code: codeToSend, 
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            toast.success(response.data.message);
            onResourceAdded(response.data.resource);
            onClose();

        } catch (error) {
            console.error("Activation Error:", error);
            const errorMessage = error.response?.data?.message || "Failed to activate resource. Please check the code.";
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // التحقق من جاهزية زر التفعيل بناءً على النوع
    const isButtonDisabled = () => {
        if (loading || !isAgreed) return true;
        if (codeType === '16' && accessCode.replace(/-/g, '').length !== 16) return true;
        if (codeType === '12' && accessCode.replace(/-/g, '').length !== 12) return true;
        if (codeType === 'isbn' && accessCode.trim().length === 0) return true;
        return false;
    };

    const disabledState = isButtonDisabled();

    const modalStyle = {
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(22, 14, 54, 0.58)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '16px',
        zIndex: 2000,
        fontFamily: '"Inter", sans-serif',
    };

    const contentStyle = {
        backgroundColor: '#FFFFFF',
        borderRadius: '18px',
        width: '490px',
        maxWidth: '100%',
        boxShadow: '0 22px 50px rgba(22, 14, 54, 0.24)',
        border: '1px solid rgba(31, 21, 71, 0.12)',
        position: 'relative',
        overflow: 'hidden',
    };

    const typeChipStyle = (active) => ({
        flex: '1 1 auto',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '7px',
        padding: '9px 12px',
        borderRadius: '10px',
        fontSize: '0.88rem',
        fontWeight: active ? 600 : 500,
        cursor: 'pointer',
        color: active ? '#1F1547' : '#585270',
        backgroundColor: active ? 'rgba(31, 21, 71, 0.07)' : '#FAF9FD',
        border: active ? '1.5px solid #1F1547' : '1px solid rgba(31, 21, 71, 0.14)',
        transition: 'all 0.2s ease',
    });

    const inputStyle = {
        textAlign: 'center',
        fontSize: '1.15rem',
        fontWeight: 600,
        letterSpacing: codeType === 'isbn' ? '2.5px' : '4px',
        padding: '13px 14px',
        textTransform: 'uppercase',
        color: '#1F1547',
        backgroundColor: '#FAF9FD',
        border: '1.5px solid rgba(31, 21, 71, 0.18)',
        borderRadius: '10px',
        width: '100%',
        boxSizing: 'border-box',
        marginBottom: '10px',
        outline: 'none',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
    };

    const btnStyle = {
        padding: '11px 20px',
        borderRadius: '10px',
        fontSize: '0.95rem',
        fontWeight: 600,
        transition: 'all 0.2s ease',
    };

    return (
        <div style={modalStyle} onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                style={contentStyle}
                onClick={(e) => e.stopPropagation()}
            >
                {/* هيدر المودال */}
                <div
                    style={{
                        backgroundColor: '#1F1547',
                        color: '#FFFFFF',
                        padding: '18px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                    }}
                >
                    <h5 style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>
                        Activate resources with codes
                    </h5>
                    <button
                        onClick={onClose}
                        aria-label="Close modal"
                        style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            border: '1px solid rgba(255, 255, 255, 0.18)',
                            color: '#FFFFFF',
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            fontSize: '1.25rem',
                            lineHeight: 1,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        &times;
                    </button>
                </div>

                {/* جسم المودال */}
                <div style={{ padding: '24px' }}>
                    <p
                        style={{
                            margin: '0 0 18px',
                            fontSize: '0.94rem',
                            color: '#524B6B',
                            lineHeight: 1.55,
                        }}
                    >
                        Enter a 12/16-character access code or ISBN.
                    </p>

                    {/* خيارات نوع الكود */}
                    <div style={{ marginBottom: '18px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        {CODE_TYPE_OPTIONS.map((opt) => {
                            const active = codeType === opt.value;
                            return (
                                <label key={opt.value} style={typeChipStyle(active)}>
                                    <input
                                        type="radio"
                                        name="codeType"
                                        value={opt.value}
                                        checked={active}
                                        onChange={() => handleCodeTypeChange(opt.value)}
                                        style={{ accentColor: '#1F1547', cursor: 'pointer' }}
                                    />
                                    <span>{opt.label}</span>
                                </label>
                            );
                        })}
                    </div>

                    {/* حقل إدخال الكود أو الـ ISBN */}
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
                        maxLength={codeType === '16' ? 19 : codeType === '12' ? 14 : undefined}
                        style={inputStyle}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#1F1547';
                            e.currentTarget.style.backgroundColor = '#FFFFFF';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(31, 21, 71, 0.09)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(31, 21, 71, 0.18)';
                            e.currentTarget.style.backgroundColor = '#FAF9FD';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />

                    <p style={{ fontSize: '0.84rem', color: '#746D8D', marginTop: '0', marginBottom: '22px' }}>
                        {codeType === 'isbn'
                            ? 'Enter continuous numbers without dashes.'
                            : 'For example: AB12-CD34-EF56-GH78'}
                    </p>

                    {/* مربع الموافقة */}
                    <div
                        style={{
                            marginBottom: '26px',
                            padding: '11px 14px',
                        }}
                    >
                        <label
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                margin: 0,
                                fontSize: '0.9rem',
                                color: '#3F3859',
                                cursor: 'pointer',
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={isAgreed}
                                onChange={(e) => setIsAgreed(e.target.checked)}
                                style={{ accentColor: '#1F1547', cursor: 'pointer', flexShrink: 0 }}
                            />
                            <span>
                                I accept and agree to the{' '}
                                <a
                                    href="/terms"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#1F1547', fontWeight: 600, textDecoration: 'underline' }}
                                >
                                    terms of use (external)
                                </a>
                            </span>
                        </label>
                    </div>

                    {/* الأزرار */}
                    <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                        <button
                            type="button"
                            onClick={() => { setAccessCode(''); setIsAgreed(false); }}
                            style={{
                                ...btnStyle,
                                backgroundColor: '#FFFFFF',
                                border: '1px solid rgba(31, 21, 71, 0.22)',
                                color: '#1F1547',
                                cursor: loading ? 'not-allowed' : 'pointer',
                            }}
                            disabled={loading}
                        >
                            Reset
                        </button>
                        <button
                            type="button"
                            onClick={handleActivate}
                            style={{
                                ...btnStyle,
                                backgroundColor: '#1F1547',
                                color: '#FFFFFF',
                                border: 'none',
                                cursor: disabledState ? 'not-allowed' : 'pointer',
                                opacity: disabledState ? 0.55 : 1,
                                boxShadow: disabledState ? 'none' : '0 8px 20px rgba(31, 21, 71, 0.18)',
                            }}
                            disabled={disabledState}
                        >
                            {loading ? 'Activating...' : '+ Activate resource'}
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ActivateResourceModal;