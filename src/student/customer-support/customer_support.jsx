// import React, { useEffect, useState } from "react";
import "../../styles/dashboard.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useFormik } from 'formik';
import { create_customer_support_Schema } from "../../utils/validationSchemas.js";
import { get_issue_list_data, create_customer_support_data } from "../../redux/student/studentSlice.js";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { changeLanguageAsync } from "../../redux/student/languageSlice.js";


const Customer_Support = () => {
    const dispatch = useDispatch();
    const [translate, setTranslate] = useState(false);
    const [Issue_list, setIssueList]= useState([]);
    const { langCode, langName, translations } = useSelector(
        (state) => state.language
    );
    const { user, fetchUser } = useAuth()

    useEffect(() => {
        document.querySelectorAll('[data-translate]').forEach(el => {
            if (!el.hasAttribute("data-original")) {
                el.setAttribute("data-original", el.textContent.trim());
            }
        });
    }, []);
        useEffect(() => {
        const fetch_Issue_List_Data = async () => {
          try {
            const response = await dispatch(get_issue_list_data());
            // console.log('response.payload.statusCode',response.statusCode)
            setIssueList(response?.payload || []);
            // Optional: handle the response here
          } catch (error) {
            console.error('Error fetching issue list:', error);
          }
        };
    
        fetch_Issue_List_Data();
      }, [dispatch]);

    
    const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
        original: el.getAttribute("data-original"),
        translated: el.getAttribute("data-original")
    }));
    const [isToggled, setIsToggled] = React.useState(false);
    const [currentDateTime, setCurrentDateTime] = React.useState("");
    const [showPopup, setShowPopup] = React.useState(false);
    const [attemptsLeft, setAttemptsLeft] = React.useState(3); // Default 3 attempts
    const navigate = useNavigate();

    // Total questions - Set to 25
    const totalQuestions = 25;
    const maxAttempts = 3;

    React.useEffect(() => {
        const dateTime = new Date().toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            hour12: true,
        });
        setCurrentDateTime(dateTime);

        // Load attempts from local storage
        const savedAttempts = localStorage.getItem("mixedTestAttempts");
        if (savedAttempts !== null) {
            setAttemptsLeft(parseInt(savedAttempts, 10));
        }

        setShowPopup(true);
    }, []);

    const handleStartTest = () => {
        if (attemptsLeft === 0) {
            navigate("/academy/assessment-subject/assessment_detail/test_screen");
            return;
        }

        const updatedAttempts = attemptsLeft - 1;
        setAttemptsLeft(updatedAttempts);
        navigate("/academy/assessment-subject/assessment_detail/test_screen");
    };

    const closePopup = () => {
        setShowPopup(false);
    };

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


    useEffect(() => {
        if (textArray && textArray.length > 0) {
            dispatch(changeLanguageAsync({
                langCode: localStorage.getItem("langCode"),
                langName: localStorage.getItem("langName"),
                translationArray: textArray
            }));
        }
        // return () => clearTimeout(timer);
    }, [dispatch]);

    const [loading, setLoading] = useState(false);

    const formik = useFormik({
        initialValues: {
          name: '',
          email: '',
          mobile: '',
          issue: '',
          message: '',
          studentId:''  
        },
        validationSchema: create_customer_support_Schema,
        
        onSubmit: async (values, { resetForm }) => {
          try {
            setLoading(true);
            const formData = new FormData();
            formData.append("name", values.name);
            formData.append("email", values.email);
            formData.append("mobile", values.mobile);
            formData.append("issue", values.issue);
            formData.append("message", values.message);
            formData.append("studentId", user?._id); // Include studentId        
          
            const result = await dispatch(create_customer_support_data(formData));
      
            if (create_customer_support_data.fulfilled.match(result)) {
              const { statusCode, message } = result.payload;
      
              if (statusCode === 201) {
                toastSuccess(message || "Support request submitted successfully.");
                setShowConfirmAccount(true);
                resetForm(); // Clear the form if needed
              } else if (statusCode === 401) {
                if (message.includes("Email already exists")) {
                  toastError("Email already exists.");
                  formik.setFieldValue("email", ""); // Clear email
                } else if (message.includes("Mobile number already exists")) {
                  toastError("Mobile number already exists.");
                  formik.setFieldValue("mobile", ""); // Corrected key
                } else {
                  toastError(message || "Failed to submit support request.");
                }
              } else if (statusCode === 500) {
                toastError(message || "Something went wrong. Please try again.");
              } else {
                toastError(message || "Failed to submit support request.");
              }
      
            } else if (create_customer_support_data.rejected.match(result)) {
              const { statusCode, message } = result.payload || {};
              toastError(message || "Failed to submit support request.");
            }
      
          } catch (error) {
            console.error("Unexpected Error:", error);
            // toastError("An unexpected error occurred.");
          } finally {
            setLoading(false);
          }
        },
    });
      

    return (
        <>
            <div className="dashboard">
                <Navbar toggleSidebar={() => setIsToggled((prev) => !prev)} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid">
                            <div id="" className="d-flex justify-content-center">

                                <div className="container-fluid mt-4 text-center">
                                    {/* <img src={logo} alt="" className="w-25" /> */}
                                    <div className="my-1 text-center d-flex justify-content-between">
                                        <p className="fw-semibold fs-5" style={{ color: '#170645' }}>

                                            <p className="fw-semibold fs-5" style={{ color: '#170645' }}>
                                                <span data-translate>Customer Support</span>
                                            </p>
                                        </p>
                                        <div className="text-center"><a href="/your-tickets"
                                            className="btn px-4 me-2 py-2"
                                            style={{
                                                background: "#01B02D",
                                                color: "#fff",
                                                fontSize: "14px",
                                                borderRadius: "13px",
                                            }}

                                        >
                                           <span data-translate data-original="Your Tickets">Your Tickets</span> 
                                        </a>
                                        </div>
                                    </div>
                                    <div className="container">
                                        {/* <div className="row">
                                <div className="col">
                                    <div className="card bg-light border-0 p-4 shadow-sm">
                                        <div className="card-body">
                                            <img src={Image_Cs_1} alt="" className="img-fluid customer-support-image-1" />
                                            <h5 className="card-title mt-4 small" style={{color:'#170645'}}>Chat Support</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card bg-light border-0 p-4 shadow-sm">
                                        <div className="card-body">
                                            <img src={Image_Cs_2} alt="" className="img-fluid customer-support-image-2" />
                                            <h5 className="card-title mt-4 small" style={{color:'#170645'}}>Live Support</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card bg-light border-0 p-4 shadow-sm">
                                        <div className="card-body">
                                            <img src={Image_Cs_3} alt="" className="img-fluid customer-support-image-3" />
                                            <h5 className="card-title mt-4 small" style={{color:'#170645'}}>Token Support</h5>
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                                        <div className="card shadow-sm bg-light border-0 mx-auto mt-2 py-4 px-5" style={{ width: '600px' }}>
                                            <form onSubmit={formik.handleSubmit}>
                                                <div className="mb-3 row">
                                                    <label className="col-sm-4 col-form-label text-start small"><span data-translate>Name <span className="text-danger">*</span></span></label>
                                                    <div className="col-sm-8">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Enter your name"
                                                        name="name"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.name}
                                                    />
                                                    {formik.errors.name && formik.touched.name && <p className="text-danger text-start">{formik.errors.name}</p>}
                                                    </div>
                                                </div>

                                                <div className="mb-3 row">
                                                    <label className="col-sm-4 col-form-label text-start small"><span data-translate>E-mail Address <span className="text-danger">*</span></span></label>
                                                    <div className="col-sm-8">
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="Enter your email"
                                                        name="email"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.email}
                                                    />
                                                    {formik.errors.email && formik.touched.email && <p className="text-danger text-start">{formik.errors.email}</p>}
                                                    </div>
                                                </div>

                                                <div className="mb-3 row">
                                                    <label className="col-sm-4 col-form-label text-start small"><span data-translate>Phone Number <span className="text-danger">*</span></span></label>
                                                    <div className="col-sm-8">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Enter your Mobile Number"
                                                        name="mobile"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.mobile}
                                                        maxLength={10}
                                                    />
                                                    {formik.errors.mobile && formik.touched.mobile && <p className="text-danger text-start">{formik.errors.mobile}</p>}
                                                    </div>
                                                </div>

                                                <div className="mb-3 row">
                                                    <label className="col-sm-4 col-form-label text-start small"><span data-translate>Issue <span className="text-danger">*</span></span></label>
                                                    <div className="col-sm-8">
                                                    <select
                                                        className="form-control"
                                                        name="issue"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.issue}
                                                    >
                                                        <option value=""><span data-translate data-original="Select an issue">Select an issue</span></option>
                                                        {Issue_list.map((issueItem) => (
                                                        <option key={issueItem._id} value={issueItem.issue}>
                                                            {issueItem.issue}
                                                        </option>
                                                        ))}
                                                    </select>
                                                    {formik.errors.issue && formik.touched.issue && <p className="text-danger text-start">{formik.errors.issue}</p>}
                                                    </div>
                                                </div>

                                                <div className="mb-3 row">
                                                    <label className="col-sm-4 col-form-label text-start small"><span data-translate>Message <span className="text-danger">*</span></span></label>
                                                    <div className="col-sm-8">
                                                    <textarea
                                                        className="form-control"
                                                        rows="5"
                                                        placeholder="Describe your issue"
                                                        maxLength={200}
                                                        name="message"
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        value={formik.values.message}
                                                    ></textarea>
                                                    {/* <div style={{ fontSize: '12px', color: '#666' }}>
                                                        {formik.values.message.length}/200  
                                                    </div> */}
                                                    {formik.errors.message && formik.touched.message && <p className="text-danger text-start">{formik.errors.message}</p>}
                                                    </div>
                                                </div>

                                                <button
  type="submit"
  className="btn px-4 py-2 w-100"
  style={{
    background: "#170645",
    color: "#fff",
    fontSize: "14px",
    borderRadius: "11px",
    float: "left",
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.7 : 1,
  }}
  disabled={loading}
>
  {loading ? "Processing..." : <span data-translate>Submit</span>}
</button>
                                            </form>
                                        </div>
                                        <div className="text-center mt-4">
                                            <p className="fw-bold"><span data-translate>Contact Support Team</span></p>
                                            <a href="tel:+919999900000" className="mx-3" style={{ color: '#170645', fontSize: '14px' }}>
                                                <i className="bi bi-telephone"></i> +91 99405 06090
                                            </a>
                                            <a href="#" className="mx-3" style={{ color: '#170645', fontSize: '14px' }}>
                                                <i className="bi bi-chat-dots"></i> <span data-translate>Chat with support team</span>
                                            </a>
                                            <a href="mailto:help@skillorea.com" className="mx-3" style={{ color: '#170645', fontSize: '14px' }}>
                                                <i className="bi bi-envelope"></i> help@skillorea.com
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                {/* <label for="chatbotToggle" className="chatbot-icon" title="Chat with us!">🤖</label>

                                <input type="checkbox" id="chatbotToggle" className="chatbot-checkbox" />

                                <div className="chatbot-interface">
                                    <div className="chatbot-header">
                                        <span className="fw-semibold">Chatbot</span>
                                        <label for="chatbotToggle" className="close-chat">✖</label>
                                    </div>
                                    <div className="chatbot-body">
                                        <div className="chatbot-message bot-message small">Hi! How may I help you?</div>
                                        <div className="chatbot-message my-message small">yes!</div>
                                    </div>
                                    <div className="chatbot-footer">
                                        <input type="text" className="chatbot-input" placeholder="Type your message here..." />
                                        <button className="send-button">➤</button>
                                    </div>
                                </div> */}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Customer_Support;
