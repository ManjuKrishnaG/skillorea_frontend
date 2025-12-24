import React from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useLocation } from "react-router-dom";

const Student_Term = () => {
    const [isToggled, setIsToggled] = React.useState(false);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
   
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
                        <h5>Chapter 2</h5> 
                        <div className="mt-4">
                            <ul className="d-flex p-0">
                                <li className="small d-flex align-items-center"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>
                                <li className="mx-4 small d-flex align-items-center"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>12 lessons</li>
                                <li className="small d-flex align-items-center"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>12 Tests</li>
                            </ul>

                        </div>

                        <div>

                            <div class=" mt-4">
                                <div class="accordion" id="accordionExample">
                                    <div class="accordion-item">
                                        <h2 class="accordion-header" id="heading</h2>One">
                                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                Chapter 1
                                            </button>
                                        </h2>
                                        <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <ul>
                                                    <li>
                                                        <p><a href="/academy/syllabus/term-2/lesson" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>
                                                            </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header" id="headingTwo">
                                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                Chapter 2
                                            </button>
                                        </h2>
                                        <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <ul>
                                                    <li>
                                                        <p><a href="/dashboard" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>
                                                        </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="accordion-item">
                                        <h2 class="accordion-header" id="headingThree">
                                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Chapter 3
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <ul>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>3 Chapters</li>

                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>10 Questions</li>

                                                        </p>
                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                        {/* Live Support */}
                        <i class="fas fa-headset"></i>
                    </button>
                </div>
            </div>
        </div>
        </>
       
    );

};
export default Student_Term;