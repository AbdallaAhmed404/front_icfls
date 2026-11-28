import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Footer from "./Footer";
import MainNav from "./MainNav";
import { Toaster, toast } from "react-hot-toast";
import ActivateResourceModal from './ActivateResourceModal';
import '../Style/btn.css';

// FontAwesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen, faCircleQuestion, faBars, faChalkboardTeacher } from '@fortawesome/free-solid-svg-icons';

// رابط الباك إند (تأكد من مطابقته لمشروعك)
const BACKEND_URL = "https://backend.icfls.com"; 
const SIDEBAR_WIDTH = '70px';
const SLIDE_OUT_WIDTH = '280px';
const DEFAULT_EXPIRY_DAYS = 302;

// مكون الكارد الحقيقي (يتعامل مع البيانات القادمة من قاعدة البيانات)
const ResourceCard = ({ resource }) => {
    const bookTitle = resource.title;
    const targetRole = resource.targetRole;

    const isTeacherResource = targetRole === 'Teacher';
    const resourcePath = isTeacherResource
        ? `/view-teacher-resource/${resource._id}`
        : `/view-book/${resource._id}`;

    const getRoleStyle = (role) => {
        if (role === 'Teacher') return { color: '#1c4e60ff', fontWeight: 'bold' };
        if (role === 'Student') return { color: '#1c4e60ff', fontWeight: 'bold' };
        return { color: '#6c757d' };
    };

    // يمكنك تفعيل دالة حساب الأيام المتبقية إذا كانت متوفرة لديك في البيانات
    const daysLeftText = "Available"; // كقيمة افتراضية، يمكنك تغييرها بناءً على التفعيل

    return ( 
        <div className="col-md-3 col-sm-6 col-12 d-flex" style={{ margin: "0 0 20px 0" }}>
            <Link to={resourcePath} target="_blank" style={{ textDecoration: 'none', color: 'inherit', width: "100%" }}>
                <div className="card h-100 shadow-sm" style={{ width: "100%", borderRadius: "8px", cursor: "pointer", position: 'relative' }}>
                    <img
                        src={resource.photo || `/${resource.company?.toLowerCase() || 'default'}.jpeg`}
                        alt={bookTitle}
                        style={{
                            width: "100%",
                            height: "350px",
                            objectFit: 'cover',
                            borderTopRightRadius: "8px",
                            borderTopLeftRadius: "8px"
                        }}
                    />
                    <div style={{ padding: '10px 10px 0px 10px', textAlign: 'left', marginBottom: "-11px" }}>
                        <h6 style={{ fontWeight: 'bold', fontSize: '1rem' }}>{bookTitle}</h6>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <p style={{ fontSize: '0.9rem', ...getRoleStyle(targetRole), marginBottom: '5px' }}>
                                {targetRole}
                            </p>
                            <p style={{ fontSize: '0.9rem', color: '#1c4e60ff', fontWeight: '600' }}>
                                {daysLeftText}
                            </p>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

// الشريط الجانبي
const Sidebar = ({ isMenuOpen, setIsMenuOpen, categoryTitle, resources }) => {
    const mainItems = [
        { name: categoryTitle ? categoryTitle.toUpperCase() : 'RESOURCES', isHeader: true },
        { name: 'Support', path: '/support', icon: faCircleQuestion },
    ];

    return (
        <div style={{
            flexShrink: 0,
            display: 'flex',
            zIndex: 999,
            transition: "all 0.3s ease",
            overflow: 'hidden',
            width: isMenuOpen ? `calc(${SIDEBAR_WIDTH} + ${SLIDE_OUT_WIDTH})` : SIDEBAR_WIDTH,
        }}>
            <div style={{
                width: SIDEBAR_WIDTH,
                backgroundColor: '#12262d',
                paddingTop: '10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
                minHeight: '100%',
                height: 'auto'
            }}>
                <div onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ cursor: 'pointer', color: 'white', fontSize: '1.5rem', paddingTop: '5px', marginTop: "10px" }}>
                    <FontAwesomeIcon icon={faBars} />
                </div>
                <Link to="#" style={{ color: '#ADD8E6', fontSize: '1.5rem' }}>
                    <FontAwesomeIcon icon={faBookOpen} />
                </Link>
            </div>

            <div style={{
                width: isMenuOpen ? SLIDE_OUT_WIDTH : '0',
                backgroundColor: '#12262d',
                overflowY: 'auto',
                overflowX: 'hidden',
                transition: 'width 0.3s',
                height: 'auto',
                paddingTop: '10px'
            }}>
                <h6 style={{ color: 'white', padding: '15px 20px', fontWeight: 'bold', margin: "10px 0" }}>
                    {mainItems[0].name}
                </h6>
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '10px' }}>
                    {resources.length > 0 ? resources.map((r, index) => (
                        <Link key={index} to={`/view-book/${r._id}`} style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', padding: '10px 20px', gap: "15px", fontSize: "14px" }}>
                            <FontAwesomeIcon icon={faChalkboardTeacher} />
                            <span>{r.title}</span>
                        </Link>
                    )) : (
                        <p style={{ color: '#aaa', padding: '10px 20px', fontSize: '13px' }}>
                            No school resources loaded.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default function DynamicCategoryProducts() {
    const { categoryName } = useParams(); 
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showModal, setShowModal] = useState(false); 
    
    // حالات (States) الجديدة لكود المدرسة والبيانات
    const [schoolCode, setSchoolCode] = useState("");
    const [schoolName, setSchoolName] = useState(""); // 👈 تمت الإضافة هنا
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const mainNavRef = useRef(null);
    const footerRef = useRef(null);

    // دالة جلب بيانات المدرسة من الباك إند
    const handleSearchSchoolCode = async (e) => {
        e.preventDefault();
        
        if (!schoolCode.trim()) {
            toast.error("Please enter a valid school code.");
            return;
        }

        const token = localStorage.getItem('token'); // 👈 التأكد من اسم المفتاح الصحيح (مثلاً 'token' أو 'userToken')
        if (!token) {
            toast.error("Authentication error. Please log in.");
            return;
        }

        setLoading(true);
        try {
            // بما أن الـ Route أصبح POST، يتم إرسال الكود في الـ Body والثاني هو الـ Headers
            const response = await axios.post(`${BACKEND_URL}/user/books`, {
                schoolCode: schoolCode.trim()
            }, {
                headers: { 
                    Authorization: `Bearer ${token}` 
                }
            });

            if (response.data.success) {
                setResources(response.data.books);
                setSchoolName(response.data.schoolName); // 👈 حفظ اسم المدرسة هنا
                toast.success(`Loaded books for ${response.data.schoolName}`);
            }
        } catch (error) {
            console.error("Error fetching school books:", error);
            const errorMsg = error.response?.data?.message || "Failed to fetch school books. Ensure the code is correct.";
            toast.error(errorMsg);
            setResources([]);
            setSchoolName(""); // 👈 تفريغ اسم المدرسة عند الخطأ
        } finally {
            setLoading(false);
        }
    };

    const handleResourceAdded = () => {
        // يمكنك هنا عمل إعادة تحميل للموارد لو أردت
    };

    const totalSidebarWidth = isMenuOpen ? `calc(${SIDEBAR_WIDTH} + ${SLIDE_OUT_WIDTH})` : SIDEBAR_WIDTH;
    const mainWidthStyle = `calc(100% - ${totalSidebarWidth})`;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Toaster position="top-center" />
            <div ref={mainNavRef} style={{ width: '100%', zIndex: 1001 }}>
                <MainNav />
            </div>

            <div style={{ display: 'flex', flexGrow: 1 }}>
                <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} categoryTitle={categoryName} resources={resources} />

                <main style={{ transition: 'width 0.3s ease', flexGrow: 1, width: mainWidthStyle, minHeight: '100vh', padding: '0 20px' }}>
                    <div className="container mt-4">
                        <h6 className="text-muted">Resources</h6>
                        
                        {/* تم جعل اسم المدرسة يظهر داخل نفس الـ h2 ونفس تنسيق الكاتيجوري تماماً */}
                        <h2 className="fw-bold" style={{ textTransform: 'uppercase' }}>
                            {categoryName} {schoolName && `- ${schoolName}`}
                        </h2>
                        
                        {/* تعديل الـ Header ليحتوي على الـ Form وزر الإضافة */}
                        <div className="mt-3 mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
                            
                            {/* 1. حقل إدخال كود المدرسة وزر البحث */}
                            <form onSubmit={handleSearchSchoolCode} className="d-flex gap-2 align-items-center">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter School Code"
                                    value={schoolCode}
                                    onChange={(e) => setSchoolCode(e.target.value)}
                                    style={{ width: '250px' }}
                                />
                                <button 
                                    type="submit" 
                                    className="btn" 
                                    style={{ backgroundColor: '#12262d', color: 'white' }}
                                    disabled={loading}
                                >
                                    {loading ? 'Searching...' : 'Search'}
                                </button>
                            </form>

                            {/* 2. زر إضافة موارد جديدة */}
                            <button
                                className="btn"
                                style={{ backgroundColor: 'rgb(29, 60, 71)', color: 'white', border: 'none' }}
                                onClick={() => setShowModal(true)}
                            >
                                + Add new resources
                            </button>
                        </div>
                    </div>

                    <section className="container my-5">
                        <div className="row">
                            {/* عرض الكتب الحقيقية القادمة من الباك إند */}
                            {resources.length > 0 ? (
                                resources.map(r => <ResourceCard key={r._id} resource={r} />)
                            ) : (
                                <div className="col-12 text-center mt-5 text-muted">
                                    <p>Enter your school code above to view available and activated resources.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </main>
            </div>

            <div ref={footerRef}><Footer /></div>

            {showModal && (
                <ActivateResourceModal 
                    onClose={() => setShowModal(false)} 
                    onResourceAdded={handleResourceAdded} 
                />
            )}
        </div>
    );
}