import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import {
  create_ticket,
  get_doctor_list,
  get_speciality,
} from "../../redux/super_admin/doctorOnSlice.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { city_list, show_credit_point } from "../../api_services/apiService.js";
import { wellness_get_area } from "../../api_services/super_admin/apiService.js";
import { Link, useNavigate } from "react-router-dom";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';
import { color } from "framer-motion";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { consultationSchema } from "../../utils/consultationSchema.js";
import { useAuth } from "../../hooks/AuthContext.jsx";



const Doctor_On_Call = () => {
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );
  const { user } = useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const [specialities, setSpecialities] = useState(null);
  const { error, loading } = useSelector((state) => state.doctorOnCall);
  const dispatch = useDispatch();
  const [locationModal, setLocationModal] = useState(false);
  const [currentArea, setCurrentArea] = useState(null);
  const [cities, setCities] = useState(null);
  const [city, setCity] = useState(null);
  const [cityName, setCityName] = useState("");
  const [area, setArea] = useState([]);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [speciality, setSpeciality] = useState(null);
  const [doctorDetails, setDoctorDetails] = useState(null);
  const [slotDetails, setSlotDetails] = useState(null);
  const [freeCredit, setFreeCredit] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const { ticket_loading } = useSelector((state) => state.doctorOnCall);


  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    illness: '',
    note: ''
  });

  const initialValues = {
    name: user?.name,
    email: user?.email,
    phone: '',
    date: null,
    time: null,
    illness: '',
    note: '',
    speciality: ''
  };

  const navigate = useNavigate();

  useEffect(() => {
    const get_specialities = async () => {
      try {
        const response = await dispatch(get_speciality());
        if (get_speciality.fulfilled.match(response)) {
          setSpecialities(response.payload?.getAllspeciality);
        }
      } catch (error) {
        console.error("Error fetching specialities:", error);
        toastError("Failed to fetch specialities");
      }
    };
    get_specialities();
  }, [dispatch]);

  useEffect(() => {
    const fetchFreeCredit = async () => {
      try {
        const response = await show_credit_point();
        setFreeCredit(response.data?.creditPoints);
      } catch (error) {
        console.error("Error fetching credit points:", error);
      }
    };
    fetchFreeCredit();
  }, []);

  const fetchLocations = async () => {
    try {
      const formData = new FormData();
      formData.append("state_id", "35");
      const cities = await city_list(formData);
      setCities(cities.data);
    } catch (error) {
      console.error("Error fetching cities:", error);
      toastError("Failed to fetch cities");
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const getArea = async () => {
    try {
      const formData = new FormData();
      formData.append("city_id", city);
      const response = await wellness_get_area(formData);
      setArea(response.data.data);
    } catch (error) {
      console.error("Error fetching areas:", error);
      toastError("Failed to fetch areas");
    }
  };

  useEffect(() => {
    if (city) {
      getArea();
    }
  }, [city]);

  const handleClose = () => {
    setCity(null);
    setCurrentArea(null);
    setLocationModal(false);
  };

  const handleSubmit = () => {
    if (!city || !currentArea) {
      toastError("Please select both city and area");
      return;
    }
    setLocationModal(false);
  };

  const fetchDoctorsList = async () => {
    try {
      if (!currentArea || !date || !speciality) {
        toastError("Please select all the fields");
        return;
      }

      const formData = new FormData();
      formData.append("location", currentArea);
      formData.append("date", date);
      formData.append("speciality", speciality);

      const response = await dispatch(get_doctor_list(formData));

      if (get_doctor_list.fulfilled.match(response)) {
        const { doctorDetails = [], slotDetails = [] } = response.payload || {};
        setDoctorDetails(doctorDetails);

        navigate("/doctor-on-call/doctor-list", {
          state: { doctorDetails },
        });
      } else {
        toastError("Failed to fetch doctor list. Please try again.");
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
      toastError("Something went wrong. Please try again later.");
    }
  };

  const handleFormSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const indianDate = values.date.toLocaleDateString('en-GB', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).replace(/\//g, '-');

      const indianTime = values.time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
      });


      const submissionData = new FormData();
      submissionData.append('name', values.name);
      submissionData.append('email', values.email);
      submissionData.append('phone_number', values.phone);
      submissionData.append('date', indianDate);
      submissionData.append('time', indianTime);
      submissionData.append('illness', values.illness);
      submissionData.append('note', values.note);
      submissionData.append('specialityId', values.speciality);
      if (currentArea) {
        submissionData.append('location', currentArea);
      }

      const response = await dispatch(create_ticket(submissionData));

      if (!create_ticket.fulfilled.match(response)) {
        toastError('Failed to submit form');
        return;
      }

      toastSuccess('Form submitted successfully!');
      resetForm();
    } catch (error) {
      toastError(error.message || 'Submission failed');
    } finally {
      setSubmitting(false); // only needed for Formik
    }
  };


  // const handleFormSubmit = async (e) => {
  //   e.preventDefault();

  //   // Validate form data
  //   if (!formData.name || !formData.email || !formData.phone || !date || !time || !speciality) {
  //     toastError("Please fill all required fields");
  //     return;
  //   }

  //   try {

  //     const indianDate = date.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // → "2025-05-30"

  //     // Format time in HH:mm (24hr) for India (IST)
  //     const indianTime = time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }); // → "21:30"


  //     // Format the data for API submission
  //     const submissionData = new FormData();
  //     submissionData.append("name", formData.name);
  //     submissionData.append("email", formData.email);
  //     submissionData.append("phone_number", formData.phone);
  //     submissionData.append("date", indianDate);
  //     submissionData.append("time", indianTime);
  //     submissionData.append("illness", formData.illness);
  //     submissionData.append("note", formData.note);
  //     submissionData.append("specialityId", speciality);

  //     // Add location data if available
  //     if (currentArea) {
  //       submissionData.append("location", currentArea);
  //     }
  //     console.log("submissionData", date, time)

  //     // Here you would call your API to submit the consultation form
  //     // const response = await submit_consultation_form(submissionData);
  //     const response = await dispatch(create_ticket(submissionData));

  //     if (!create_ticket.fulfilled.match(response)) {
  //       toastError("Failed to submit form. Please try again.");
  //       return;
  //     }

  //     // For now, just show success message
  //     toastSuccess("Form submitted successfully!");

  //     // Reset form
  //     setFormData({
  //       name: '',
  //       email: '',
  //       phone: '',
  //       illness: '',
  //       note: ''
  //     });
  //     setDate(null);
  //     setTime(null);
  //     setSpeciality(null);

  //   } catch (error) {
  //     console.error("Error submitting form:", error);
  //     toastError(error.message || "Failed to submit form. Please try again.");
  //   }
  // };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const openLocationModal = () => {
    setLocationModal(true);
  };

  const doctors = [
    {
      img: "doctor_1.png",
      title: "24/7",
      description:
        <span data-translate data-original="Get help anytime, day or night">Get help anytime, day or night</span>,
      description1:
        <span data-translate data-original="Doctors are always available">Doctors are always available</span>,
      bgClass: "doctor_card_1",
      style: { width: "max-content" },
    },
    {
      img: "doctor_2.png",
      title: <span data-translate data-original="EMERGENCY">EMERGENCY</span>,
      description:
        <span data-translate data-original="Expert care when you need it most">Expert care when you need it most</span>,
      description1:
        <span data-translate data-original="Immediate assistance for urgent concerns">Immediate assistance for urgent concerns</span>,
      bgClass: "doctor_card_2",
    },
    {
      img: "doctor_3.png",
      title: <span data-translate data-original="CONSULTING">CONSULTING</span>,
      description:
        <span data-translate data-original="Trusted doctors provide online advice">Trusted doctors provide online advice</span>,
      description1:
        <span data-translate data-original="Personalized solutions for your health">Personalized solutions for your health</span>,
      bgClass: "doctor_card_3",
      style: { width: "max-content" },
    },
  ];

  const doctors_1 = [
    {
      img: "doctor_4.png",
      title: <span data-translate data-original="Find the Doctor Right Away">Find the Doctor Right Away</span>,
      description:
        <span data-translate data-original="Book a call with doctors always available. Get quick solutions and expert care online immediately">Book a call with doctors always available. Get quick solutions and expert care online immediately</span>,
      bgClass: "doctor_card_4",
    },
  ];

  const styles = {
    container: {
      maxWidth: '100%',
      margin: '0 auto',
      padding: '20px',
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 0 12px rgba(0,0,0,0.08)',
      fontFamily: 'sans-serif'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    },
    title: {
      marginBottom: '10px',
      fontWeight: '600'
    },
    label: {
      fontSize: '13px',
      color: '#000',
      marginBottom: '4px'
    },
    input: {
      border: '1px solid #070759',
      borderRadius: '6px',
      padding: '8px 10px',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      fontSize: '14px',
      color: '#757575'
    },
    inputGroup: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      width: '100%'
    },
    customInput: {
      width: '100%',
      padding: '12px 40px 12px 12px',
      border: '1px solid #070759',
      borderRadius: '10px',
      fontSize: '14px',
      lineHeight: '1.5',
      outline: 'none',
      boxSizing: 'border-box'
    },
    iconRight: {
      position: 'absolute',
      right: '14px',
      color: '#888',
      fontSize: '18px',
      pointerEvents: 'none',
      zIndex: 10
    },
    textarea: {
      border: '1px solid #070759',
      color: '#757575',
      fontSize: '14px',
      borderRadius: '6px',
      padding: '10px',
      resize: 'none',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box'
    },
    button: {
      backgroundColor: '#0d0c53',
      color: '#fff',
      padding: '10px',
      border: 'none',
      borderRadius: '6px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  };

  // Custom DatePicker Input Component
  const CustomDateInput = React.forwardRef(({ value, onClick, placeholder }, ref) => (
    <input
      className="custom-date-input"
      onClick={onClick}
      ref={ref}
      value={value}
      placeholder={placeholder}
      readOnly
      style={styles.customInput}
    />
  ));


  useEffect(() => {
    if (translations) {
      // Delay execution slightly to let React finish rendering
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText = element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations]);

  return (
    <>
      {/* Internal CSS Styles */}
      <style jsx>{`
        .custom-date-input {
          width: 100% !important;
          padding: 12px 40px 12px 12px !important;
          border: 1px solid #070759 !important;
          border-radius: 10px !important;
          font-size: 14px !important;
          line-height: 1.5 !important;
          outline: none !important;
          box-sizing: border-box !important;
          cursor: pointer !important;
          background-color: white !important;
        }
        
        .custom-date-input:focus {
          border-color: #070759 !important;
        }
        
        .date-picker-wrapper {
          position: relative;
          width: 100%;
        }
        
        .date-picker-wrapper .react-datepicker-wrapper {
          width: 100% !important;
        }
        
        .date-picker-wrapper .react-datepicker__input-container {
          width: 100% !important;
        }
        
        .date-picker-wrapper .react-datepicker__input-container input {
          width: 100% !important;
        }
        
        .react-datepicker-popper {
          z-index: 9999 !important;
        }
        
        .react-datepicker {
          border: 1px solid #070759 !important;
          border-radius: 8px !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
        }
        
        .react-datepicker__header {
          background-color: #070759 !important;
          border-bottom: 1px solid #070759 !important;
        }
        
        .react- picker__current-month,
        .react-datepicker__day-name {
          color: white !important;
        }
        
        .react-datepicker__day--selected {
          background-color: #070759 !important;
          color: white !important;
        }
        
        .react-datepicker__day:hover {
          background-color: #070759 !important;
          color: white !important;
        }
        
        .react-datepicker__time-container .react-datepicker__time {
          background: white !important;
        }
        
        .react-datepicker__time-container .react-datepicker__time .react-datepicker__time-box {
          width: 85px !important;
        }
        
        .react-datepicker__time-list-item--selected {
          background-color: #070759 !important;
          color: white !important;
        }
        
        .react-datepicker__time-list-item:hover {
          background-color: #070759 !important;
          color: white !important;
        }

        /* Responsive Styles */
        @media (max-width: 576px) {
          .btn-responsive {
            font-size: 12px !important;
            padding: 6px 12px !important;
          }
          
          .fs-5 {
            font-size: 1.1rem !important;
          }
          
          .form-container {
            padding: 15px !important;
          }
          
          .card-title-responsive {
            font-size: 1rem !important;
          }
          
          .card-description-responsive {
            font-size: 0.85rem !important;
          }
        }

        @media (max-width: 768px) {
          .modal-dialog {
            margin: 1rem !important;
          }
          
          .modal-select-responsive {
            margin-bottom: 15px !important;
          }
        }
      `}</style>

      <div className="doctor-on-call">
        <div className="dashboard">
          <Navbar toggleSidebar={toggleSidebar} />
          <div id="wrapper" className={isToggled ? "toggled" : ""}>
            <Sidebar isToggled={isToggled} />
            <div id="page-content-wrapper">
              <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                {/* Header Section - Responsive */}
                <div className="mt-4 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3 gap-md-0">
                  <p className="text-black fw-semibold fs-5 mb-0">
                    <span data-translate data-original="Doctor On Call">Doctor On Call</span>
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <Link
                      to="/doctor-on-call/history"
                      className="btn btn-responsive text-white border-0 px-3 py-2"
                      style={{
                        fontSize: "14px",
                        background: "rgb(216,81,1)",
                        background:
                          "linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)",
                      }}
                    >
                      <i className="fa-regular fa-clock me-1"></i><span data-translate data-original="History">History</span>
                    </Link>
                    {/* <a
                      href=""
                      className="btn btn-responsive text-white border-0 px-3 py-2"
                      style={{
                        fontSize: "14px",
                        background: " rgb(70,2,255)",
                        background:
                          " linear-gradient(180deg, rgba(70,2,255,1) 35%, rgba(117,66,255,1) 100%)",
                      }}
                    >
                      <span className="bg-warning p-1 rounded-5 me-1">
                        <i
                          className="fa-solid fa-star"
                          style={{ color: "rgba(70,2,255,1)" }}
                        ></i>
                      </span>
                      <span className="d-none d-sm-inline"><span data-translate data-original="Free Credits :">Free Credits :</span> </span>
                      <span className="d-sm-none">Credits : </span>
                      <span className="fw-semibold">{freeCredit || 0}</span>
                    </a> */}

                    {/* <a
                      className="btn btn-responsive text-white border-0 px-3 py-2"
                      style={{
                        fontSize: "14px",
                        cursor: "default",
                        background:
                          "linear-gradient(180deg, rgba(70,2,255,1) 35%, rgba(117,66,255,1) 100%)",
                      }}
                    >
                      <span className="bg-warning p-1 rounded-5 me-1">
                        <i
                          className="fa-solid fa-star"
                          style={{ color: "rgba(70,2,255,1)" }}
                        ></i>
                      </span>
                      <span className="d-none d-sm-inline">
                        <span data-translate data-original="Free Credits :">Free Credits :</span>
                      </span>
                      <span className="d-sm-none">Credits : </span>
                      <span className="fw-semibold">{freeCredit || 0}</span>
                    </a> */}

                  </div>
                </div>

                {/* Doctor Cards Section - Responsive */}
                <div className="mt-2">
                  <div className="row g-3">
                    {doctors.map((doctor, index) => (
                      <div key={index} className="col-12 col-md-6 col-lg-6 col-xl-4">
                        <div
                          className={`card ${doctor.bgClass} px-3 pt-2 border-0 rounded-4 d-flex align-items-center h-100`}
                        >
                          <div className="row w-100 align-items-center">
                            <div className="col-7 col-sm-6 text-white">
                              <h5 className="fw-bold card-title-responsive">{doctor.title}</h5>
                              <p className="mb-0 small card-description-responsive">{doctor.description}</p>
                              <p className="mb-0 small card-description-responsive">{doctor.description1}</p>
                            </div>
                            <div className="col-5 col-sm-6 text-end">
                              <img
                                src={`/assets/images/on_call/${doctor.img}`}
                                alt={doctor.title}
                                className="img-fluid"
                                style={{
                                  maxWidth: "130px",
                                  height: "160px",
                                  objectFit: "contain",
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>




                {/* Main Content Section - Responsive */}
                <div className="card border-0 bg-light mt-3 p-3 rounded-4">
                  <div className="row">
                    {/* Left Content - Responsive */}
                    <div className="col-12 col-lg-6 col-xl-7 mb-4 mb-lg-0">
                      <p className="fw-bold fs-5" style={{ color: "#070759" }}>
                        <span data-translate data-original="Find a Doctor">Find a Doctor</span></p>
                      <p className="text-muted mb-0 small">
                        <span data-translate data-original="Have any health issues? Skillorea's Doctor On Call connects you with expert medical help fast. You
                        can easily book a call with our doctors right through the app. Our doctors are always available to
                        provide quick solutions for your concerns. Get the help you need fast and efficiently, ensuring timely
                        support for your well-being."> Have any health issues? Skillorea's Doctor On Call connects you with expert medical help fast. You
                          can easily book a call with our doctors right through the app. Our doctors are always available to
                          provide quick solutions for your concerns. Get the help you need fast and efficiently, ensuring timely
                          support for your well-being.
                        </span>
                      </p>
                      <ul className="my-3">
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Doctors are available 24/7. They can answer all your questions.">  Doctors are available 24/7. They can answer all your questions.   </span>                     </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Get quick solutions for your medical issues. Face any concern with confidence"> Get quick solutions for your medical issues. Face any concern with confidence       </span>                 </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Expert dieticians are also available for consultation. They can help with your nutrition needs.">Expert dieticians are also available for consultation. They can help with your nutrition needs.</span>
                        </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Easily book your online call with a professional. Choose a time that works best for you"> Easily book your online call with a professional. Choose a time that works best for you  </span>                      </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Find the right doctor for your specific needs. Our search helps you connect quickly."> Find the right doctor for your specific needs. Our search helps you connect quickly.</span>
                        </li>

                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Consult from your home. No travel is needed for your appointment">Consult from your home. No travel is needed for your appointment </span>                        </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Your privacy is ensured. All conversations are confidential">Your privacy is ensured. All conversations are confidential  </span>                       </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Receive clear medical advice. Understand your next steps clearly">Receive clear medical advice. Understand your next steps clearly</span>                         </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Access a wide range of medical specialties. Get the expertise you need">Access a wide range of medical specialties. Get the expertise you need</span>                        </li>
                        <li className="small text-muted lh-base mb-2">
                          <i className="fa-solid fa-circle me-1" style={{ fontSize: "5px", marginBottom: '2px' }}></i>
                          <span data-translate data-original="Consult top doctors for any issue. Receive expert care every time">Consult top doctors for any issue. Receive expert care every time</span>                      </li>
                      </ul>


                      <div className="mt-4">
                        {doctors_1.map((doctor, index) => (
                          <div key={index}>
                            <div
                              className={`card ${doctor.bgClass} px-3 pt-2 border-0 rounded-4 d-flex align-items-center`}
                            >
                              <div className="row w-100">
                                <div className="col-12 col-md-6 col-lg-12 col-xl-5 text-white mt-4 px-4 px-md-1">
                                  <p className="fw-bold">{doctor.title}</p>
                                  <p className="mb-0 small">{doctor.description}</p>
                                </div>
                                <div className="col-12 col-md-6 col-lg-12 col-xl-7 text-center text-sm-end pt-3 pt-md-2">
                                  {/* <img+
                                    src={`/assets/images/on_call/${doctor.img}`}
                                    alt={doctor.title}
                                    className="img-fluid"
                                   
                                  /> */}
                                  <img
                                    src={`/assets/images/on_call/${doctor.img}`}
                                    alt={doctor.title}
                                    className="img-fluid"
                                    style={{
                                      width: '350px'
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Form Section - Responsive */}
                    <div className="col-12 col-lg-6 col-xl-5">
                      <div style={styles.container} className="form-container">
                        <Formik
                          initialValues={initialValues}
                          validationSchema={consultationSchema}
                          onSubmit={handleFormSubmit}
                          enableReinitialize={true}
                        >
                          {({ values, setFieldValue, isSubmitting }) => (
                            <Form style={styles.form}>
                              <h5 style={styles.title}><span data-translate data-original="Consulting Form">Consulting Form</span></h5>

                              {/* <label style={styles.label} className="fw-semibold">Name <span className="fw-bold text-danger fs-6">*</span></label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                style={styles.input}
                                required
                              />

                              <label style={styles.label} className="fw-semibold">E-mail Address <span className="fw-bold text-danger fs-6">*</span></label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                style={styles.input}
                                required
                              />

                              <label style={styles.label} className="fw-semibold">Phone Number <span className="fw-bold text-danger fs-6">*</span></label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                style={styles.input}
                                required
                              />

                              <label style={styles.label} className="fw-semibold">Date <span className="fw-bold text-danger fs-6">*</span></label>
                              <div style={styles.inputGroup} className="date-picker-wrapper">
                                <DatePicker
                                  selected={date}
                                  onChange={(date) => setDate(date)}
                                  placeholderText="Select date"
                                  minDate={new Date()}
                                  dateFormat="dd/MM/yyyy"
                                  customInput={<CustomDateInput />}
                                  popperClassName="react-datepicker-popper"
                                  required
                                />
                                <FaCalendarAlt style={styles.iconRight} />
                              </div>

                              <label style={styles.label} className="fw-semibold">Time <span className="fw-bold text-danger fs-6">*</span></label>
                              <div style={styles.inputGroup} className="date-picker-wrapper">
                                <DatePicker
                                  selected={time}
                                  onChange={(time) => setTime(time)}
                                  showTimeSelect
                                  showTimeSelectOnly
                                  timeIntervals={15}
                                  timeCaption="Time"
                                  dateFormat="h:mm aa"
                                  placeholderText="Select time"
                                  customInput={<CustomDateInput />}
                                  popperClassName="react-datepicker-popper"
                                  required
                                />
                                <FaClock style={styles.iconRight} />
                              </div>

                              <label style={styles.label} className="fw-semibold">Illness</label>
                              <input
                                type="text"
                                name="illness"
                                value={formData.illness}
                                onChange={handleInputChange}
                                style={styles.input}
                              />


                              <label style={styles.label} className="fw-semibold">Specialty <span className="fw-bold text-danger fs-6">*</span></label>
                              <select
                                style={styles.input}
                                value={speciality || ''}
                                onChange={(e) => setSpeciality(e.target.value)}
                                required
                              >
                                <option value="">Select an option</option>
                                {specialities && specialities.map((spec) => (
                                  <option key={spec._id || spec.id} value={spec._id || spec.id}>
                                    {spec.name || spec.speciality_name}
                                  </option>
                                ))}
                              </select>
                              <label style={styles.label} className="fw-semibold">Note</label>
                              <textarea
                                rows="2"
                                name="note"
                                value={formData.note}
                                onChange={handleInputChange}
                                style={styles.textarea}
                              ></textarea> */}
                              <label style={styles.label}><span data-original="Name" data-translate>Name</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <Field name="name" style={styles.input} readOnly={Boolean(initialValues.name)} />
                              <ErrorMessage name="name" component="div" className="text-danger" />

                              <label style={styles.label}><span data-translate data-original="E-mail Address">E-mail Address</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <Field type="email" name="email" style={styles.input} readOnly={Boolean(initialValues.email)} />
                              <ErrorMessage name="email" component="div" className="text-danger" />

                              <label style={styles.label}><span data-original="Phone Number" data-translate>Phone Number</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <Field
                                name="phone"
                                render={({ field, form }) => (
                                  <input
                                    {...field}
                                    maxLength="10"
                                    style={styles.input}
                                    onChange={(e) => {
                                      const value = e.target.value.replace(/\D/g, '');


                                      if (value === '') {
                                        form.setFieldValue("phone", value);
                                        return;
                                      }


                                      if (value.length === 1 && !/^[6-9]$/.test(value)) return;


                                      if (/^[6-9][0-9]{0,9}$/.test(value)) {
                                        form.setFieldValue("phone", value);
                                      }
                                    }}
                                  />
                                )}
                              />


                              <ErrorMessage name="phone" component="div" className="text-danger" />

                              <label style={styles.label}><span data-translate data-original="Date">Date</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <div style={styles.inputGroup} className="date-picker-wrapper">
                                <DatePicker
                                  selected={values.date}
                                  onChange={(val) => setFieldValue('date', val)}
                                  placeholderText="Select date"
                                  minDate={new Date()}
                                  dateFormat="dd/MM/yyyy"
                                  customInput={<CustomDateInput />}
                                  popperClassName="react-datepicker-popper"
                                />
                                <FaCalendarAlt style={styles.iconRight} />
                              </div>
                              <ErrorMessage name="date" component="div" className="text-danger" />

                              <label style={styles.label}><span data-translate data-original="Time">Time</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <div style={styles.inputGroup} className="date-picker-wrapper">
                                <DatePicker
                                  selected={values.time}
                                  onChange={(val) => setFieldValue('time', val)}
                                  showTimeSelect
                                  showTimeSelectOnly
                                  timeIntervals={15}
                                  timeCaption="Time"
                                  dateFormat="h:mm aa"
                                  placeholderText="Select time"
                                  customInput={<CustomDateInput />}
                                  popperClassName="react-datepicker-popper"
                                />
                                <FaClock style={styles.iconRight} />
                              </div>
                              <ErrorMessage name="time" component="div" className="text-danger" />

                              <label style={styles.label}><span data-translate data-original="Illness">Illness</span></label>
                              <Field name="illness" style={styles.input} />
                              <ErrorMessage name="illness" component="div" className="text-danger" />


                              <label style={styles.label}><span data-translate data-original="Specialty">Specialty</span> <span className="fw-bold text-danger fs-6">*</span></label>
                              <Field as="select" name="speciality" style={styles.input}>
                                <option value=""><span data-translate data-original="Select an option">Select an option</span></option>
                                {specialities?.map((spec) => (
                                  <option key={spec._id || spec.id} value={spec._id || spec.id}>
                                    {spec.name || spec.speciality_name}
                                  </option>
                                ))}
                              </Field>
                              <ErrorMessage name="speciality" component="div" className="text-danger" />


                              <label style={styles.label}><span data-translate data-original="Note">Note</span></label>
                              <Field as="textarea" name="note" rows="4" style={styles.textarea} />
                              <ErrorMessage name="note" component="div" className="text-danger" />


                              <button type="submit" className="mt-3" style={styles.button} disabled={ticket_loading || isSubmitting}>
                                {ticket_loading || isSubmitting ? <span data-translate data-original="Submitting...">Submitting...</span> : <span data-translate data-original="Submit">Submit</span>}
                              </button>
                            </Form>
                          )}
                        </Formik>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Location Modal - Responsive */}
      {locationModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          aria-labelledby="modalTitle"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div
              className="modal-content"
              style={{
                backgroundColor: "rgba(1,10,67, 0.95)",
                backgroundImage:
                  "linear-gradient(180deg, rgba(1,10,67,0.95) 49%, rgba(37, 49, 211, 0.95) 91%)",
              }}
            >
              <div className="modal-header border-0">
                <h5
                  className="modal-title w-100 text-center text-white"
                  id="modalTitle"
                >
                  Select your Location
                </h5>
              </div>
              <div className="modal-body">
                <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
                  <select className="form-select modal-select-responsive" disabled value="Tamil Nadu">
                    <option>Tamil Nadu</option>
                  </select>

                  <select
                    className="form-select modal-select-responsive"
                    onChange={(e) => {
                      setCityName(
                        e.target.options[e.target.selectedIndex].text
                      );
                      setCity(e.target.value);
                    }}
                    value={city || ""}
                  >
                    <option disabled value="">
                      Select City
                    </option>
                    {cities &&
                      cities.map((city) => (
                        <option key={city.id || city._id} value={city._id}>
                          {city.name}
                        </option>
                      ))}
                  </select>

                  <select
                    className="form-select modal-select-responsive"
                    disabled={!city}
                    onChange={(e) => setCurrentArea(e.target.value)}
                    value={currentArea || ""}
                  >
                    <option disabled value="">
                      Select Area
                    </option>
                    {area &&
                      area.map((areaItem) => (
                        <option key={areaItem._id} value={areaItem._id}>
                          {areaItem.locality_name}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="text-center mt-4">
                  <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                    <button
                      onClick={handleSubmit}
                      className="btn btn-custom px-4 py-2 rounded-3"
                    >
                      Submit
                    </button>
                    <button
                      onClick={handleClose}
                      aria-label="Close"
                      className="btn btn-custom px-4 py-2 rounded-3"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>
        {`
        .react-datepicker__time-container .react-datepicker__time .react-datepicker__time-box ul.react-datepicker__time-list {
    list-style: none;
    margin: 0;
    height: calc(195px + 1.7rem / 2);
    padding-left: 0;
    box-sizing: content-box;
    padding: 0 !important;
}
.react-datepicker__current-month, .react-datepicker-time__header, .react-datepicker-year-header {
    margin-top: 0;
    font-weight: bold;
    font-size: 0.944rem;
}
    .react-datepicker-time__header {
    color: #ffff !IMPORTANT;
}
`}
      </style>
    </>
  );
};

export default Doctor_On_Call;