import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";


const Chess = () => {
    const dispatch = useDispatch();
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
    const [subjects, setSubjects] = useState([]);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        // Check if the current time falls outside the allowed range
        const checkTime = () => {
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();


            // Define time ranges in 24-hour format
            const isMorning = (hours >= 5 && hours < 7);
            const isAfternoon = (hours === 15 || hours === 16 || (hours === 17 && minutes === 0));
            const isEvening = (hours === 18 || (hours === 19 && minutes < 60) || hours === 20);


            // Show modal if not within the allowed time ranges
            if (!(isMorning || isAfternoon || isEvening)) {
                setShowModal(true);
            } else {
                setShowModal(false);
            }
        };

        checkTime();
    }, []); // Run on initial load





    const handleClose = () => {
        setShowModal(false);
    };


    useEffect(() => {
        const fetchStudentSubjects = async () => {
            try {
                // Retrieve data from localStorage
                const student_board_id = localStorage.getItem("student_board_id");
                const student_grade_id = localStorage.getItem("student_grade_id");

                if (!student_board_id || !student_grade_id) {
                    console.error("Board ID or Grade ID not found in localStorage");
                    return;
                }

                // Prepare the payload
                const studentData = {
                    boardId: student_board_id,
                    gradeId: student_grade_id,
                };

                // Call the API
                const response = await get_Student_subject_list_api(studentData);

                // Handle response
                if (response.status === 201) {
                    setSubjects(response.data.data); // Store the subjects in state

                } else if (response.status === 400) {
                    console.error("Bad Request: Check the sent data.");
                } else if (response.status === 500) {
                    console.error("Server Error: Try again later.");
                } else {
                    console.error("Unexpected status:", response.status);
                }
            } catch (error) {
                console.error("Error fetching student subjects:", error);
            }
        };

        // Trigger API call on component mount
        fetchStudentSubjects();
    }, []);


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


    useEffect(() => {
        if (textArray && textArray.length > 0) {
            dispatch(changeLanguageAsync({
                langCode: localStorage.getItem("langCode"),
                langName: localStorage.getItem("langName"),
                translationArray: textArray
            }));
        }
        return () => clearTimeout(timer);
    }, [dispatch]);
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
                <Navbar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid chess-background-screen d-flex justify-content-center align-items-center">
                            <div className="overlay"></div>
                            <div className="card sub-chess-card p-3 text-center">
                                <div className="card-body align-content-center">
                                    <h5 className="card-title text-white chess-heading fw-bold"><span data-translate>Chess Master </span></h5>
                                    {/* <p className="card-text text-white">Hello</p> */}
                                    <a href="#" className="btn" style={{ backgroundColor: '#CE6600', color: '#fff', fontSize: '14px', padding: '7px 20px' }}><span data-translate>Start </span></a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Chess;
