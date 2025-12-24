import React, { useEffect, useRef, useState } from "react";
import { Carousel } from "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure Bootstrap CSS is imported
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { book_slot, get_all_slots, get_available_slots, read_category_detail, setBookedDetails, setDetailedView } from "../../redux/super_admin/wellnessSlice.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
// import { Modal } from 'bootstrap';
import { get_slots_data_by_date } from "../../redux/student/wellnessSlice.js";
import { useTranslation } from "react-i18next";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Book_Now_Screen = () => {
    const [duration,setDuration]=useState([])
    const [loading,setLoading]=useState(false)
    const [selectedSlotId, setSelectedSlotId] = useState(null);
    const carouselRef = useRef(null);
const carouselInstance = useRef(null);
    const { t } = useTranslation();
    const [AcademyView, setAcademyView] = useState("");
    const { translations } = useSelector((state) => state.language);
    const { id } = useParams();
    const [isToggled, setIsToggled] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [activeDate, setActiveDate] = useState(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const location = useLocation()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const detailedAcademyView = location.state?.detailedAcademyView
    const vendor_id = location.state?.vendor_id || ""
    const academy_id = location.state?.academy_id || ""
    const subcategory_id = location.state?.subcategory_id || ""
    const category_id = location.state?.category_id
    const [slots, setSlots] = useState(null);
    const [bannerImages, setBannerImages] = useState([])
    const [selectedTimeSlotId, setSelectedTimeSlotId] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null)
    const locality_id = location.state?.locality_id
    
    // Get student_id from location state or auth context
    const { user } = useAuth()
    const student_id = location.state?.student_id || user?._id || ""; // Get student_id from location state or auth
    
    const { bookedDetails } = useSelector(state => state.wellness)
    // Function to toggle the sidebar
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    // slots
    useEffect(() => {
        const getAllSlots = async () => {
            const formData = new FormData()
            formData.append("vendor_id", vendor_id)
            // formData.append("category_id", category_id)
            formData.append('subcategory_id', subcategory_id)
            formData.append("academy_id", academy_id || null)
            formData.append("student_id", student_id) // Add student_id to slots API call
            const response = await dispatch(get_slots_data_by_date(formData))
            setSlots(response.payload?.data)
            setBannerImages(response.payload?.banner_images || [])

        }
        getAllSlots()
    }, [subcategory_id, vendor_id, student_id]) // Add student_id to dependencies


const fetchDetailView = async () => {
  if (!vendor_id || !category_id) return;
  try {
    setLoading(true); // start loader
    const formData = new FormData();
    formData.append("vendor_id", vendor_id);
    formData.append("category_id", category_id);
    formData.append("subcategory_id", subcategory_id);
    formData.append("academy_id", academy_id);
    formData.append("student_id", student_id); // Add student_id to detail view API call

    const response = await dispatch(read_category_detail(formData));
    console.log("response", response.payload?.data);
    setAcademyView(response.payload.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false); // stop loader
  }
};

    useEffect(() => {
        fetchDetailView();

    }, [vendor_id, category_id, dispatch, user, student_id]); // Add student_id to dependencies

    console.log("AcademyView", bannerImages)

    // Function to update the month and year display

    const currentMonth = new Date().getMonth(); // Get current month index (0-based)
    const currentYear = new Date().getFullYear();

    const updateMonthDisplay = () => {
        const istString = currentDate.toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            month: "long",
            year: "numeric"
        });

        console.log("Current Date (IST):", istString);
        return istString;
    };


    // Function to generate scrollable dates
    const generateScrollableDates = () => {
        const dates = [];
        const availableDateStrings = slots?.map(item => item.date) || [];

        const formatDate = (date) => {
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}-${month}-${year}`;
        };

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i); // add i days
            const formattedDate = formatDate(date);
            const isAvailable = availableDateStrings.includes(formattedDate);

            dates.push(
                <div
                    key={i}
                    className={`date-item ${activeDate === date.toDateString() ? "active" : ""}`}
                    onClick={() => {
                        if (isAvailable) {
                            setActiveDate(date.toDateString());
                            setSelectedDate(formattedDate);
                        }
                    }}
                    style={{
                        pointerEvents: isAvailable ? "auto" : "none",
                        opacity: isAvailable ? 1 : 0.5,
                        cursor: isAvailable ? "pointer" : "not-allowed"
                    }}
                >
                    {date.toLocaleString("default", { month: "short" })} {date.getDate()}
                </div>
            );
        }

        return dates;
    };



    // Function to generate time options for dropdowns
    const generateTimeOptions = () => {
        const times = [];
        for (let hour = 0; hour < 24; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
                times.push(<option key={time} value={time}>{time}</option>);
            }
        }
        return times;
    };

    // Handle month navigation
    const handlePrevMonth = () => {
        if (currentDate.getMonth() > currentMonth || currentDate.getFullYear() > currentYear) {
            setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
            setActiveDate(null);
        }
    };

    const handleNextMonth = () => {
        if (currentDate.getMonth() < currentMonth + 2 || currentDate.getFullYear() > currentYear) {
            setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
            setActiveDate(null);
        }
    };

    useEffect(() => {
    }, [currentDate, activeDate]);


    // timings



    const [activeSlots, setActiveSlots] = useState([]);
    const [holdSlots, setHoldSlots] = useState([]);

    const handleBookNow = async () => {
        if (!student_id || !user.student_mobile_number || !academy_id || !selectedDate || !selectedTime) {
            // Show modal
            const modalElement = document.getElementById("BookingModal");
            if (modalElement) {
                const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalElement);
                modalInstance.show();
            }

            return; // Exit early if any required data is missing
        }

        // All fields are valid, proceed with booking
        const dataToBook = {
            user_id: student_id, // Use student_id instead of user._id
            user_phone_number: user.student_mobile_number,
            academy_id: academy_id,
            booking_date: selectedDate,
            slot_time: selectedTime,
            status: 1,
            payment_status: 1,
            locality_id: locality_id,
            category_id: subcategory_id,
            slot_id: selectedSlotId, 
            student_id: student_id, // Add student_id explicitly
        };

        dispatch(setBookedDetails(dataToBook));

        navigate("/wellness_sports/game/detail/payment", {
            state: {
                bookedDetails: dataToBook,
                detailedAcademyView,
                locality_id,
                academy_id,
                vendor_id,
                subcategory_id,
                slot_id: selectedSlotId, 
                AcademyView,
                time: selectedTime,
                duration: duration,
                student_id: student_id, // Pass student_id to next page
            },
        });
    };

  

    useEffect(() => {
        if (translations) {
            setTimeout(() => {
                document.querySelectorAll("[data-translate]").forEach((element) => {
                    const originalText =
                        element.getAttribute("data-original") || element.innerText.trim();
                    const translationsArray = Array.isArray(translations)
                        ? translations
                        : Object.values(translations || {});
                    const translationEntry = translationsArray.find(
                        (t) =>
                            t.original.trim().toLowerCase() ===
                            originalText.trim().toLowerCase()
                    );
                    if (translationEntry) {
                        element.innerText = translationEntry.translated;
                    }
                });
            }, 50);
        }
    }, [translations]);


useEffect(() => {
  if (bannerImages?.length > 0 && carouselRef.current) {
    // Destroy old instance
    if (carouselInstance.current) {
      carouselInstance.current.dispose();
    }

    // Ensure first item is active
    const firstItem = carouselRef.current.querySelector(".carousel-item");
    if (firstItem && !firstItem.classList.contains("active")) {
      firstItem.classList.add("active");
    }

    // ✅ Create a new carousel instance with auto slide
    carouselInstance.current = new Carousel(carouselRef.current, {
      interval: 3000,
      ride: "carousel",
      pause: false, // keep running even if hovered
      wrap: true,   // loop infinitely
    });
  }
}, [bannerImages]);



    return (
        <>

            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-4">
                            <div className="mt-4">
                                {/* <strong style={{ color: "#170645", fontSize: "24px" }}>Indoor Games</strong> */}
                                <div onClick={() => window.history.back()} className="text-decoration-none fw-semibold" style={{ color: '#170645', fontSize: '13px', cursor: 'pointer' }}><i className="fa-solid fa-arrow-left me-2"></i>
                                    <span data-translate data-original="Back">Back</span> </div>
                            </div>

                            <div className="row">
                                <div className="col">
                                   <div 
  id="autoSlider" 
  ref={carouselRef} 
  className="carousel slide mt-3"
>

                                        {/* Carousel Indicators */}
                                        {bannerImages && bannerImages.length > 0 && (
                                            <div className="carousel-indicators">
                                                {bannerImages.map((_, index) => (
                                                    <button
                                                        key={index}
                                                        type="button"
                                                        data-bs-target="#autoSlider"
                                                        data-bs-slide-to={index}
                                                        className={index === 0 ? "active" : ""}
                                                        aria-current={index === 0 ? "true" : undefined}
                                                        aria-label={`Slide ${index + 1}`}
                                                    ></button>
                                                ))}
                                            </div>
                                        )}
                                        

                                        {/* Carousel Inner */}
                                        <div className="carousel-inner">
                                            {
                                                bannerImages?.map((image, index) => (
                                                    <div
                                                        className={`carousel-item ${index === 0 ? "active" : ""}`}
                                                        key={index}
                                                    >
                                                        <img
                                                            src={image || "/assets/images/wellness/screen_2/carrom_slider.png"}
                                                            alt={`Slide ${index + 1}`}
                                                            className="d-block w-100"
                                                        />
                                                    </div>
                                                ))
                                            }
                                        </div>

                                        {/* Carousel Controls */}
                                        <button
                                            className="carousel-control-prev"
                                            type="button"
                                            data-bs-target="#autoSlider"
                                            data-bs-slide="prev"
                                        >
                                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                            <span className="visually-hidden">Previous</span>
                                        </button>
                                        <button
                                            className="carousel-control-next"
                                            type="button"
                                            data-bs-target="#autoSlider"
                                            data-bs-slide="next"
                                        >
                                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                            <span className="visually-hidden">Next</span>
                                        </button>
                                    </div>


                                    <div className="mt-3">
                                        <div className="d-flex flex-column mt-3 fw-semibold small">
                                            <div className="d-flex align-items-center">
                                                <i className="fas fa-map-marker-alt me-2"></i>
                                                <span data-translate data-original={AcademyView?.address_original}>
                                                    {AcademyView?.address}
                                                </span>
                                            </div>
                                            <div className="ms-4"> {/* Margin to align with text above */}
                                                <span>
                                                    {AcademyView?.locality_name ?? ""} - {AcademyView?.pincode ?? ""}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="row mt-5 mb-5 align-items-center">
                                <div className="col-6">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <button disabled className="btn btn-outline-secondary">&lt;</button>
                                        <p className="fw-semibold mb-0">{updateMonthDisplay()}</p>
                                        <button disabled className="btn btn-outline-secondary">&gt;</button>
                                    </div>

                                    {/* Scrollable Dates */}
                                    <div className="scrollable-dates">
                                        {generateScrollableDates()}
                                    </div>

                                    {/* Custom Date Picker */}
                                    {/* <div className="date-picker">
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        placeholder="Start Date"
                                    />
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        placeholder="End Date"
                                    />
                                </div> */}

                                    {/* Timing Dropdowns */}
                                    {/* <div className="timing-dropdowns">
                                    <select
                                        className="form-select"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    >
                                        <option value="">Start Time</option>
                                        {generateTimeOptions()}
                                    </select>
                                    <select
                                        className="form-select"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    >
                                        <option value="">End Time</option>
                                        {generateTimeOptions()}
                                    </select>
                                </div> */}
                                </div>

                                <div className="col-xl-6 col-lg-5 col-md-5">


                                    {/* Available slots */}
                                    <div className="card p-3 shadow border-0">
                                        <div className="d-flex justify-content-between">
                                            <p className="fw-semibold"><span data-translate data-original="Available">Available</span></p>
                                            <div className="d-flex">
                                                <span className="ms-3 text-primary small fw-semibold" style={{ backgroundColor: "transparent" }}><span className="dot-1"></span><span data-translate data-original="Available">Available</span></span>
                                                <span className="ms-3 text-success small fw-semibold" style={{ backgroundColor: "transparent" }}><span className="dot-2"></span><span data-translate data-original="Selected">Selected</span></span>
                                                <span className="ms-3 text-secondary small fw-semibold" style={{ backgroundColor: "transparent" }}><span className="dot-3"></span><span data-translate data-original="Unavailable">Unavailable</span></span>

                                            </div>
                                        </div>
                                        <div className="row gx-3 gy-3">
                                            {selectedDate != null ? (() => {
                                                const selectedSlotObj = slots?.find(item => item.date === selectedDate);
                                                const slotList = selectedSlotObj?.slots || [];

                                                return slotList.length > 0 ? slotList.map((slotObj, index) => {
                                                    const slot = slotObj.slot;
                                                    const status = slotObj.slot_status;

                                                    const isSlotBooked = status === "2";

                                                    const today = new Date();
                                                    const [day, month, year] = selectedDate.split('-');
                                                    const selected = new Date(`${year}-${month}-${day}`);
                                                    selected.setHours(0, 0, 0, 0);
                                                    const isToday = today.toDateString() === selected.toDateString();

                                                    let isPast = false;

                                                    if (isToday) {
                                                        const startTimeStr = slot.split('-')[0].trim().toLowerCase(); // e.g. "6.00 am"
                                                        const parsedTime = new Date();
                                                        const [time, modifier] = startTimeStr.split(' ');
                                                        let [hours, minutes] = time.split(':').map(Number);

                                                        if (modifier === 'pm' && hours !== 12) hours += 12;
                                                        if (modifier === 'am' && hours === 12) hours = 0;

                                                        parsedTime.setHours(hours, minutes, 0, 0);

                                                        if (parsedTime < today) {
                                                            isPast = true;
                                                        }
                                                    }

                                                    const isUnavailable = isSlotBooked || isPast;
                                                    const isSelected = selectedTime === slot;

                                                    let buttonClass = "btn btn-primary";

                                                    if (isUnavailable) {
                                                        buttonClass = "btn btn-secondary";
                                                    } else if (isSelected) {
                                                        buttonClass = "btn btn-success";
                                                    }

                                                    return (
                                                        <div className="col-6 col-md-3" key={index}>
                                                            <button
                                                                className={`btn rounded-2 ${buttonClass}`}
                                                                style={{ padding: "10px 6px", fontSize: '10px' }}
                                                                disabled={isUnavailable}
                                                                onClick={() => {
                                                                    if (!isUnavailable) {
                                                                        setSelectedTime(slot);
                                                                        setSelectedSlotId(slotObj.slot_id); 
                                                                        setDuration(slotObj.duration);
                                                                    }
                                                                }}
                                                            >
                                                                {slot}
                                                            </button>
                                                        </div>
                                                    );
                                                }) : <p className="fw-semibold">No slots available for this date.</p>;
                                            })() : (
                                                <p className="fw-semibold small"><span data-translate data-original="Select Date">Select Date</span></p>
                                            )}





                                        </div>

                                    </div>



                                </div>
                                   
                                <div className="col-md-6 btn-custom py-2 rounded-2 mt-4 d-flex justify-content-center" style={{ fontSize: '13px', cursor: 'pointer' }} onClick={() => handleBookNow()}>
                                    <span data-translate data-original="Book Now">Book Now</span>
                                </div>

                                {/* Available slots */}

                                <div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <style>
                    {`
                .dot-1 {
                    height: 8px;
                    width: 8px;
                background-color: #0d6efd;
                    border-radius: 50%;
                    display: inline-block;
                    margin-right: 4px;
                    }
                .dot-2 {
                    height: 8px;
                    width: 8px;
                background-color: #198754;
                    border-radius: 50%;
                    display: inline-block;
                    margin-right: 4px;
                    }
                .dot-3 {
                    height: 8px;
                    width: 8px;
                background-color: #6c757d;
                    border-radius: 50%;
                    display: inline-block;
                    margin-right: 4px;
                    }
                .date-item.disabled {
                    background-color: #ccc;
                    color: #666;
                    }
                `}
                </style>
            </div>

            {/* Modal */}
            <div
                className="modal fade"
                id="BookingModal"
                tabIndex="-1"
                aria-labelledby="bookingDetailsModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        {/* <div className="border-0 px-4 pt-4">
                        <div className="text-center mb-1">
                            <img src="/images/warning_icon.png" alt="Warning" style={{ width: "80px" }} />
                        </div>
                    </div> */}
                        <div className="modal-body text-center small">
                            <p>
                                <strong data-translate>Please fill all the required booking details!</strong>
                            </p>
                            <p className="mb-1 text-muted" data-translate>
                                Ensure you've selected your club, date, and time slot before proceeding.
                            </p>
                        </div>
                        <div className="modal-footer border-0 d-flex justify-content-around">
                            {/* <button
                            type="button"
                            className="btn btn-light border-0 px-5"
                            data-bs-dismiss="modal"
                        >
                            <span data-translate>Go Back</span>
                        </button> */}
                            <button
                                className="btn"
                                style={{ backgroundColor: "#170645", color: "#fff" }}
                                data-bs-dismiss="modal"
                            >
                                <span >{t('wellness_sports.ok')}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
};

export default Book_Now_Screen;