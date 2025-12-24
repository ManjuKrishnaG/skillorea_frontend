import "bootstrap/dist/css/bootstrap.min.css";
import { confirm_doctor_booking, view_slots_for_user } from "../../api_services/super_admin/apiService";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

const DoctorBookingConfirmDetailsScreen = () => {
  const { id } = useParams();
  const [info, setInfo] = useState(null);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    const bookingdetails = async () => {
      try {
        const response = await confirm_doctor_booking(id);
        setInfo(response.data.data[0]);
      } catch (error) {
        console.error("Error fetching booking details:", error);
      }
    };
    bookingdetails();
  }, [id]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this out!",
          text: "Hey, check out this academy!",
          url: window.location.href, // Current page URL
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      alert("Sharing not supported in this browser.");
    }
  };


  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-secondary p-1">
      <div className="position-relative" style={{ maxWidth: "400px", width: "100%" }}>
        {/* Main Card with exact structure from image */}
        <div
          className="bg-white overflow-hidden position-relative"
          style={{
            maxWidth: "400px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            borderRadius: "16px",
          }}
        >
          {/* Top section with header */}
          <div
            style={{
              borderRadius: "16px 16px 0 0",
              position: "relative",
              paddingBottom: "10px",
            }}
          >
            {/* Header */}
            <div className="p-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="logo">
                  {/* Skillorea Logo with exact colors */}
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{ width: "100%" }}
                  >
                    <img
                      src="/images/logo/new_logo.png"
                      alt="Anime 1"
                      className="img-fluid logo-res"
                      style={{ display: "block", margin: "0 auto", left: "6rem" }}
                    />
                  </div>
                </div>
                <button className="btn p-0 fs-4 text-dark">&times;</button>
              </div>

              {/* Booking Details Title */}
              <h5
                className="text-center fw-bold mb-4"
                style={{ color: "#001c71", fontSize: "1.25rem" }}
              >
                Booking Details
              </h5>
            </div>
          </div>

          {/* Dotted line with triangle cutouts - IMPROVED */}
          <div
            style={{
              position: "space-evenly",
              height: "40px",
              marginBottom: "15px",
              width: "100%",
              overflow: "visible",
            }}
          >
            {/* Container with relative positioning for dots */}
            <div
              style={{
                position: "relative",
                height: "100%",
                margin: "0 20px",
              }}
            >
              {/* Left triangle cutout - IMPROVED & ROTATED */}
              <div
                style={{
                  position: "absolute",
                  left: "-20px",
                  top: "0",
                  width: "20px",
                  height: "40px",
                  backgroundColor: "rgba(108, 117, 125)",
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)", // Rotated to point right
                }}
              ></div>

              {/* Right triangle cutout - IMPROVED & ROTATED */}
              <div
                style={{
                  position: "absolute",
                  right: "-21px",
                  top: "0",
                  width: "20px",
                  height: "40px",
                  backgroundColor: "rgba(108, 117, 125)",
                  clipPath: "polygon(100% 0, 0 50%, 100% 100%)", // Rotated to point left
                }}
              ></div>

              {/* Gray dots line - LARGER DOTS */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  height: "100%",
                  width: "100%",
                }}
              >
                {[...Array(15)].map((_, i) => (
                  // Reduced count for larger dots
                  <div
                    key={i}
                    style={{
                      width: "8px", // Increased dot size
                      height: "8px", // Increased dot size
                      borderRadius: "50%",
                      backgroundColor: "rgba(108, 117, 125)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Booking Information */}
          <div className="px-4 py-2">
            <div className="row g-3">
              <div className="col-4">
                    <img
        src={
          info?.doctor_profile_image
            ? `${import.meta.env.VITE_DOCTOR_IMG}${info?.doctor_profile_image}`
            : "/api/placeholder/100/100"
        }
        alt="Doctor"
        className="img-fluid"
        style={{
          aspectRatio: "1/1",
          objectFit: "cover",
          borderRadius: "4px",
          border: "1px solid #eee",
        }}
      />
              </div>
              <div className="col-8">
                <div
                  className="fw-semibold mb-1"
                  style={{ fontSize: "0.95rem", color: "#001c71" }}
                >
                  {info? (
                    <div>Doctor Name: {info?.doctor_name || "Not Available"}</div>
                  ) : (
                    <div>Loading...</div>
                  )}
                </div>

                <div className="fw-bold mb-1" style={{ fontSize: "1.1rem" }}>
                  {info ? (
                    <div>Clinic Name :{info?.clinic_name || "Not Available"}</div>
                  ) : (
                    <div>Loading...</div>
                  )}
                </div>

                <div style={{ fontSize: "0.9rem", color: "#666" }}>
                  {info ? (
                    <div style={{ fontSize: "0.9rem", color: "#666" }}>
                        Speciality :
                      {info?.specialities[0] || "Not Available"} {" | "} 
                    </div>
                  ) : (
                    <div>Loading...</div>
                  )}
                </div>

                <div style={{ fontSize: "0.9rem", color: "#666" }}>
                  {info ? (
                    <div style={{ fontSize: "0.9rem", color: "#666" }}>
                        Locality:
                      {info?.locality_name || "Not Available"} {" | "} 
                    </div>
                  ) : (
                    <div>Loading...</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Cab Details Section */}
          <div className="px-4 py-3">
            <h6 className="fw-bold mb-3" style={{ fontSize: "1.1rem", color: "#001c71" }}>
              Patient details
            </h6>

            <div className="d-flex justify-content-between py-1">
              <span style={{ color: "#666", fontSize: "0.95rem" }}>Student Name</span>
              <span style={{ fontSize: "0.95rem" }}>- {info?.student_name}</span>
            </div>

            <div className="d-flex justify-content-between py-1">
              <span style={{ color: "#666", fontSize: "0.95rem" }}>Student Email</span>
              <span style={{ fontSize: "0.95rem" }}>- {info?.student_email}</span>
            </div>

          </div>

          {/* Share Button */}
          <div className="text-center py-4">
            <button
              className="btn d-inline-flex align-items-center justify-content-center fw-semibold"
              style={{ color: "#001c71", fontSize: "0.95rem" }}
              onClick={handleShare}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-share me-2"
                viewBox="0 0 16 16"
              >
                <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5" />
              </svg>
              Share
            </button>
          </div>

          {/* Bottom curved element - semi-circle */}
          <div
            style={{
              position: "absolute",
              bottom: "-25px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "60px",
              height: "50px",
              backgroundColor: "rgba(108, 117, 125)",
              borderRadius: "30px 30px 0 0",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default DoctorBookingConfirmDetailsScreen;
