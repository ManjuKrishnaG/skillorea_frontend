import React from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";

const Self_Learning_Pdf = () => {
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
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        <a href="/tuition/self-learning/subject" className="text-decoration-none text-black" style={{ color: '#170645', fontSize: '16px' }}><i className="fa-solid fa-arrow-left me-2"></i>
                            Back1</a>
                        <div className="d-flex justify-content-between mt-3 fs-6">
                            <span className="align-content-center"> Chapter 1: Lorem, ipsum dolor sit amet consectetur adipisicing elit.</span>
                            <a href="/tuition/self-learning/subject/pdf/video" className="btn px-4 py-2" style={{ background: '#170645', color: '#fff', fontSize: '14px' }}>Recorded Video</a>

                        </div>
                        <div className="card bg-light my-4 p-2">

                        </div>
                    </div>
                    {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
                        <i class="fas fa-headset"></i>
                    </button> */}
                    <label for="chatbotToggle" class="chatbot-icon" title="Chat with us!">🤖</label>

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
                    </div>
                </div>
            </div>
        </div>
    );

};
export default Self_Learning_Pdf;