import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { student_get_question_list, student_test_details } from "../../../redux/student/testSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { questions } from "./questionsData.js";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { check_valid_test } from "../../../api_services/apiService.js";
import { FaSpinner } from "react-icons/fa";
import { date } from "yup";
import { useTranslation } from "react-i18next";
import CryptoJS from "crypto-js";
import { selectChapterId, selectTestId } from "../../../redux/student/persistChapterTestSlice.js";
import { selectSubjectId } from "../../../redux/student/encryptedSubjectSlice.js";


const Assessment_Detail = () => {
    const {user}=useAuth();
    const { t } = useTranslation();
    const { translations } = useSelector((state) => state.language);
    const [isToggled, setIsToggled] = React.useState(false);
    const [showPopup, setShowPopup] = React.useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [questionLength, setQuestionLength] = useState(0);
    const location = useLocation()
    const reduxChapterId = useSelector(selectChapterId);
const reduxTestId = useSelector(selectTestId);
const reduxSubjectId = useSelector(selectSubjectId);

// Priority: location → redux → localStorage
const chapterId =
  location.state?.chapterId ||
  reduxChapterId 

const testId =
  location.state?.testId ||
  reduxTestId

const subjectId =
  location.state?.subjectId ||
  reduxSubjectId 

  
    const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    const [attempts, setAttempts] = useState(0);
    //  const { loading,  error } = useSelector((state) => state.test_details);
    const [loading, setLoading] = useState(false);
    const [testDetails, setTestDetails] = useState(null);
    // const [attemptsLeft, setAttemptsLeft] = useState(3);
    const [currentDateTime, setCurrentDateTime] = useState("");
    const [validTest, setValidTest] = useState(false);


    


    useEffect(() => {
        const fetchTestDetails = async () => {
            setLoading(true);
            try {
                const formData = new FormData();
                formData.append("subjectId", subjectId);
                formData.append("chapterId", chapterId);
                formData.append("testId", testId);

                const response = await dispatch(student_test_details(formData));
                if (response?.payload?.statusCode === 201) {
                    const data = response.payload.data;
                    setTestDetails(data);
                    setAttempts(data.attemptCount);
                    setValidTest(data.isLive)

                    // setAttemptsLeft(data.attemptCount || 0);
                    // setQuestionLength(data.)
                    setQuestionLength(data.numberOfQuestions)
                    console.log("date", data.startDate)
                    // Format Start Date
                    const formattedStartDate = new Date(data.startDate).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    });

                    // Set formatted datetime
                    setCurrentDateTime(`${formattedStartDate}, ${new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).replace(":", ".")}`);
                } else {
                    console.error("Failed to fetch test details:", response);
                }
            } catch (error) {
                console.error("Error fetching test details:", error);
            }
            setLoading(false);
        };




        fetchTestDetails();
        setShowPopup(true);
    }, [dispatch,user]);


    // State to control modal visibility
    const [showModal, setShowModal] = useState(false);

    // Close modal
    const handleClose = () => {
        setShowModal(false);
    };

    // Navigate to the test screen
    const handleGoToTestScreen = () => {
        const url = `/assessment/term-content/test?chapterId=${chapterId}&testId=${testId}&subjectId=${subjectId}&chapterName=${testDetails.chapterName}&numberOfQuestions=${testDetails.numberOfQuestions}`;

        const win = window.open(
            url,
            '_blank',
            `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
        );

      

        handleClose();
        const checkClosed = setInterval(() => {
            if (win.closed) {
                clearInterval(checkClosed);
                window.location.href = '/student/recent-activity';
            }
        }, 1000);
    };


    const handleStartTest = (attemptCount) => {

        if (attempts === 0) {
            setShowModal(true); // Show modal if no attempts left
            return;
        }

        // Decrement the attempts in localStorage, but don't update the UI immediately
        // const updatedAttempts = attemptsLeft - 1;
        // localStorage.setItem("attemptsLeft", updatedAttempts);

        // Proceed to the test screen
        const url = `/assessment/term-content/test?chapterId=${chapterId}&testId=${testId}&subjectId=${subjectId}&chapterName=${testDetails.chapterName}&numberOfQuestions=${testDetails.numberOfQuestions}`;


        const win = window.open(
            url,
            '_blank',
            `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
        );

        handleClose();
        const checkClosed = setInterval(() => {
            if (win.closed) {
                clearInterval(checkClosed);
                window.location.href = '/student/recent-activity';
            }
        }, 1000);



    };




    const closePopup = () => {
        setShowPopup(false);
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


    return (
        <>
            <Modal show={showActivityModal} onHide={closeActivityModal} backdrop="static" centered>
                <Modal.Header>
                    <Modal.Title>Inactive Warning</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    No actions detected. You will be logged out in <strong>{countdown} seconds</strong>.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={closeActivityModal}>
                        Stay Logged In
                    </Button>
                </Modal.Footer>
            </Modal>
            <div className="dashboard">
                <Navbar toggleSidebar={() => setIsToggled((prev) => !prev)} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                   
                        <div id="page-content-wrapper">
                        <div className="container-fluid mt-4">
                             <span  style={{ cursor: "pointer"}} className="small text-dark text-decoration-none">
                                <i className="fa-solid fa-arrow-left me-2 small"></i>
                                <span data-translate onClick={() => navigate("/academy/syllabus/assessment/term-content", { state : {
                                    subjectId : subjectId, chapterId : chapterId
                                }})}>Back</span>
                            </span>
                            <div className="mt-4">
                                <strong style={{ color: "#170645", fontSize: "18px" }}>
                                    {testDetails?.subjectName || <FaSpinner className="animate-spin mx-2" />}: {testDetails?.chapterName || <FaSpinner className="animate-spin mx-2" />}
                                </strong>
                            </div>
                            <div className="card p-4 bg-light border-0 mt-4">
                                <div className="d-flex justify-content-between">
                                    <h5>{t('syllabus.testDetails')}</h5>
                                    {validTest && (
                                        <div className="d-flex">
                                            <span
                                                className="small rounded-3 text-white text-decoration-none px-3 py-2 d-flex align-items-center gap-2"
                                                style={{ backgroundColor: '#006400' }}
                                            >
                                                <div className="spinner-grow spinner-grow-sm" role="status" style={{ color: '#C70039' }}>
                                                    <span className="visually-hidden">Loading...</span>
                                                </div>
                                                {t('syllabus.live')}
                                            </span>

                                        </div>
                                    )}


                                </div>

                                {/* Test Info */}
                                <div className="info-card row align-items-center my-3 p-4">
                                    <div className="col text-center px-3 border-end">
                                        <p className="mb-0 fs-6">{t('syllabus.startDateAndTime')}</p>
                                        <p className="mt-3 small">{currentDateTime || <FaSpinner className="animate-spin mx-2" />}</p>
                                    </div>
                                    <div className="col text-center px-3 border-end">
                                        <p className="mb-0 fs-6">{t('syllabus.duration')}</p>
                                        <p className="mt-3 small">{testDetails?.durationTime || <FaSpinner className="animate-spin mx-2" />} {t('syllabus.mins')}</p>
                                    </div>
                                    <div className="col text-center px-3 border-end">
                                        <p className="mb-0 fs-6">{t('syllabus.attemptsLeft')}</p>
                                        {/* Hide attempts left in UI */}
                                        <p className="mt-3 small">
                                            {attempts > 0
                                                ? `${attempts} ${t('syllabus.attemptsleft')}`
                                                : "All attempts completed (Extra attempts won't be scored)"}
                                        </p>

                                    </div>
                                    <div className="col text-center px-3">
                                        <p className="mb-0 fs-6">{t('syllabus.noofQuestions')}</p>
                                        <p className="mt-3 small">{questionLength || <FaSpinner className="animate-spin mx-2" />} {t('syllabus.questions')}</p>
                                    </div>
                                </div>

                                {/* Start Test Button */}
                                <div className="d-flex justify-content-end">
                                    <button
                                        onClick={() => handleStartTest(testDetails?.attemptCount || <FaSpinner className="animate-spin mx-2" />)}
                                        className="btn btn-custom small px-3 py-2 rounded-2"
                                    >
                                        <span style={{ fontSize: "13px" }}>{t('syllabus.startTest')}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

         
                    
                </div>

                {/* Motivational Pop-up */}
                {showPopup && (
                    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">🌟 {t('syllabus.makeTodyAwesome')}😊</h5>
                                    <button type="button" className="btn-close me-0" onClick={closePopup}></button>
                                </div>
                                <div className="modal-body text-center pb-0">
                                    <p className="mb-2 fw-semibold ms-3" style={{ listStylePosition: "inside", textAlign: "left" }}>{t('syllabus.joinusdailyforpeaklearningsessions')}:</p>
                                    <ul className="list-unstyled" style={{ listStylePosition: "inside", textAlign: "left" }}>
                                        {/* <li className="my-2 ms-3">🌅 5:00 AM - 7:00 AM</li> */}
                                        <li className="my-2 ms-3">🌙 05.30 PM to 09.30 PM</li>
                                        <li className="mt-3">{t('syllabus.getExclusiveRewardsduringthesePrimetimes')}</li>
                                        <li className="mt-3">{t('syllabus.growthhappensanytimebutthesehoursoffersomethingspecial')}</li>
                                    </ul>
                                </div>
                                <div className="modal-footer justify-content-center">
                                    <button type="button" className="btn btn-custom px-1 rounded-2" onClick={closePopup}>
                                        {t('syllabus.gotit')}!
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal when attempts are exhausted */}
            {showModal && (
                <div
                    className="modal fade show"
                    tabIndex="-1"
                    style={{ display: 'block', backgroundColor: "#0009" }}
                    aria-labelledby="attemptsLeftModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold" id="attemptsLeftModalLabel">All Attempts Used</h5>
                                <button type="button" className="btn-close me-2" onClick={handleClose} aria-label="Close"></button>
                            </div>
                            <div className="modal-body text-center">
                                ✨ "You've completed all attempts! 🎉 You can still take the test, but points won't be counted. 📚 Don't worry—keep learning and leveling up! 🚀💡"                            </div>
                            <div className="modal-footer d-flex justify-content-center">
                                <button type="button" className="btn btn-custom small px-3 py-2 rounded-2" onClick={handleGoToTestScreen}>Start Test</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            <Modal show={showActivityModal} onHide={closeActivityModal} backdrop="static" centered>
                <Modal.Header>
                    <Modal.Title>Inactive Warning</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    No actions detected. You will be logged out in <strong>{countdown} seconds</strong>.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={closeActivityModal}>
                        Stay Logged In
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default Assessment_Detail;
