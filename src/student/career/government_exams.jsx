import React, { useEffect, useState } from "react";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { listAllGk } from "../../redux/super_admin/generakKnowlegeSlice.js"
import { get_Student_subject_list_api } from "../../api_services/apiService.js"
import { changeLanguageAsync } from "../../redux/student/languageSlice.js";
import { FaSpinner } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getAllGovernmentExams } from "../../redux/student/govexamSlice.js";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";



const Government_exams = () => {
    const dispatch = useDispatch();
    const [statusUpdated, setStatusUpdated] = useState(false);
    const [currentPage, setCurrentPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState("")

    const govState = useSelector((state) => state.governmentExams);

    // const gkState = useSelector((state) => state.gkList) || {};
    const { data = [], totalExams,  loading, error } = govState;

    const [translate, setTranslate] = useState(false);
    const { langCode, langName, translations } = useSelector(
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


    useEffect(() => {
        const formData = new FormData()
        formData.append("page", currentPage)
        formData.append("search", searchQuery)
        dispatch(getAllGovernmentExams(formData));
    }, [])


    const [isToggled, setIsToggled] = React.useState(false);
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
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


    // useEffect(() => {
    //     if (textArray && textArray.length > 0) {
    //         dispatch(changeLanguageAsync({
    //             langCode: localStorage.getItem("langCode"),
    //             langName: localStorage.getItem("langName"),
    //             translationArray: textArray
    //         }));
    //     }
    //     // return () => clearTimeout(timer);
    // }, [dispatch]);
    return (
        <>
            {/*      
            {showModal && (
                <div
                    className="modal fade show d-flex align-items-center justify-content-center"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)', height: '100vh' }}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Access Denied</h5>
                            </div>
                            <div className="modal-body">
                                <p>You can only access this page between 5:00 AM - 7:00 AM or 6:00 PM - 9:00 PM.</p>
                            </div>
                            <div className="modal-footer d-flex justify-content-center">
                                <button
                                    className="btn btn-custom"
                                    onClick={() => (window.location.href = '/dashboard')}
                                >
                                    Go Home
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )} */}



            <div className="dashboard">
                <SuperAdminNavBar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
                            <div className="my-4">
                                <p className="fw-semibold fs-5"><span data-translate>Government Exams </span> </p>
                            </div>
                            <div className="container">
                                {loading ? <FaSpinner className="animate-spin mx-2" />
                                    :
                                    data && data.length > 0 ? (
                                        <div className="row gy-3 gx-5">
                                            {data.map((item) => (
                                                <div key={item._id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                                                    <div className="card p-3 border-0 book-wrapper">
                                                        {/* <Link to={`/career/government_exams/${item._id}`} className="text-decoration-none text-dark"> */}
                                                            <img
                                                                src={item.cover_image}
                                                                className="img-fluid rounded-2 book-width-height"
                                                                alt={item?.topic_title || "Skill Image"}
                                                                loading="lazy"
                                                            />
                                                            <div className="card-section pt-2">
                                                                <p className="text-center mb-0 fw-semibold" style={{ fontSize: "13px" }}>
                                                                    <span data-translate data-original={item?.topic_title_original}>{item?.topic_title}</span>
                                                                </p>
                                                            </div>
                                                        {/* </Link> */}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                        :
                                        <>
                                            No Results
                                        </>

                                }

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
        </>
    );
};

export default Government_exams;
