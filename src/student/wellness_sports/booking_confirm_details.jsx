
import React, { useState, useEffect } from 'react';
import { X, Share2, Car, Phone, User, Hash } from 'lucide-react';
import {view_slots_for_user} from "../../api_services/super_admin/apiService"
import { useLocation, useNavigate, useParams } from "react-router-dom";

const BookingConfirmDetailsScreen = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [slots, setSlots] = useState(null);
  const { id } = useParams();


useEffect(() => {
  const getAllSlots = async () => {
    try {
      const response = await view_slots_for_user(id);
      console.log("API Response:", response.data.data);
      setSlots(response.data.data);
    } catch (error) {
      console.error("Error fetching slots:", error);
    } finally {
      setIsLoading(false); // 🔥 This line is very important!
    }
  };
  getAllSlots();
}, [id]);


useEffect(() => {
  if (slots) {
    console.log("SLOTS updated:", slots);
  }
}, [slots]);



  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this out!",
          text: "Hey, check out this academy!",
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support native sharing
      const shareData = {
        title: "Booking Details",
        text: `My booking at ${slots?.academic_name || 'Academy'} is confirmed!`,
        url: window.location.href
      };
      
      if (navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
          alert("Booking details copied to clipboard!");
        } catch (err) {
          alert("Sharing not supported in this browser.");
        }
      } else {
        alert("Sharing not supported in this browser.");
      }
    }
  };

  return (
    <>
      {/* Bootstrap CSS */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      
      {/* Custom Styles */}
      <style jsx>{`
        .gradient-bg {
          background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #1e293b 100%);
          min-height: 100vh;
          position: relative;
          overflow-y: auto;
          scroll-behavior: smooth;
          align-content:center;
        }
        
        .background-pattern {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.5;
          background: linear-gradient(90deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 51, 234, 0.05) 50%, rgba(236, 72, 153, 0.05) 100%);
          background-image: radial-gradient(circle at 25% 25%, rgba(255,255,255,0.02) 2px, transparent 2px);
          background-size: 60px 60px;
          z-index: 0;
        }
        
        .floating-elements {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          z-index: 0;
        }
        
        .floating-circle-1 {
          position: absolute;
          top: 40px;
          left: 40px;
          width: 80px;
          height: 80px;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 50%;
          filter: blur(40px);
          animation: pulse 2s infinite;
        }
        
        .floating-circle-2 {
          position: absolute;
          bottom: 80px;
          right: 40px;
          width: 128px;
          height: 128px;
          background: rgba(147, 51, 234, 0.1);
          border-radius: 50%;
          filter: blur(40px);
          animation: pulse 2s infinite;
          animation-delay: 1s;
        }
        
        .floating-circle-3 {
          position: absolute;
          top: 50%;
          left: 0;
          width: 96px;
          height: 96px;
          background: rgba(236, 72, 153, 0.1);
          border-radius: 50%;
          filter: blur(40px);
          animation: pulse 2s infinite;
          animation-delay: 2s;
        }
        
        .main-card {
          background: white;
          border-radius: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
          position: relative;
          z-index: 1;
          max-width: 400px;
          margin: 20px auto;
        }
        
        .header-gradient {
          height: 8px;
          background: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #ec4899 100%);
        }
        
        .header-section {
          background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
        }
        
        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
          border-radius: 8px;
          font-size: 14px;
        }
        
        .logo-text {
          background: linear-gradient(90deg, #2563eb 0%, #7c3aed 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .decorative-dots {
          background: white;
          position: relative;
        }
        
        .triangle-left {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-top: 20px solid transparent;
          border-bottom: 20px solid transparent;
          border-left: 20px solid #2c394c;
          // background-color: #000 !Important;
        }
        
        .triangle-right {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-top: 20px solid transparent;
          border-bottom: 20px solid transparent;
          border-right: 20px solid #2c394c;
          // background-color: #000;

        }
        
        .academy-image {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #dbeafe 0%, #e5e7eb 100%);
          border-radius: 16px;
          overflow: hidden;
        }
        
        .academy-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 12px;
        }
        
        .loading-skeleton {
          height: 24px;
          background: linear-gradient(90deg, #bfdbfe 0%, #c4b5fd 50%, #f9a8d4 100%);
          border-radius: 8px;
          animation: pulse 2s infinite;
        }
        
        .progress-bar-bg {
          background-color: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
          transition: width 0.1s ease-out;
        }
        
        .detail-card-1 {
          background: linear-gradient(90deg, #dbeafe 0%, #e5e7eb 100%);
          border: 1px solid #bfdbfe;
        }
        
        .detail-card-2 {
          background: linear-gradient(90deg, #e5e7eb 0%, #f9a8d4 100%);
          border: 1px solid #c4b5fd;
        }
        
        .detail-card-3 {
          background: linear-gradient(90deg, #f9a8d4 0%, #fed7aa 100%);
          border: 1px solid #f9a8d4;
        }
        
        .detail-card-4 {
          background: linear-gradient(90deg, #fed7aa 0%, #dbeafe 100%);
          border: 1px solid #fed7aa;
        }
        
        .icon-bg-1 {
          background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
        }
        
        .icon-bg-2 {
          background: linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%);
        }
        
        .icon-bg-3 {
          background: linear-gradient(90deg, #ec4899 0%, #f97316 100%);
        }
        
        .icon-bg-4 {
          background: linear-gradient(90deg, #f97316 0%, #2563eb 100%);
        }
        
        .share-button {
          background: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #ec4899 100%);
          border: none;
          border-radius: 16px;
          font-size: 18px;
          font-weight: 600;
          transition: all 0.2s;
          box-shadow: 0 4px 14px 0 rgba(0, 0, 0, 0.1);
        }
        
        .share-button:hover {
          transform: scale(1.02);
          box-shadow: 0 8px 25px 0 rgba(0, 0, 0, 0.15);
        }
        
        .bottom-indicator {
          height: 8px;
          background: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #ec4899 100%);
          border-radius: 0 0 24px 24px;
          position: relative;
          overflow: hidden;
        }
        
        .bottom-gradient {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, rgba(255,255,255,0.1) 0%, transparent 100%);
        }
        
        .bottom-handle {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 64px;
          height: 4px;
          background-color: rgba(255,255,255,0.3);
          border-radius: 2px;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #ec4899 100%);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #1d4ed8 0%, #6d28d9 50%, #db2777 100%);
        }
        
        /* Smooth scrolling for all elements */
        * {
          scroll-behavior: smooth;
        }
        
        /* Mobile responsiveness */
        @media (max-width: 576px) {
          .main-card {
            margin: 10px;
            border-radius: 20px;
          }
          
          .floating-circle-1,
          .floating-circle-2,
          .floating-circle-3 {
            display: none;
          }
        }
      `}</style>
      
      <div className="gradient-bg">
        {/* Background Pattern */}
        <div className="background-pattern"></div>
        
        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-circle-1"></div>
          <div className="floating-circle-2"></div>
          <div className="floating-circle-3"></div>
        </div>
        
        {/* Main Container */}
        <div className="container-fluid p-3">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6">
              <div className="main-card">
                {/* Header Gradient */}
                <div className="header-gradient"></div>
                
                {/* Header */}
                <div className="header-section p-4 position-relative">
                  <button className="btn position-absolute top-0 end-0 mt-3 me-3 p-2 rounded-circle border-0">
                    <X size={20} className="text-muted" />
                  </button>
                  
                  {/* Logo */}
                  <div className="d-flex align-items-center justify-content-center gap-1 mb-3">
                    <img src="/images/logo/new_logo.png" alt="" className='logo' />
                    {/* <div className="logo-icon d-flex align-items-center justify-content-center text-white">
                      S
                    </div>
                    <span className="logo-text fs-4 fw-bold">Skillorea</span>
                    <span className="text-muted small">™</span> */}
                  </div>
                  
                  <h1 className="fs-3 fw-bold text-center text-dark mb-0">
                    Booking Details
                  </h1>
                </div>
                
                {/* Decorative Dots */}
                <div className="decorative-dots d-flex justify-content-center p-3 position-relative">
                  <div className="triangle-left"></div>
                  <div className="triangle-right"></div>
                  
                  <div className="d-flex gap-2">
                    {Array.from({ length: 22 }, (_, i) => (
                      <div
                        key={i}
                        className="rounded-circle"
                        style={{
                          width: '8px',
                          height: '8px',
                          backgroundColor: i % 3 === 0 ? 'grey' : i % 3 === 1 ? 'green' : '#161663',
                          animationDelay: `${i * 100}ms`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Academy Section */}
                <div className="p-4 border-bottom">
                  <div className="d-flex align-items-center gap-3">
                    <div className="academy-image d-flex align-items-center justify-content-center flex-shrink-0">
                      {slots?.academy_image ? (
                        <img 
                          src={slots.academy_image} 
                          alt="Academy" 
                          className="w-100 h-100 object-fit-cover rounded-3"
                        />
                      ) : (
                        <div className="academy-icon d-flex align-items-center justify-content-center">
                          <Car size={24} className="text-white" />
                        </div>
                      )}
                    </div>
                    <div className="flex-grow-1 min-w-0">
                      {isLoading ? (
                        <div className="d-flex flex-column gap-3">
                          <div className="loading-skeleton"></div>
                          <div className="bg-light rounded" style={{height: '16px', width: '75%'}}></div>
                          <div className="bg-light rounded" style={{height: '16px', width: '50%'}}></div>
                          <div className="progress-bar-bg" style={{height: '8px'}}>
                            <div 
                              className="progress-bar-fill" 
                              style={{width: `${loadingProgress}%`}}
                            ></div>
                          </div>
                        </div>
                      ) : (
                        <div className="d-flex flex-column gap-1">
                          <div className="small fw-semibold text-primary text-break">
                            Booking ID: {slots?.booking_id || "Not Available"}
                          </div>
                          <h3 className="fs-5 fw-bold text-dark mb-0 text-wrap">
                            {slots?.academic_name || "Academy"}
                          </h3>
                          <div className="small text-muted">
                            {slots?.booking_date || "Date"} | {slots?.slot_time || "Time"}
                          </div>
                          <div className="small text-muted text-wrap">
                            {slots?.address || "Address"}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Share Button */}
                <div className="p-4 border-top">
                  <button 
                    onClick={handleShare}
                    className="share-button btn text-white w-100 p-3 d-flex align-items-center justify-content-center gap-3"
                  >
                    <Share2 size={20} />
                    Share
                  </button>
                </div>
                
                {/* Bottom Indicator */}
                <div className="bottom-indicator">
                  <div className="bottom-gradient"></div>
                  <div className="bottom-handle"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingConfirmDetailsScreen;