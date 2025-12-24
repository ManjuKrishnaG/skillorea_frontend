import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate } from "react-router-dom";

const Doctor_List = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [errorMessage, setErrorMessage] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const doctorDetails = location.state?.doctorDetails || [];
    const profile_url = "https://studysmartdocuments.s3.ap-south-1.amazonaws.com/profile";

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    useEffect(() => {
        if (!Array.isArray(doctorDetails) || doctorDetails.length === 0) {
            setErrorMessage(true);
        }
    }, [doctorDetails]);

    return (
        <>
            {errorMessage ? (
                <div className="text-center mt-5">No doctors available</div>
            ) : (
                <div className="doctor-on-call">
                    <div className="dashboard">
                        <Navbar toggleSidebar={toggleSidebar} />
                        <div id="wrapper" className={isToggled ? "toggled" : ""}>
                            <Sidebar isToggled={isToggled} />
                            <div id="page-content-wrapper">
                                <div className="mt-4 d-flex justify-content-between">
                                    <p className="text-black fw-semibold fs-5">
                                        Consult General Physicians
                                    </p>
                                    <div className="text-center">
                                        <a
                                            href="/doctor-on-call"
                                            className="btn small px-4 py-2 text-decoration-none"
                                        >
                                            <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                                        </a>
                                    </div>
                                </div>

                                <div className="row g-3">
                                    {doctorDetails.map((doctor, index) => (
                                        <div
                                            key={index}
                                            className="col-6"
                                            onClick={() => navigate("/doctor-on-call/doctor-list/doctor-profile", { state: { doctor } })}
                                            style={{ cursor: "pointer" }}
                                        >
                                            <div className="card p-3 bg-light border-0 card-hover">
                                                <div className="doctor-card d-flex gap-3 flex-wrap">
                                                    <div
                                                        className="d-flex flex-column align-items-center"
                                                        style={{ minWidth: "100px" }}
                                                    >
                                                        <img
                                                            src={`${profile_url}/${doctor.profile_image}`}
                                                            alt="Doctor"
                                                            width="120"
                                                            height="120"
                                                        />
                                                    </div>

                                                    <div className="flex-grow-1">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <div className="fw-semibold" style={{ color: '#170645' }}>
                                                                    {doctor.doctor_name}{" "}
                                                                    <small className="text-secondry">
                                                                        ({doctor.doctor_qualification})
                                                                    </small>
                                                                </div>
                                                                <div className="text-muted small mt-2">
                                                                    {doctor.doctor_speciality?.name}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="mt-2 text-muted small">
                                                            {doctor.doctor_experience}+ Years Experience
                                                        </div>
                                                        <div className="mt-2 text-muted small">
                                                            {doctor.language?.join(", ")}
                                                        </div>
                                                        <div className="mt-2 text-muted small">
                                                            📍{doctor.locality?.locality_name}, {doctor.city_name}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CSS inside component */}
            <style>
                {`
                    .card-hover {
                        cursor: pointer;
                    }
                    .card-hover:hover {
                        background-color: #efefef !important;
                    }
                `}
            </style>
        </>
    );
};

export default Doctor_List;
