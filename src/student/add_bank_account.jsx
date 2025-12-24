import React, { useEffect, useState } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import "../styles/dashboard.css";
import { get_student_profile_data_api } from "../api_services/apiService.js";
import { useDispatch, useSelector } from "react-redux";
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { Link } from "react-router-dom";

const Add_Bank_Account = () => {
    const dispatch = useDispatch();
    const[translate,setTranslate]=useState(false);
    const { langCode, langName,translations } = useSelector(
      (state) => state.language
    );
   
   
   
    useEffect(() => {
      document.querySelectorAll('[data-translate]').forEach(el => {
        if (!el.hasAttribute("data-original")) {
          el.setAttribute("data-original", el.textContent.trim());
        }
      });
    }, []);
   
    const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
      original: el.getAttribute("data-original"),
      translated: el.getAttribute("data-original")
    }));
    const [isToggled, setIsToggled] = useState(false);
    const [profileData, setProfileData] = useState(null); // State for student profile data
    const [loading, setLoading] = useState(true); // Loading state
    const [error, setError] = useState(null); // Error state
    const [imageSrc, setImageSrc] = useState("");

    const handleViewClick = (src) => {
        setImageSrc(src);
    };

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };


    useEffect(() => {
        // Fetch student profile data
        const fetchProfileData = async () => {
            try {
                const response = await get_student_profile_data_api();
                if (response.data.statusCode == 201) {
                    setProfileData(response.data.student_data);
                }
                else {
                    // setError("Failed to fetch profile data.");

                }
            } catch (err) {
                // setError("An error occurred while fetching profile data.");                    

            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, []);

     useEffect(() => {
            if (translations && translations.length > 0) {
                setTimeout(() => {
                    document.querySelectorAll("[data-translate]").forEach((element) => {
                        const originalText = element.dataset.original || element.innerText.trim();
        
                        // Find the matching translation
                        const translationEntry = translations.find(
                            (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
                        );
        
                        // Store the original text to avoid overwriting it permanently
                        if (!element.dataset.original) {
                            element.dataset.original = originalText;
                        }
        
                        // Apply translated text (only update displayed text)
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
        //    return () => clearTimeout(timer);
         }, [dispatch]);

    // if (loading) {
    //     // return <div>Loading...</div>;
    //     return <div></div>;
    // }

    if (error) {
        return <div>Error: {error}</div>;
    }


    return (

        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-4">
                        <div className="d-flex w-100 mt-2" style={{ marginLeft: "9px" }}>
                            {/* <a href="/profile/student-profile" className="small text-dark text-decoration-none">
                                <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                            </a> */}

                            <p className="fw-bold"><span data-translate>Create Bank Account </span></p>
                        </div>


                        <div className="container">
                            {/* <div className="row mt-4">
                                <div className="col-3">
                                    <div class="upload-container">
                                        <div class="upload-icon">
                                            <img src="https://cdn-icons-png.flaticon.com/512/1160/1160358.png" width="30" alt="Upload Icon" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" class="form-control form-control-lg w-75" style={{fontSize:'14px'}} id="exampleFormControlInput1" />

                                </div>
                            </div> */}
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}><span data-translate>Name(As Per Parent's PAN Card) </span></label>

                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" class="form-control form-control-lg w-75" style={{ fontSize: '14px' }} id="exampleFormControlInput1" />

                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}><span data-translate>Bank Name </span></label>

                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" class="form-control form-control-lg w-75" style={{ fontSize: '14px' }} id="exampleFormControlInput1" />

                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}><span data-translate>Bank Account Number </span></label>

                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" class="form-control form-control-lg w-75" style={{ fontSize: '14px' }} id="exampleFormControlInput1" />

                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}><span data-translate>IFSC Code</span></label>

                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" class="form-control form-control-lg w-75" style={{ fontSize: '14px' }} id="exampleFormControlInput1" />

                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}><span data-translate>Branch Location</span></label>

                                </div>
                                <div className="col-7 align-content-center">
                                    <input type="text" className="form-control form-control-lg w-75" style={{ fontSize: '14px' }} id="exampleFormControlInput1" />

                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}> <span data-translate>Parent's PAN Number</span> *</label>

                                </div>
                                <div className="col-4 align-content-center">
                                    <input type="file" className="form-control form-control-lg" id="exampleFormControlInput1" style={{ fontSize: '14px' }} />
                                </div>
                                <div className="col-1 ms-3">
                                    <div className="text-center"><a href="#"
                                        className="btn px-4 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}

                                    >
                                        <span data-translate>Verify</span>
                                        
                                    </a>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}> <span data-translate>Student's PAN Number</span> </label>

                                </div>
                                <div className="col-4 align-content-center">
                                    <input type="file" className="form-control form-control-lg" id="exampleFormControlInput1" style={{ fontSize: '14px' }} />
                                </div>
                                <div className="col-1 ms-3">
                                    <div className="text-center"><a href="#"
                                        className="btn px-4 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}

                                    >
                                        <span data-translate>Verify</span>
                                        
                                    </a>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}> <span data-translate>Parent's Aadhar Number</span> *</label>

                                </div>
                                <div className="col-4 align-content-center">
                                    <input type="file" className="form-control form-control-lg" id="exampleFormControlInput1" style={{ fontSize: '14px' }} />

                                </div>
                                <div className="col-1 ms-3">
                                    <div className="text-center"><a href="#"
                                        className="btn px-4 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}

                                    >
                                        <span data-translate>Verify</span>
                                        
                                    </a>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}> <span data-translate>Student's Aadhar Number</span> *</label>

                                </div>
                                <div className="col-4 align-content-center">
                                    <input type="file" className="form-control form-control-lg" id="exampleFormControlInput1" style={{ fontSize: '14px' }} />

                                </div>
                                <div className="col-1 ms-3">
                                    <div className="text-center"><a href="#"
                                        className="btn px-4 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}

                                    >
                                        <span data-translate> Verify</span>
                                       
                                    </a>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-3">
                                    <label htmlFor="" style={{ fontSize: '15px' }}>  <span data-translate>Parent Signature Images </span></label>

                                </div>
                                <div className="col-5 align-content-center">
                                    <input type="file" className="form-control form-control-lg" id="exampleFormControlInput1" style={{ fontSize: '14px' }} />

                                </div>
                                {/* <div className="col-1 ms-3">
                                    <div className="text-center"><a href="/login"
                                        className="btn px-4 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}

                                    >
                                        Verify
                                    </a>
                                    </div>
                                </div> */}
                            </div>

                        </div>
                        <div className="mt-5">
                            <div className="row mt-4">
                                <div className="col-1">
                                    <Link to="/student/profile" className="btn" style={{ border: '1px solid #170645', color: '#000', fontSize: '13px', padding: '10px 35px' }}><span data-translate>Back </span></Link>
                                </div>
                                <div className="col-2 ms-4">
                                    <a href="#" className="btn" style={{ backgroundColor: '#170645', color: '#fff', fontSize: '13px', padding: '10px 35px' }}><span data-translate>Submit </span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
                        <i class="fas fa-headset"></i>
                    </button> */}
                    {/* <label for="chatbotToggle" class="chatbot-icon" title="Chat with us!">🤖</label>

                    <input type="checkbox" id="chatbotToggle" class="chatbot-checkbox" />

                    <div class="chatbot-interface">
                        <div class="chatbot-header">
                            <span className="fw-semibold">Chatbot</span>
                            <label for="chatbotToggle" class="close-chat">✖</label>
                        </div>
                        <div class="chatbot-body">
                            <div class="chatbot-message bot-message small">Hi! How may I help you?</div>
                            <div class="chatbot-message my-message small">yes!</div>
                        </div>
                        <div class="chatbot-footer">
                            <input type="text" class="chatbot-input" placeholder="Type your message here..." />
                            <button class="send-button">➤</button>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Add_Bank_Account;
