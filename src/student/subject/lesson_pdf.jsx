import React from "react";
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";

const Lesson_Pdf = () => {
    const navigate = useNavigate();
    const [isToggled, setIsToggled] = React.useState(false);

     const location = useLocation()
        const subject_id = location?.state?.subjectId
        const chapter_id = location?.state?.chapterId
        const test_id = location?.state?.testId
    
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    
    const fileUrl = new URLSearchParams(location.search).get('fileUrl');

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
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        {/* Header Buttons Section */}
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            {/* Back Button (Left) */}
                            <div>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigate(-1);
                                    }}
                                    className="text-decoration-none text-black"
                                    style={{ fontSize: '14px' }}
                                >
                                    <i className="fa-solid fa-arrow-left me-2"></i> Back
                                </a>
                            </div>

                            {/* Read Syllabus Button (Center) */}
                            <div>
                                {/* <a
                                    href={fileUrl ? fileUrl : "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn px-4 py-2"
                                    style={{
                                        background: "#2E1E57",
                                        borderRadius: "6px",
                                        fontSize: "14px",
                                        fontWeight: "bold",
                                        color: "#fff",
                                        textDecoration: "none",
                                    }}
                                > */}
                                    {/* 📖 Read Syllabus */}
                                {/* </a> */}
                            </div>

                            <div className="text-center flex-grow-1">
                                <h5 className="fw-bold mb-0">Read Chapter</h5>
                            </div>

                            {/* Start Test Button (Right) */}
                            <div>
                                <div
                                    onClick={() => {
                                          navigate('/academy/assessment-subject/assessment_detail', { state: { chapterId: chapter_id, subjectId: subject_id, testId: test_id } })

                                    }}
                                    className="btn px-4 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                        borderRadius: "6px",
                                    }}
                                >
                                    📝 Start Test
                                </div>
                            </div>
                        </div>

                        {/* PDF Viewer Section */}
                        <div className="card bg-light my-4 p-2">
                            <div style={{ height: '100vh' }}>
                                {fileUrl ? (
                                    <iframe
                                        src={`${fileUrl}#toolbar=0&navpanes=0`}
                                        width="100%"
                                        height="100%"
                                        title="PDF Viewer"
                                    />
                                ) : (
                                    <p className="text-center">No PDF file found</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
        
    );
};

export default Lesson_Pdf;
