import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { book_doctor_slot, doctor_details, get_slots_date } from "../../redux/super_admin/doctorOnSlice.js";
import ContentLoader from "../../components/Loader/ContentLoader.jsx";
import { toastError } from "../../utils/toastUtils.js";


const Doctor_Profile = () => {
    const [isToggled, setIsToggled] = useState(false);
    const location = useLocation()
    const { doctor } = location.state
    const dispatch = useDispatch()
    const [doctorDetails, setDoctorDetails] = useState(null)
    const [showPopup, setShowPopup] = useState(false);
    const [showConfirmPopup, setShowConfirmPopup] = useState(false);
    const [activeDate, setActiveDate] = useState(null);
    const unavailable = ["09:00 am", "11:30 am"];
    const [slotType, setSlotType] = useState("morning");
    const [selectedTime, setSelectedTime] = useState("");
    const [callMode, setCallMode] = useState("video");
    const [loading, setLoading] = useState(false)
    const [slots, setSlots] = useState(null)
    const [slotLoading, setSlotLoading] = useState(false)
    const navigate = useNavigate()

    const getCurrentFormattedDate = () => {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

const [selectedDate, setSelectedDate] = useState(doctor.slots.date || getCurrentFormattedDate());

    useEffect(() => {
        const fetchDoctorDetails = async () => {
            try {
                const formData = new FormData();
                formData.append("doctorId", doctor._id);
                formData.append("date", doctor.slots?.date || getCurrentFormattedDate());
                const response = await dispatch(doctor_details(formData));

                if (doctor_details.fulfilled.match(response)) {
                    setDoctorDetails(response.payload?.doctorDetails)
                    return
                } else if (doctor_details.rejected.match(response)) {
                    toastError(response?.payload || "Something went wrong. Please try again later.");
                }

            } catch (error) {
                console.error("Error fetching doctor details:", error);
            }
        }

        fetchDoctorDetails()
    }, [doctor])
    const startDate = new Date(); // Current date as Date object

    const getWeekdayAbbr = (dateString) => {
  if (!dateString) return null;
  const [day, month, year] = dateString.split("-");
  const date = new Date(`${year}-${month}-${day}`);
  const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return weekdays[date.getDay()];
};

    const generateNext7Days = () => {
  const start = new Date(startDate); // Make a copy to avoid mutation
  const dates = [];

  for (let i = 0; i < 7; i++) {
    const newDate = new Date(start);
    newDate.setDate(start.getDate() + i);

    const dd = String(newDate.getDate()).padStart(2, "0");
    const mm = String(newDate.getMonth() + 1).padStart(2, "0");
    const yyyy = newDate.getFullYear();
    
    const formattedDate = `${dd}-${mm}-${yyyy}`;
    dates.push(formattedDate);
  }

  return dates;
};


    useEffect(() => {
        setActiveDate(doctor.slots.date || generateNext7Days()[0]);
    }, [])


    
        const generateSlotsByDate = async () => {
    try {
        setSlotLoading(true);
        const formData = new FormData();
        formData.append("doctorId", doctor._id);
        formData.append("date", selectedDate);
        const response = await dispatch(get_slots_date(formData));
        
        if (get_slots_date.fulfilled.match(response)) {
            const dateStr = response.payload?.slotDetails?.date;
            
            // Get the day of week from the returned date
            const [day, month, year] = dateStr.split("-");
            const dateObj = new Date(`${year}-${month}-${day}`);
            console.log("Date Object:", dateObj);
            const weekday = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][dateObj.getDay()];

            
            // Check if weekday is in available_days
            if (doctorDetails?.available_days?.includes(weekday)) {
                setSlots(response.payload?.slotDetails?.slots);
            } else {
                setSlots([]);
            }
        }
    } catch (error) {
        setSlotLoading(false);
        toastError("Failed to fetch slots");
    } finally {
        setSlotLoading(false);
    }
}
       

    useEffect(() => {
        generateSlotsByDate()
    }, [selectedDate,doctorDetails])



    const handleCancel = () => {
        setShowPopup(false);
    }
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

    const formatDate = (dateString) => {
        if (!dateString) return
        const [day, month, year] = dateString.split("-");
        const validDate = new Date(`${year}-${month}-${day}`);
        return validDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    };

    const formatMonthYear = (dateString) => {
        if (!dateString) return;
        const [day, month, year] = dateString.split("-");
        const validDate = new Date(`${year}-${month}-${day}`);
        return validDate.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }).toUpperCase();
    };

    const formatDayMonth = (dateString) => {
        if (!dateString) return;
        const [day, month, year] = dateString.split("-");
        const validDate = new Date(`${year}-${month}-${day}`);
        return validDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    };






    const slotsData = {
        morning: ["09:00 am", "09:30 am", "10:00 am", "10:30 am", "11:00 am", "11:30 am"],
        afternoon: ["12:00 pm", "12:30 pm", "01:00 pm", "01:30 pm", "02:00 pm"],
        evening: ["04:00 pm", "04:30 pm", "05:00 pm", "05:30 pm", "06:00 pm"]
    };

    const profile_url = "https://studysmartdocuments.s3.ap-south-1.amazonaws.com/profile"



    const handleBookAppointment = async () => {
        try {
            setLoading(true);
            const formData = new FormData()
            formData.append("doctorId", doctor._id)
            formData.append("date", selectedDate)
            formData.append("time", selectedTime)
            formData.append("type", callMode)

            const response = await dispatch(book_doctor_slot(formData))
            if (book_doctor_slot.fulfilled.match(response)) {
                setLoading(false);
                setShowConfirmPopup(true)
                setShowPopup(false)
                setTimeout(() => {
                    setShowConfirmPopup(false);
                    navigate('/doctor-on-call/history')
                }, 5000);
            } else if (book_doctor_slot.rejected.match(response)) {
                toastError(response?.payload || "Something went wrong. Please try again later.");
            }
        } catch (error) {
            console.error("Error fetching doctor details:", error);
        } finally {
            setLoading(false);
        }

    }



    return (
        <div className="doctor-on-call">
            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="mt-4 d-flex justify-content-between">
                            {/* <p className="text-black fw-semibold fs-5">Digital Consultant </p> */}
                            <div className=" text-center">

                                <button onClick={() => navigate(-1)} href="/doctor-on-call/doctor-list" className="btn small px-4 py-2 text-decoration-none">
                                    <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                                </button>
                            </div>
                        </div>

                        {/* Slot Booking Section */}

                        {doctorDetails ? <>
                            <div className="row">
                                <div className="col-6">
                                    <div className="card p-3 bg-light border-0 rounded-4">
                                        <div className="card p-3 bg-light border-0 rounded-4">
                                            <div className="row align-items-start">
                                                <div className="col-md-3 order-1 order-md-0 d-flex justify-content-md-end justify-content-center mt-3 mt-md-0">
                                                    <img
                                                        src={`${profile_url}/${doctorDetails?.profile_image}`}
                                                        alt="Doctor"
                                                        className="rounded-3"
                                                        width="120"
                                                        height="120"
                                                    />
                                                </div>
                                                {/* Doctor Info - Left Side */}
                                                <div className="col-md-9 order-0 order-md-0">
                                                    <div className="d-flex justify-content-between align-items-start flex-wrap">
                                                        <div>
                                                            <div className="fw-semibold fs-5" style={{ color: '#170645' }}>
                                                                {doctorDetails?.doctor_name}
                                                            </div>
                                                            <div className="text-muted small">
                                                                {doctorDetails?.doctor_speciality?.name}
                                                            </div>
                                                        </div>
                                                        {/* <div className="badge-active d-flex align-items-center text-success fw-semibold small" style={{ backgroundColor: 'transparent' }}>
                                                        <span className="me-1" style={{ fontSize: "0.7rem" }}>●</span> Active
                                                    </div> */}
                                                    </div>

                                                    {/* Icon Details */}
                                                    <ul className="list-unstyled text-muted mt-3 small mb-0">
                                                        <li className="mb-1 d-flex align-items-center">
                                                            <i className="bi bi-mortarboard-fill me-2"></i> {doctorDetails?.doctor_qualification}
                                                        </li>
                                                        <li className="mb-1 d-flex align-items-center">
                                                            <i className="bi bi-translate me-2"></i> {doctorDetails?.language.join(", ")}
                                                        </li>
                                                        <li className="mb-1 d-flex align-items-center">
                                                            <i className="bi bi-briefcase-fill me-2"></i> {doctorDetails?.doctor_experience}+ Years Experience
                                                        </li>
                                                        <li className="mb-1 d-flex align-items-start">
                                                            <i className="bi bi-geo-alt-fill me-2 mt-1"></i>
                                                            {doctorDetails?.address}, {doctorDetails?.locality.locality_name}, {doctorDetails?.city_name}
                                                        </li>
                                                    </ul>
                                                </div>

                                                {/* Doctor Image - Right Side */}


                                            </div>
                                        </div>



                                        {/* About Section */}
                                        <div className="mt-4">
                                            <div className="fw-semibold mb-2" style={{ color: "#170645" }}>About {doctorDetails?.doctor_name}</div>
                                            <ul className="text-muted small ps-3 mb-0">

                                                <li dangerouslySetInnerHTML={{ __html: doctorDetails?.about }} />


                                            </ul>
                                        </div>
                                    </div>



                                </div>
                                <div className="col-6">

                                    <ul class="nav nav-tabs" id="myTab" role="tablist">
                                        <li class="nav-item" role="presentation">
                                            <button class="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Digital Consultant </button>
                                        </li>
                                        {/* <li class="nav-item" role="presentation">
                                        <button class="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Hospital Visit</button>
                                    </li> */}

                                    </ul>
                                    <div class="tab-content" id="myTabContent">
                                        <div class="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabindex="0">
                                            <div className="mt-4">

                                                <div className="d-flex justify-content-between mt-3 align-items-center text-white p-2 rounded" style={{ backgroundColor: "#170645" }}>
                                                    <button className="btn btn-sm text-white">&lt;</button>
                                                    <div className="fw-bold">{formatMonthYear(doctorDetails?.slots?.date)}</div>
                                                    <button className="btn btn-sm text-white">&gt;</button>
                                                </div>

                                                {/* Date Scroll */}
                                                <div className="d-flex justify-content-between overflow-auto gap-2 mt-3 pb-2 ">
                                                   {generateNext7Days().map((date, index) => {
  const weekday = getWeekdayAbbr(date);
  const isAvailable = doctorDetails?.available_days?.includes(weekday);
  
  return (
    <div
      key={date}
      className="date-pill mx-1 text-center rounded"
      style={{
        minWidth: "60px",
        cursor: isAvailable ? "pointer" : "not-allowed",
        backgroundColor: "#170645",
        color: "black",
        border: "1px solid #170645",
        opacity: isAvailable ? 1 : 0.5, // Reduce opacity for unavailable days
      }}
      onClick={() => {
        if (isAvailable) {
          setActiveDate(date);
          setSelectedDate(date);
        }
      }}
    >
      <div className={`d-flex justify-content-between fw-bold ${activeDate === date && isAvailable ? "text-white" : "text-black bg-white"}  rounded p-2 text-center`}>
        {formatDate(date)}
      </div>
      <div style={{ fontSize: "0.8rem" }}>{""}</div>
    </div>
  );
})}
                                                </div>

                                                {/* Slot Type Tabs */}
                                                <div className="d-flex justify-content-between align-items-center mt-4">
                                                    <div><p className="mb-2 fw-semibold">Select Slot <span className="text-muted small">({slots?.length})</span></p>
                                                    </div>
                                                    <div className="d-flex">
                                                        <div className="badge-active d-flex align-items-center fw-semibold small text-muted" style={{ backgroundColor: 'transparent' }}>
                                                            <span className="me-1" style={{ fontSize: "25px", color: 'rgb(52, 92, 233' }}>●</span> Available
                                                        </div>
                                                        <div className="badge-active d-flex align-items-center fw-semibold small mx-3">
                                                            <span className="me-1" style={{ fontSize: "25px", color: 'rgb(108, 117, 125)' }}>●</span> Unavailable
                                                        </div>
                                                        <div className="badge-active d-flex align-items-center fw-semibold small">
                                                            <span className="me-1 text-success" style={{ fontSize: "25px", backgroundColor: 'transparent' }}>●</span> Selected
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Slot Type Tabs */}
                                                <div className="slot-tabs d-flex justify-content-between border rounded mt-3">
                                                    {["morning", "afternoon", "evening"].map((type) => (
                                                        <button
                                                            key={type}
                                                            className="flex-fill btn"
                                                            style={{
                                                                backgroundColor: slotType === type ? "#170645" : "#fff",
                                                                color: slotType === type ? "#fff" : "#000",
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
                                                {/* Time Slot Buttons */}
<div className="mt-3">
    {slotLoading ? (
        <div className="d-flex justify-content-center py-4">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    ) : !slots || slots.length === 0 ? (
        <div className="alert alert-light text-center py-3">
            <p className="mb-0">No slots available for this time period.</p>
        </div>
    ) : (
        <div className="d-flex flex-wrap g-2">
           {slots
  .filter((slot) => {
    if (!slot.time || !selectedDate) return false;

    const [timePart, meridian] = slot.time.split(" ");
    const [hourStr, minuteStr] = timePart.split(":");
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    // Convert to 24-hour format
    if (meridian.toLowerCase() === "pm" && hour !== 12) hour += 12;
    if (meridian.toLowerCase() === "am" && hour === 12) hour = 0;

    // Filter based on slotType
    if (slotType === "morning" && !(hour >= 0 && hour < 12)) return false;
    if (slotType === "afternoon" && !(hour >= 12 && hour < 17)) return false;
    if (slotType === "evening" && !(hour >= 17 && hour <= 23)) return false;

    return true;
  })
  .map((slot) => {
    const [timePart, meridian] = slot.time.split(" ");
    const [hourStr, minuteStr] = timePart.split(":");
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    if (meridian.toLowerCase() === "pm" && hour !== 12) hour += 12;
    if (meridian.toLowerCase() === "am" && hour === 12) hour = 0;

   const [day, month, year] = selectedDate.split("-").map(Number);

    const slotDateTime = new Date(year, month - 1, day, hour, minute);
    const now = new Date(Date.now() + 30 * 1000); 

   const isToday = now.toDateString() === slotDateTime.toDateString();

const isUnavailable =
  slot.isBooked === true || (isToday && slotDateTime <= now);
    const isSelected = selectedTime === slot.time;

    return (
      <button
        key={slot.time}
        className="btn rounded-3 border-0 text-grey my-1 ms-2"
        style={{
          backgroundColor: isUnavailable
            ? "#6c757d"
            : isSelected
            ? "#198754"
            : "#345ce9",
          color: "#fff",
          borderColor: isUnavailable
            ? "#6c757d"
            : isSelected
            ? "#198754"
            : "#170645",
          width: "113px"
        }}
        disabled={isUnavailable}
        onClick={() => {
          if (!isUnavailable) setSelectedTime(slot.time);
        }}
      >
        {slot.time}
      </button>
    );
  })}

        </div>
    )}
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
                                                <button onClick={() => {
                                                    if (!selectedTime) return alert("Please select a time slot");
                                                    setShowPopup(true)
                                                }} className="btn w-100 mt-4 rounded-3 btn-custom">Book an appointment</button>
                                            </div>
                                        </div>
                                        <div class="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabindex="0">
                                            <div className="mt-4">

                                                <div className="d-flex justify-content-between mt-3 align-items-center text-white p-2 rounded" style={{ backgroundColor: "#170645" }}>
                                                    <button className="btn btn-sm text-white">&lt;</button>
                                                    <div className="fw-bold">{formatMonthYear(doctorDetails?.slots?.date)}</div>
                                                    <button className="btn btn-sm text-white">&gt;</button>
                                                </div>

                                                {/* Date Scroll */}
                                                <div className="d-flex justify-content-between overflow-auto gap-2 mt-3 pb-2">
                                                    <div
                                                        key={""}
                                                        className="date-pill p-2 text-center rounded"
                                                        style={{
                                                            minWidth: "60px",
                                                            cursor: "pointer",
                                                            backgroundColor: "#170645",
                                                            color: "#fff",
                                                            border: "1px solid #ccc",
                                                        }}
                                                        onClick={() => setSelectedDate(formatDate(doctorDetails?.slots?.date))}
                                                    >
                                                        <div className="fw-bold">
                                                            {formatDayMonth(doctorDetails?.slots?.date)}

                                                        </div>
                                                        <div style={{ fontSize: "0.8rem" }}>{""}</div>
                                                    </div>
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
                                                    {doctorDetails?.slots?.slots
                                                        ?.filter((slot) => {

                                                            if (!slot.time) return <h2>No slots available!</h2>;

                                                            const [timePart, meridian] = slot.time.split(" "); // split "12:00 pm" into ["12:00", "pm"]
                                                            const [hourStr, minuteStr] = timePart.split(":");
                                                            let hour = parseInt(hourStr, 10);

                                                            if (meridian.toLowerCase() === "pm" && hour !== 12) {
                                                                hour += 12;
                                                            }
                                                            if (meridian.toLowerCase() === "am" && hour === 12) {
                                                                hour = 0;
                                                            }


                                                            // Morning: 6 AM – 12 PM
                                                            if (slotType === "morning") return hour >= 6 && hour < 12;
                                                            // Afternoon: 12 PM – 5 PM
                                                            if (slotType === "afternoon") return hour >= 12 && hour < 17;
                                                            // Evening: 5 PM – 9 PM
                                                            if (slotType === "evening") return hour >= 17 && hour < 21;

                                                            return true;
                                                        })
                                                        .map((slot) => {
                                                            const isUnavailable = slot.isBooked === true;
                                                            const isSelected = selectedTime === slot.time;
                                                            return (
                                                                <button
                                                                    key={slot.time}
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
                                                                    onClick={() => setSelectedTime(slot.time)}
                                                                >
                                                                    {slot.time}
                                                                </button>
                                                            );
                                                        })}
                                                </div>

                                                {/* Call Mode Selection */}
                                                <div className="mt-4">
                                                    <p className="mb-2 fw-semibold">Select Call Mode</p>
                                                    <div className="d-flex gap-2">
                                                        {["hospital"].map((mode) => (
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
                                                                Hospital
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                <button onClick={() => {
                                                    setShowPopup(true)
                                                }} className="btn w-100 mt-4 rounded-3 btn-custom">Book an appointment</button>
                                            </div>
                                        </div>

                                    </div>


                                </div>

                            </div>
                        </> : <>
                            <ContentLoader />
                        </>
                        }
                        {/* Month Navigation */}

                    </div>
                </div>
            </div>
            {showPopup && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "700px" }}>
                        <div className="modal-content">
                            <div className="modal-header d-flex flex-column align-items-center">
                                <img
                                    alt="logo"
                                    src="/images/logo/new_logo.png"
                                    className="mt-3 mb-2 logo"
                                    style={{ display: "block", margin: "0 auto", width : "10rem" }}
                                />
                                <h2 className="modal-title" style={{ color: "blue" }}>
                                    Booking Confirmation
                                </h2>
                            </div>
                            <div className="modal-body">
                                <div className="d-flex justify-content-between">
                                    {/* Academy Confirmation */}
                                    <div className="text-start">
                                        <div className="row">
                                            <div className="col-8"> <p className="fw-semibold m-0">
                                                <span>{doctorDetails?.clinic_name}</span> - Your booking has
                                                been confirmed!
                                                <p className="fw-semibold m-0">{doctorDetails?.address}</p>

                                            </p></div>
                                            <div className="col">
                                                {/* Date & Time Box */}
                                                <div
                                                    className="border-0 rounded p-3 text-center"
                                                    style={{
                                                        backgroundColor: "#F8F8F8",
                                                        fontSize: "1.2rem",
                                                        fontWeight: "bold",
                                                        color: "#2E3192",
                                                        minWidth: "120px",
                                                    }}
                                                >
                                                    {formatDayMonth(selectedDate)} <br />
                                                    <span className="small" style={{ fontSize: '15px', color: "#555" }}>
                                                        {formatMonthYear(selectedDate)}
                                                    </span>
                                                    <br />
                                                    <span className="small" style={{ fontSize: '15px', color: "#333" }}>
                                                        {selectedTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                    </div>


                                </div>
                            </div>
                            <div className="modal-footer justify-content-center">
                                <button onClick={handleBookAppointment} type="button" className="btn btn-custom px-1 rounded-2" disabled={loading}>
                                    {loading ? "Please wait..." : "Confirm"}
                                </button>
                                <button onClick={handleCancel} type="button" className="btn btn-secondary rounded-2">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showConfirmPopup && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content p-4">
                            {/* Header */}
                            <div className="modal-header d-flex flex-column align-items-center border-0">
                                <img
                                    alt="logo"
                                    src="/images/logo/new_logo.png"
                                    className="mt-3"
                                    style={{ width: "150px" }}
                                />
                                <h2 className="modal-title fw-bold mt-2" style={{ color: "#2E3192" }}>
                                    Booking Confirmation
                                </h2>
                            </div>

                            {/* Booking Details */}
                            <div className="modal-body">
                                {/* Academy Confirmation & Date Box */}
                                <div className="d-flex justify-content-between align-items-center">
                                    {/* Academy Confirmation */}
                                    <div className="text-start">
                                        <p className="fw-semibold m-0">
                                            <span>{doctorDetails?.academy_name}</span> - Your booking has
                                            been confirmed!
                                        </p>
                                        <p className="fw-semibold m-0">{doctorDetails?.address}</p>
                                    </div>

                                    {/* Date & Time Box */}
                                    <div
                                        className="border rounded p-3 text-center"
                                        style={{
                                            backgroundColor: "#F8F8F8",
                                            fontSize: "1.2rem",
                                            fontWeight: "bold",
                                            color: "#2E3192",
                                            minWidth: "120px",
                                        }}
                                    >
                                        {formatDayMonth(selectedDate)} <br />
                                        <span style={{ fontSize: "1rem", color: "#555" }}>
                                            {formatMonthYear(selectedDate)}
                                        </span>
                                        <br />
                                        <span style={{ fontSize: "1rem", color: "#333" }}>
                                            {selectedTime}
                                        </span>
                                    </div>
                                </div>

                                {/* Cab Information & Track Me Row */}
                                <div className="d-flex justify-content-between align-items-start mt-4">
                                    {/* Cab Information */}
                                    {/* <div className="text-start">
                    <h5 className="fw-bold">Cab Information</h5>
                    <p className="m-0"><strong>Driver Name:</strong> John</p>
                    <p className="m-0"><strong>Mob No:</strong> 9563482139</p>
                    <p className="m-0"><strong>Vehicle No:</strong> TN 38 SK 4527</p>
                    <p className="m-0"><strong>Vehicle Model:</strong> 2017 BMW 7-Series 730d Sedan</p>
                  </div> */}


                                    {/* Track Me (Map Image) */}
                                    {/* <div>
                    <h6 className="fw-bold text-end">Track me</h6>
                    <img
                      src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z29vZ2xlJTIwbWFwfGVufDB8fDB8fHww"
                      alt="Map"
                      className="rounded"
                      style={{ width: "200px", height: "120px", objectFit: "cover" }}
                    />
                  </div> */}
                                </div>
                            </div>

                            {/* Footer Buttons */}
                            {/* <div className="modal-footer justify-content-center border-0">
          <button
            onClick={handleBook}
            type="button"
            className="btn btn-primary px-3 rounded-2"
          >
            Confirm
          </button>
          <button
            onClick={handleCancel}
            type="button"
            className="btn btn-secondary px-3 rounded-2"
          >
            Cancel
          </button>
        </div> */}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Doctor_Profile;
