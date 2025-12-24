import React from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";

const Self_Learning_Subject = () => {
    const [isToggled, setIsToggled] = React.useState(false);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };


    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-4">


                        <a href="/tuition/self-learning" className="small text-dark text-decoration-none"><i className="fa-solid fa-arrow-left me-2 small"></i>Back</a>
                        <div className="mt-4">
                            <strong style={{ color: '#170645', fontSize: '18px' }}>Self Learning : English</strong>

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
                                                        <p><a href="#" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>
                                                        </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-success bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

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
                                                        <p><a href="#" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>
                                                        </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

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
                                                        <p><a href="#" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>
                                                        </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Lesson 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

                                                        </p>

                                                    </li>

                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header" id="headingFour">
                                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                Recorded Videos
                                            </button>
                                        </h2>
                                        <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <ul>
                                                    <li>
                                                        <p><a href="/tuition/self-learning/subject/pdf" className="text-decoration-none text-dark">
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Video 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>
                                                        </a>
                                                        </p>

                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Video 1: Test
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

                                                        </p>
                                                    </li>
                                                    <li>
                                                        <p>
                                                            <i class="fa-regular fa-circle-check text-muted bg-white me-2"></i> Video 1: Lorem ipsum dolor sit amet consectetur.
                                                            <li className="small d-flex align-items-center ms-4"><i className="fa-solid fa-circle me-2" style={{ fontSize: '7px', color: '#170645' }}></i>19 Pages</li>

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
export default Self_Learning_Subject;