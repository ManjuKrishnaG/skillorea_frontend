import React, { useState, useEffect } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/std_sidebar.jsx";
import "../../styles/dashboard.css";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";

const Start_Test = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    
    // Function to update time every second
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date().toLocaleString());
        }, 1000); // Update every second

        return () => clearInterval(interval); // Cleanup interval on component unmount
    }, []);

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
                <Std_Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        <div className="d-flex justify-content-between">
                            <span>
                                <a href="/academy/syllabus/term-1" className="text-decoration-none text-black" style={{ fontSize: '14px' }}>
                                    <i className="fa-solid fa-arrow-left me-2"></i> Back
                                </a> 
                                Chapter 1:NUMBER
                            </span>
                        </div>
                        <h5 className="my-3">Test your knowledge</h5>
                        <div className="card bg-light border-0 my-4 p-3">
                            <h6 className="text-primary mt-2">Test details</h6>

                            <div className="row my-3">
                                <div className="col">
                                    <p className="mb-0">Start Date & Time</p>
                                    <span className="text-muted small">Jan 5, 10:15 am</span>
                                </div>
                            </div>

                            {/* Display System Time */}
                            <div className="row my-3">
                                <div className="col">
                                    <p className="mb-0">Current System Time</p>
                                    <span className="text-muted small">{currentTime}</span>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-3">     
                                    <div className="mb-1">
                                        <label htmlFor="inputState" className="form-label">Question Type</label>
                                        <select id="inputState" className="form-select" style={{ backgroundColor: "transparent", border: "1px solid #143658" }}>
                                            <option value="" selected>Select Question Type</option>
                                            <option value="male">1 Mark</option>
                                            <option value="female">2 Mark</option>
                                            <option value="others">5 Mark</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="text-end mt-4">
                                <a href="/academy/syllabus/term-2/lesson/start-test/test-question" className="btn px-4" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}>Start Test</a>
                            </div>
                        </div>

                    </div>
                    
                </div>
            </div>
        </div>
        </>
     
    );
};

export default Start_Test;
