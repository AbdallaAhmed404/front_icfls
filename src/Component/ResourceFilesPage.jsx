// ***********************************************
// 📁 ملف: src/Component/ResourceFilesPage.js (النسخة المعدلة - بدون السايد بار)
// ***********************************************

import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import MainNav from "./MainNav";
import Footer from "./Footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faVolumeUp, faPlayCircle } from '@fortawesome/free-solid-svg-icons';

const BASE_URL = 'https://backend.icfls.com';

// -----------------------------------------------------------
// مكونات الأزرار (نفس اللوجيك وروابط التحميل)
// -----------------------------------------------------------
const ExtraDownloadButton = ({ downloadUrl, fileName }) => {
    const [isHovered, setIsHovered] = useState(false);
    const baseStyle = {
        backgroundColor: '#FAF9FD',
        color: '#1F1547',
        border: '1.5px solid rgba(31, 21, 71, 0.16)',
        borderRadius: '10px',
        padding: '9px 16px',
        fontWeight: 600,
        transition: 'all 0.2s ease',
        boxShadow: '0 2px 8px rgba(31, 21, 71, 0.04)',
        textDecoration: 'none',
    };
    const hoverStyle = {
        backgroundColor: '#1F1547',
        color: '#FFFFFF',
        borderColor: '#1F1547',
        boxShadow: '0 6px 16px rgba(31, 21, 71, 0.16)',
        transform: 'translateY(-1px)',
    };
    return (
        <a
            href={downloadUrl}
            download
            className="btn btn-sm d-inline-flex align-items-center me-2 mb-2"
            style={{ ...baseStyle, ...(isHovered ? hoverStyle : {}) }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <FontAwesomeIcon icon={faDownload} className="me-2" />
            <span className="f" style={{ fontSize: "0.95rem" }}>
                {fileName}
            </span>
        </a>
    );
};

const CoreDownloadButton = ({ downloadUrl, fileName, icon }) => {
    const [isHovered, setIsHovered] = useState(false);
    const baseStyle = {
        backgroundColor: '#FAF9FD',
        color: '#1F1547',
        border: '1.5px solid rgba(31, 21, 71, 0.16)',
        borderRadius: '10px',
        padding: '10px 16px',
        fontSize: '0.94rem',
        fontWeight: 600,
        transition: 'all 0.2s ease',
        textDecoration: 'none',
        boxShadow: '0 2px 8px rgba(31, 21, 71, 0.04)',
    };
    const hoverStyle = {
        backgroundColor: '#1F1547',
        color: '#FFFFFF',
        borderColor: '#1F1547',
        transform: 'translateY(-1px)',
        boxShadow: '0 6px 16px rgba(31, 21, 71, 0.18)',
    };
    return (
        <a
            href={downloadUrl}
            download
            className="btn d-inline-flex align-items-center me-2 mb-2"
            style={{ ...baseStyle, ...(isHovered ? hoverStyle : {}) }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <FontAwesomeIcon icon={icon} className="me-2" />
            {fileName}
        </a>
    );
};

// مكون عرض المحتوى (Accordions) (نفس اللوجيك والـ IDs)
const FileAccordionContent = ({ data, accordionIdPrefix, type, resourceId }) => {
    const isCoreDownload = type === 'audio-videos';
    const hasData = data.length > 0;

    const getGroupIcon = (title) => {
        if (title.includes('Audio')) return faVolumeUp;
        if (title.includes('Video')) return faPlayCircle;
        return faDownload;
    };

    const getDownloadUrl = (file) => {
        if (isCoreDownload) {
            return file.href;
        } else {
            return `${BASE_URL}/user/download/extra/${resourceId}?path=${encodeURIComponent(file.path)}&fileName=${encodeURIComponent(file.fileName)}`;
        }
    };

    return (
        <section
            style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '24px',
            }}
        >
            <div className="accordion" id={`${accordionIdPrefix}Accordion`}>
                {hasData ? (
                    data.map((item, index) => (
                        <div
                            className="accordion-item mb-3"
                            key={item.title || index}
                            style={{
                                border: '1px solid rgba(31, 21, 71, 0.12)',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                backgroundColor: '#FFFFFF',
                            }}
                        >
                            <h2 className="accordion-header" id={`heading-${accordionIdPrefix}-${index}`}>
                                <button
                                    className="accordion-button collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target={`#collapse-${accordionIdPrefix}-${index}`}
                                    aria-expanded="false"
                                    aria-controls={`collapse-${accordionIdPrefix}-${index}`}
                                    style={{
                                        backgroundColor: '#FAF9FD',
                                        color: '#1F1547',
                                        boxShadow: 'none',
                                        padding: '16px 20px',
                                    }}
                                >
                                    {isCoreDownload && (
                                        <FontAwesomeIcon
                                            icon={getGroupIcon(item.title)}
                                            className="me-2 fs-5"
                                            style={{ color: '#4C2A85' }}
                                        />
                                    )}
                                    <span style={{ fontWeight: 600, fontSize: '1.02rem', color: '#1F1547' }}>
                                        {item.title}
                                    </span>
                                    <span
                                        className="badge ms-2"
                                        style={{
                                            backgroundColor: '#1F1547',
                                            color: '#FFFFFF',
                                            borderRadius: '999px',
                                            padding: '5px 10px',
                                            fontSize: '0.78rem',
                                            fontWeight: 600,
                                        }}
                                    >
                                        {item.files.length} Files
                                    </span>
                                </button>
                            </h2>
                            <div
                                id={`collapse-${accordionIdPrefix}-${index}`}
                                className="accordion-collapse collapse"
                                aria-labelledby={`heading-${accordionIdPrefix}-${index}`}
                                data-bs-parent={`#${accordionIdPrefix}Accordion`}
                            >
                                <div
                                    className="accordion-body d-flex flex-wrap gap-2"
                                    style={{
                                        padding: '18px 20px',
                                        backgroundColor: '#FFFFFF',
                                        borderTop: '1px solid rgba(31, 21, 71, 0.08)',
                                    }}
                                >
                                    {item.files.length > 0 ? (
                                        item.files.map((file) =>
                                            isCoreDownload ? (
                                                <CoreDownloadButton
                                                    key={file.id}
                                                    downloadUrl={getDownloadUrl(file)}
                                                    fileName={file.fileName}
                                                    icon={getGroupIcon(item.title)}
                                                />
                                            ) : (
                                                <ExtraDownloadButton
                                                    key={file.id}
                                                    downloadUrl={getDownloadUrl(file)}
                                                    fileName={file.fileName}
                                                />
                                            )
                                        )
                                    ) : (
                                        <p style={{ color: '#6E6787', margin: 0 }}>
                                            No files linked to this title.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div
                        className="mb-0"
                        style={{
                            padding: '16px 20px',
                            borderRadius: '12px',
                            backgroundColor: '#FAF9FD',
                            border: '1px solid rgba(31, 21, 71, 0.12)',
                            color: '#1F1547',
                            fontWeight: 500,
                        }}
                    >
                        No files are available for this section.
                    </div>
                )}
            </div>
        </section>
    );
};

// -----------------------------------------------------------
// المكون الرئيسي ResourceFilesPage (بدون السايد بار)
// -----------------------------------------------------------
export default function ResourceFilesPage() {
    const { resourceId, type } = useParams();
    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const validTypes = ['audio-videos', 'answers', 'downloadable-files'];

    const fetchResourceDetails = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.error('Authentication error. Please log in.');
            setLoading(false);
            return;
        }

        try {
            setLoading(true);

            const resourceResponse = await axios.get(`${BASE_URL}/user/resource/${resourceId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResource(resourceResponse.data);

            setLoading(false);
        } catch (err) {
            setError("Failed to load resource details.");
            setLoading(false);
            toast.error("Error loading resource data.");
        }
    };

    useEffect(() => {
        fetchResourceDetails();
    }, [resourceId]);

    useEffect(() => {
        if (!loading && !error && resource && !validTypes.includes(type)) {
            toast.error("Invalid resource file type selected. Redirecting to resource main page...");
            setTimeout(() => {
                navigate(`/view-teacher-resource/${resourceId}`, { replace: true });
            }, 500);
        }
    }, [loading, error, resource, type, navigate, resourceId]);

    let dataToDisplay = [];
    let pageTitle = '';

    if (resource) {
        if (type === 'audio-videos') {
            pageTitle = 'Core Audios & Videos';
            if (resource.pageAudios && resource.pageAudios.length > 0) {
                dataToDisplay.push({
                    title: 'Page Audios',
                    files: resource.pageAudios.map(item => ({
                        id: item._id,
                        fileName: `Audio Page ${item.pageNumber}`,
                        href: `${BASE_URL}/user/download/audio/${resourceId}/${item._id}`
                    }))
                });
            }
            if (resource.pageVideos && resource.pageVideos.length > 0) {
                dataToDisplay.push({
                    title: 'Page Videos',
                    files: resource.pageVideos.map(item => ({
                        id: item._id,
                        fileName: `Video Page ${item.pageNumber}`,
                        href: `${BASE_URL}/user/download/video/${resourceId}/${item._id}`
                    }))
                });
            }

        } else if (type === 'answers') {
            pageTitle = 'Answers Sheets';
            if (resource.answers && resource.answers.length > 0) {
                resource.answers.forEach((item) => {
                    dataToDisplay.push({
                        title: item.title,
                        files: item.path.map((filePath, index) => ({
                            path: filePath,
                            fileName: filePath.split('/').pop(),
                            id: `${item._id}-A-${index}`
                        }))
                    });
                });
            }

        } else if (type === 'downloadable-files') {
            pageTitle = 'Downloadable Resources';
            if (resource.downloadableResources && resource.downloadableResources.length > 0) {
                resource.downloadableResources.forEach((item) => {
                    dataToDisplay.push({
                        title: item.title,
                        files: item.path.map((filePath, index) => ({
                            path: filePath,
                            fileName: filePath.split('/').pop(),
                            id: `${item._id}-D-${index}`
                        }))
                    });
                });
            }
        }
    }

    if (loading) {
        return (
            <div
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#F6F7FB',
                    color: '#1F1547',
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
                }}
            >
                Loading...
            </div>
        );
    }

    if (error || !resource) {
        return (
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                    backgroundColor: '#F6F7FB',
                    fontFamily: '"Inter", sans-serif',
                }}
            >
                <Toaster />
                <MainNav />
                <div className="container my-5" style={{ flexGrow: 1, maxWidth: '720px' }}>
                    <div
                        style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: '16px',
                            padding: '32px',
                            border: '1px solid rgba(31, 21, 71, 0.1)',
                            boxShadow: '0 10px 28px rgba(31, 21, 71, 0.05)',
                        }}
                    >
                        <h2 style={{ color: '#DC2626', fontWeight: 700, marginBottom: '10px' }}>Error</h2>
                        <p style={{ color: '#524B6B', marginBottom: '20px' }}>
                            {error || "Resource not found."}
                        </p>
                        <Link
                            to="/go/resources/"
                            style={{
                                display: 'inline-block',
                                backgroundColor: '#1F1547',
                                color: '#FFFFFF',
                                textDecoration: 'none',
                                padding: '10px 22px',
                                borderRadius: '10px',
                                fontWeight: 600,
                                fontSize: '0.92rem',
                            }}
                        >
                            Go back to Resources
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!validTypes.includes(type)) {
        return (
            <div className="container my-5" style={{ flexGrow: 1 }}>
                <h2 style={{ color: '#DC2626', fontWeight: 700 }}>Invalid Link Access</h2>
                <p style={{ color: '#524B6B' }}>
                    The selected resource type is invalid. Returning to the resource card page shortly.
                </p>
                <Link
                    to={`/view-teacher-resource/${resourceId}`}
                    style={{
                        display: 'inline-block',
                        backgroundColor: '#1F1547',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        padding: '10px 22px',
                        borderRadius: '10px',
                        fontWeight: 600,
                    }}
                >
                    Go back immediately
                </Link>
            </div>
        );
    }

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                backgroundColor: '#F6F7FB',
                fontFamily: '"Inter", sans-serif',
            }}
        >
            <Toaster position="top-center" />

            {/* 1. MainNav */}
            <MainNav />

            {/* 2. المحتوى الرئيسي (عرض كامل 100%) */}
            <div style={{ display: 'flex', flexGrow: 1 }}>
                <main
                    className="container my-5"
                    style={{
                        flexGrow: 1,
                        width: '100%',
                        maxWidth: '1200px',
                    }}
                >
                    {/* ترويسة الصفحة ورابط العودة */}
                    <div
                        style={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "16px",
                            padding: "22px 26px",
                            border: "1px solid rgba(31, 21, 71, 0.1)",
                            boxShadow: "0 10px 28px rgba(31, 21, 71, 0.05)",
                            marginBottom: "28px",
                        }}
                    >
                        <div style={{ marginBottom: "10px" }}>
                            <Link
                                to={`/view-teacher-resource/${resourceId}`}
                                style={{
                                    textDecoration: "none",
                                    color: "#4C2A85",
                                    fontWeight: 600,
                                    fontSize: "0.9rem",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                }}
                            >
                                ← Back
                            </Link>
                        </div>

                        <h2
                            style={{
                                color: "#1F1547",
                                fontWeight: 700,
                                fontSize: "1.75rem",
                                letterSpacing: "-0.3px",
                                marginTop: 0,
                                marginBottom: "24px",
                            }}
                        >
                            {resource.title} - {pageTitle}
                        </h2>

                        <FileAccordionContent
                            data={dataToDisplay}
                            accordionIdPrefix={type}
                            type={type}
                            resourceId={resourceId}
                        />
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    );
}