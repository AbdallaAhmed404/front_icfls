import React from 'react';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainNav from "../Component/MainNav";
import Footer from "../Component/Footer";

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
};

export default function Categories() {
  const categories = [
    { 
      id: 1, 
      name: 'Cambridge', 
      path: '/go/resources/', // المسار الخاص بهذه الفئة
      image: '/cambridge.jpeg' 
    },
    { 
      id: 2, 
      name: 'Oxford', 
      path: '/go/resources/Oxford', 
      image: '/oxford.jpeg'    
    },
    { 
      id: 3, 
      name: 'Mcgrawhill', 
      path: '/go/resources/Mcgrawhill', 
      image: '/mcgrawhill.jpeg'      
    },
    { 
      id: 4, 
      name: 'Mmpublications', 
      path: '/go/resources/Mmpublications', 
      image: '/mmpublications.jpeg'    
    },
  ];

  return (
    <>
      {/* Navbar on top */}
      <MainNav />

      {/* Main Section centered with proper spacing */}
      <motion.section
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 160px)",
          padding: "40px 20px",
          backgroundColor: "#ffffff",
        }}
        variants={fadeIn}
        initial="initial"
        animate="animate"
      >
        <div style={{ width: "100%", maxWidth: "800px", textAlign: "center" }}>

          {/* Categories items side by side in one row */}
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <Link 
                key={cat.id}
                to={cat.path} 
                style={{ textDecoration: "none" }}
              >
                <div 
                  style={{ 
                    width: "180px", 
                    height: "230px", 
                    display: "flex", 
                    flexDirection: "column", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    backgroundColor: "#fff", 
                    border: "1px solid #e0e0e0", 
                    borderRadius: "12px", 
                    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                >
                  <div style={{ width: "100px", height: "100px", backgroundColor: "#f9f9f9", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      style={{ width: "70px", height: "70px", objectFit: "contain" }}
                    />
                  </div>
                  <span style={{ fontSize: "14px", fontWeight: "500", color: "#333", textAlign: "center" }}>
                    {cat.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer at the bottom */}
      <Footer />
    </>
  );
}