import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
import "../Style/btn.css";

// Import UI components
import MainNav from "./MainNav";
import Footer from "./Footer";

// FontAwesome Icons
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faFilePdf,
    faVolumeUp,
    faBookOpen,
    faFileLines,
    faChalkboardTeacher,
} from '@fortawesome/free-solid-svg-icons';

// -----------------------------------------------------------
// 1. الثوابت
// -----------------------------------------------------------
const BASE_URL = 'https://backend.icfls.com/';
const BACKEND_URL = "https://backend.icfls.com";

// -----------------------------------------------------------
// 2. Resource Card Component (نفس اللوجيك وفتح التبويب الجديد)
// -----------------------------------------------------------
const ResourceCard = ({ title, description, linkTo, icon, type, openInNewTab = false }) => {
    const badgeColor =
        type === 'digital' ? '#4C2A85' :
        type === 'audio' ? '#1F1547' :
        type === 'answers' ? '#6D28D9' :
        '#32236E';

    return (
        <Link
            to={linkTo}
            target={openInNewTab ? "_blank" : "_self"}
            rel={openInNewTab ? "noopener noreferrer" : ""}
            className="col-lg-3 col-md-6 mb-4 text-decoration-none"
            style={{ color: 'inherit' }}
        >
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="card h-100 resource-card-hover"
                style={{
                    minHeight: '225px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid rgba(31, 21, 71, 0.1)',
                    boxShadow: '0 8px 24px rgba(31, 21, 71, 0.05)',
                    transition: 'all 0.25s ease',
                }}
            >
                <div className="card-body d-flex flex-column" style={{ padding: '20px' }}>
                    <div className="d-flex align-items-center mb-3" style={{ gap: '12px' }}>
                        <div
                            className="d-flex justify-content-center align-items-center flex-shrink-0"
                            style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                backgroundColor: 'rgba(31, 21, 71, 0.06)',
                                border: '1px solid rgba(31, 21, 71, 0.12)',
                            }}
                        >
                            <FontAwesomeIcon
                                icon={icon}
                                style={{
                                    fontSize: '1.25rem',
                                    color: badgeColor,
                                }}
                            />
                        </div>
                        <h5
                            className="card-title mb-0"
                            style={{
                                color: '#1F1547',
                                fontWeight: 700,
                                fontSize: '1.05rem',
                            }}
                        >
                            {title}
                        </h5>
                    </div>

                    <p
                        className="card-text flex-grow-1"
                        style={{
                            color: '#524B6B',
                            fontSize: '0.92rem',
                            lineHeight: 1.55,
                        }}
                    >
                        {description}
                    </p>

                    <div
                        className="mt-auto pt-3 d-flex justify-content-between align-items-center"
                        style={{ borderTop: '1px solid rgba(31, 21, 71, 0.08)' }}
                    >
                        <span
                            style={{
                                backgroundColor: '#1F1547',
                                color: '#FFFFFF',
                                padding: '5px 14px',
                                borderRadius: '8px',
                                fontSize: '0.82rem',
                                fontWeight: 600,
                            }}
                        >
                            View
                        </span>
                        {openInNewTab && (
                            <span style={{ fontSize: '0.78rem', color: '#746D8D', fontWeight: 500 }}>
                                New tab ↗
                            </span>
                        )}
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

// -----------------------------------------------------------
// 3. ViewTeacherResource
// -----------------------------------------------------------
export default function ViewTeacherResource() {
    const { resourceId } = useParams();
    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchResourceDetails = async () => {
        const token = localStorage.getItem('token');
        if (!token) { setLoading(false); return; }
        try {
            setLoading(true);
            const response = await axios.get(`${BASE_URL}user/resource/${resourceId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResource(response.data);
            setLoading(false);
        } catch (err) {
            setError("Failed to load resource details.");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResourceDetails();
    }, [resourceId]);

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
                            Go back
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const audioVideosLink = (resource.pageAudios?.length > 0 || resource.pageVideos?.length > 0)
        ? `/resource/${resourceId}/audio-videos` : null;

    const answersLink = resource.answers?.length > 0
        ? `/resource/${resourceId}/answers` : null;

    const downloadableLink = resource.downloadableResources?.length > 0
        ? `/resource/${resourceId}/downloadable-files` : null;

    const hasDigitalClassroom = resource.digitalClassroom && resource.digitalClassroom.pdfPath;
    const fullBookPath = resource.bookPath;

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
            <MainNav />

            <div style={{ display: 'flex', flexGrow: 1 }}>
                <main className="container my-5" style={{
                    flexGrow: 1,
                    width: '100%',
                    maxWidth: '1320px',
                }}>
                    {/* ترويسة عنوان المورد */}
                    <div
                        style={{
                            marginBottom: '36px',
                        }}
                    >
                        <h2
                            className="mb-0"
                            style={{
                                color: '#1F1547',
                                fontWeight: 700,
                                fontSize: '1.8rem',
                                letterSpacing: '-0.3px',
                            }}
                        >
                            {resource.title}
                        </h2>
                    </div>

                    {/* القسم 1: Supporting Resources */}
                    {(audioVideosLink || answersLink) && (
                        <>
                            <h5
                                className="mb-3"
                                style={{
                                    color: '#1F1547',
                                    fontWeight: 700,
                                    fontSize: '1.05rem',
                                }}
                            >
                                Supporting Resources
                            </h5>
                            <div className="row g-4 mb-5">
                                {audioVideosLink && (
                                    <ResourceCard
                                        title="Media"
                                        description="Download all page audio and video files linked to the resource."
                                        icon={faVolumeUp}
                                        type="audio"
                                        linkTo={audioVideosLink}
                                    />
                                )}
                                {answersLink && (
                                    <ResourceCard
                                        title="Answers"
                                        description="Coursebook and workbook answer keys."
                                        icon={faFilePdf}
                                        type="answers"
                                        linkTo={answersLink}
                                    />
                                )}
                            </div>
                        </>
                    )}

                    {/* القسم 2: Teacher Resources */}
                    {(downloadableLink || hasDigitalClassroom || fullBookPath) && (
                        <>
                            <h5
                                className="mb-3"
                                style={{
                                    color: '#1F1547',
                                    fontWeight: 700,
                                    fontSize: '1.05rem',
                                }}
                            >
                                Teacher Resources
                            </h5>
                            <div className="row g-4">
                                {downloadableLink && (
                                    <ResourceCard
                                        title="Downloadable Resources"
                                        description="Access files, worksheets, and extra material."
                                        icon={faFileLines}
                                        type="downloadable"
                                        linkTo={downloadableLink}
                                    />
                                )}

                                {hasDigitalClassroom && (
                                    <ResourceCard
                                        title="Digital Classroom"
                                        description="Projectable version optimized for interactive whiteboards."
                                        icon={faChalkboardTeacher}
                                        type="digital"
                                        linkTo={`/view-digital-book/${resourceId}`}
                                        openInNewTab={true}
                                    />
                                )}

                                {fullBookPath && (
                                    <ResourceCard
                                        title="View Teacher Resource Book"
                                        description="Direct reading of the main resource book."
                                        icon={faBookOpen}
                                        type="pdf"
                                        linkTo={`/TeacherBookViewer/${resourceId}`}
                                        openInNewTab={true}
                                    />
                                )}
                            </div>
                        </>
                    )}
                </main>
            </div>
            <Footer />
        </div>
    );
}