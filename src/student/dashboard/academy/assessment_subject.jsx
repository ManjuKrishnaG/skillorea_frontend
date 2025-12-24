import React, { useEffect, useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { get_Student_subject_syllabus_list_api } from "../../../api_services/apiService.js"; // Import the API function
import { useParams } from "react-router-dom";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../../../hooks/AuthContext.jsx";

const Assessment_Subject = () => {
    const [isToggled, setIsToggled] = React.useState(false);
        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    const { user } = useAuth()
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const [syllabusData, setSyllabusData] = useState(null); // State to hold syllabus data
    const [loading, setLoading] = useState(false);
    const { title, id } = useParams();
    const subject_id = id;

    useEffect(() => {
        if (!subject_id) return; // Only fetch if a subject_id is set

        const fetchSyllabus = async () => {
            setLoading(true);
            try {
                const student_board_id = user.student_board_id
                const student_grade_id = user.student_grade_id

                const studentData = {
                    boardId: student_board_id,
                    gradeId: student_grade_id,
                    subject_id: subject_id, // Use the subject_id state
                };

                const response = await get_Student_subject_syllabus_list_api(
                    studentData
                );

                if (response.statusCode === 201) {
                    setSyllabusData(response.data); // Store syllabus data
                } else {
                    console.error("Error fetching syllabus:", response.status);
                }
            } catch (error) {
                console.error("Error fetching syllabus:", error);
            }
            setLoading(false);
        };

        fetchSyllabus();
    }, [subject_id]); // Dependency array ensures the effect runs when subject_id changes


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
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-4">


                        <a href="/academy/assessment" className="small text-dark text-decoration-none"><i className="fa-solid fa-arrow-left me-2 small"></i>Back</a>
                        <div className="mt-4">
                            <strong style={{ color: '#170645', fontSize: '18px' }}>Assessment : {title}</strong>

                        </div>

                        <div>



                            <div className="mt-4">
                                <div className="accordion" id="accordionExample">
                                    {Array.isArray(syllabusData) ? (
                                        <div className="accordion" id="accordionExample">
                                            {syllabusData.map((chapter, index) => (
                                                <div
                                                    key={index}
                                                    className="accordion-item border-0 shadow-sm mb-4"
                                                >
                                                    <h2
                                                        className="accordion-header"
                                                        id={`heading${index}`}
                                                    >
                                                        <button
                                                            className={`accordion-button fw-bold fs-7 ${index === 0 ? "" : "collapsed"
                                                                }`}
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target={`#collapse${index}`}
                                                            aria-expanded={index === 0 ? "true" : "false"}
                                                            aria-controls={`collapse${index}`}
                                                            style={{
                                                                backgroundColor: "#170645",
                                                                color: "#fff",
                                                                padding: "16px 20px",
                                                                fontSize: "18px",
                                                            }}
                                                        >
                                                            {" "}
                                                            {`${chapter.chapterName}`}
                                                        </button>
                                                    </h2>
                                                    <div
                                                        id={`collapse${index}`}
                                                        className={`accordion-collapse collapse ${index === 0 ? "show" : ""
                                                            }`}
                                                        aria-labelledby={`heading${index}`}
                                                        data-bs-parent="#accordionExample"
                                                    >
                                                        <div className="accordion-body p-4">
                                                            {chapter.subtitles &&
                                                                chapter.subtitles.length > 0 ? (
                                                                chapter.subtitles.map((sub, subIndex) => (
                                                                    <div
                                                                        key={subIndex}
                                                                        className="d-flex align-items-center mb-3 p-3"
                                                                        style={{
                                                                            backgroundColor: "#f8f9fa",
                                                                            borderLeft: "5px solid #170645",
                                                                            borderRadius: "5px",
                                                                            padding: "10px",
                                                                        }}
                                                                    >
                                                                        <span
                                                                            className="fw-bold text-dark me-3"
                                                                            style={{ fontSize: "16px" }}
                                                                        >
                                                                            {sub.sub_heading}:
                                                                        </span>
                                                                        <a
                                                                            className="text-decoration-none"
                                                                            style={{
                                                                                fontSize: "16px",
                                                                                color: "#2E1E57",
                                                                                fontWeight: "600",
                                                                                cursor: "pointer", // Optional to indicate interactivity
                                                                            }}
                                                                        >
                                                                            {sub.sub_title} 📄
                                                                        </a>

                                                                    </div>
                                                                ))
                                                            ) : (
                                                                <p className="text-muted">
                                                                    No subtitles available
                                                                </p>
                                                            )}

                                                            {/* Q/A Button Section */}
                                                            <div className="d-flex justify-content-between">
                                                                {chapter.question_answerFiles &&
                                                                    chapter.question_answerFiles.length > 0 && (

                                                                        <div className="text-start mt-3">

                                                                        </div>
                                                                    )}

                                                                <div className="text-end">
                                                                    <a
                                                                        href={`/academy/assessment-subject/assessment_detail?sub=${subject_id}&chapter=${chapter._id}&test=${chapter.testId}`}
                                                                        className="btn  px-4 py-2 mt-3"
                                                                        style={{
                                                                            background: "#170645",
                                                                            borderRadius: "6px",
                                                                            fontSize: "15px",
                                                                            fontWeight: "semibold",
                                                                            color: "#fff",
                                                                        }}
                                                                    >
                                                                        Start Test 📝
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-center text-muted">
                                            No syllabus data available
                                        </p>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div> 
        </>
       
    );

};
export default Assessment_Subject;