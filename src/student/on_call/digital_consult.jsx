import React, { useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation } from "react-router-dom";

const Digital_Consult = () => {
    const [isToggled, setIsToggled] = useState(false);
    
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const dates = [
        { day: "1", weekday: "MON" },
        { day: "2", weekday: "TUE" },
        { day: "3", weekday: "WED" },
        { day: "4", weekday: "THU" },
        { day: "5", weekday: "FRI" },
        { day: "6", weekday: "SAT" },
        { day: "7", weekday: "SUN" },
    ];

    const slotsData = {
        morning: ["09:00 am", "09:30 am", "10:00 am", "10:30 am", "11:00 am", "11:30 am"],
        afternoon: ["12:00 pm", "12:30 pm", "01:00 pm", "01:30 pm", "02:00 pm"],
        evening: ["04:00 pm", "04:30 pm", "05:00 pm", "05:30 pm", "06:00 pm"]
    };

    const unavailable = ["09:00 am", "11:30 am"];
    const [selectedDate, setSelectedDate] = useState("3");
    const [slotType, setSlotType] = useState("morning");
    const [selectedTime, setSelectedTime] = useState("");
    const [callMode, setCallMode] = useState("video");
    return (
        <div className="doctor-on-call">
            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="mt-4 d-flex justify-content-between">
                            <p className="text-black fw-semibold fs-5">Digital Consultant </p>
                            <div className=" text-center">
                                <a href="/doctor-on-call/doctor-list" className="btn small px-4 py-2 text-decoration-none">
                                    <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                                </a>
                            </div>
                        </div>

                        {/* Slot Booking Section */}


                        {/* Month Navigation */}
                        <div className="row">
                            <div className="col-7">
                                <div className="mt-4">
                                    <div className="card p-3 bg-light border-0">
                                        <div className="doctor-card d-flex gap-3 flex-wrap">
                                            <div className="d-flex flex-column align-items-center" style={{ minWidth: "100px" }}>
                                                <img
                                                    src="/assets/images/on_call/dr_detail_img.png"
                                                    alt="Doctor"
                                                    className=""
                                                    width="120"
                                                    height="120"
                                                />

                                            </div>

                                            <div className="flex-grow-1">
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <div>
                                                        <div className="fw-semibold" style={{ color: '#170645' }}>
                                                            Dr. Suraja Nutulapati <small className="text-secondary">(MBBS, MD)</small>
                                                        </div>
                                                        <div className="text-muted small mt-2">
                                                            General Physician / Internal Medicine Specialist
                                                        </div>
                                                    </div>
                                                    <div className="badge-active d-flex align-items-center text-success fw-semibold small" style={{ backgroundColor: 'transparent' }}>
                                                        <span className="me-1" style={{ fontSize: "0.7rem" }}>●</span> Active
                                                    </div>
                                                </div>
                                                <div className="mt-2 text-muted small">📍 Coimbatore</div>

                                                <div className="d-flex gap-2 mt-3 flex-wrap justify-content-end">
                                                    <a href="/doctor-on-call/doctor-list/doctor-profile" className="text-dark small align-items-center">
                                                        View Profile
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="d-flex justify-content-between mt-3 align-items-center text-white p-2 rounded" style={{ backgroundColor: "#170645" }}>
                                        <button className="btn btn-sm text-white">&lt;</button>
                                        <div className="fw-bold">MARCH 2025</div>
                                        <button className="btn btn-sm text-white">&gt;</button>
                                    </div>

                                    {/* Date Scroll */}
                                    <div className="d-flex justify-content-between overflow-auto gap-2 mt-3 pb-2">
                                        {dates.map((d) => (
                                            <div
                                                key={d.day}
                                                className="date-pill p-2 text-center rounded"
                                                style={{
                                                    minWidth: "60px",
                                                    cursor: "pointer",
                                                    backgroundColor: selectedDate === d.day ? "#170645" : "#f8f9fa",
                                                    color: selectedDate === d.day ? "#fff" : "#000",
                                                    border: selectedDate === d.day ? "2px solid #170645" : "1px solid #ccc",
                                                }}
                                                onClick={() => setSelectedDate(d.day)}
                                            >
                                                <div className="fw-bold">{d.day}</div>
                                                <div style={{ fontSize: "0.8rem" }}>{d.weekday}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Slot Type Tabs */}
                                    <div className="d-flex justify-content-between align-items-center mt-4">
                                        <div><p className="mb-2 fw-semibold">Select Slot <span className="text-muted small">(21 Available)</span></p>
                                        </div>
                                        <div className="d-flex">
                                            <div className="badge-active d-flex align-items-center fw-semibold small text-muted" style={{ backgroundColor: 'transparent' }}>
                                                <span className="me-1" style={{ fontSize: "0.7rem", color: '#170645' }}>●</span> Available
                                            </div>
                                            <div className="badge-active d-flex align-items-center fw-semibold small mx-3">
                                                <span className="me-1" style={{ fontSize: "0.7rem", color: 'DBDBDB' }}>●</span> Unavailable
                                            </div>
                                            <div className="badge-active d-flex align-items-center fw-semibold small">
                                                <span className="me-1 text-success" style={{ fontSize: "0.7rem", backgroundColor: 'transparent' }}>●</span> Selected
                                            </div>
                                        </div>
                                    </div>

                                    <div className="slot-tabs d-flex justify-content-between border rounded mt-3">
                                        {["morning", "afternoon", "evening"].map((type) => (
                                            <button
                                                key={type}
                                                className="flex-fill btn"
                                                style={{
                                                    backgroundColor: slotType === type ? "#170645" : "#fff",
                                                    color: slotType === type ? "#fff" : "#000",
                                                    // borderColor: slotType === type ? "#170645" : "#dee2e6",
                                                }}
                                                onClick={() => setSlotType(type)}
                                            >
                                                {type === "morning" && "🌅 Morning Slot"}
                                                {type === "afternoon" && "☀️ Afternoon Slot"}
                                                {type === "evening" && "🌙 Evening Slot"}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Time Slot Buttons */}
                                    <div className="mt-3 d-flex flex-wrap gap-2">
                                        {slotsData[slotType].map((time) => {
                                            const isUnavailable = unavailable.includes(time);
                                            const isSelected = selectedTime === time;
                                            return (
                                                <button
                                                    key={time}
                                                    className="btn rounded-pill px-3"
                                                    style={{
                                                        backgroundColor: isUnavailable
                                                            ? "#6c757d"
                                                            : isSelected
                                                                ? "#198754"
                                                                : "#fff",
                                                        color: isUnavailable || isSelected ? "#fff" : "#170645",
                                                        borderColor: isUnavailable
                                                            ? "#6c757d"
                                                            : isSelected
                                                                ? "#198754"
                                                                : "#170645",
                                                    }}
                                                    disabled={isUnavailable}
                                                    onClick={() => setSelectedTime(time)}
                                                >
                                                    {time}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Call Mode Selection */}
                                    <div className="mt-4">
                                        <p className="mb-2 fw-semibold">Select Call Mode</p>
                                        <div className="d-flex gap-2">
                                            {["video", "audio"].map((mode) => (
                                                <button
                                                    key={mode}
                                                    className="btn flex-fill"
                                                    style={{
                                                        backgroundColor: callMode === mode ? "#170645" : "#fff",
                                                        color: callMode === mode ? "#fff" : "#000",
                                                        borderColor: "#170645",
                                                    }}
                                                    onClick={() => setCallMode(mode)}
                                                >
                                                    {mode === "video" ? "📹 Video Call" : "🎧 Audio Call"}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <a href="" className="btn w-100 mt-4 rounded-3 btn-custom">Book an appointment</a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Digital_Consult;
