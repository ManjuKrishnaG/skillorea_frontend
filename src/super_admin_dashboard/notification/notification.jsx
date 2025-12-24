
import React from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/super_admin/dashboard.css";

const Notification_Detail_Super_Admin = () => {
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

                        <h5 className="my-3">Notification</h5>
                        <div class="mt-2">
                            <div class="card border border-0 p-3 shadow-sm">

                                <div class="list-group-item d-flex justify-content-between align-items-start">
                                    <div>
                                        <span class="badge bg-success">📢 Invite & Earn!</span>
                                        <p class="fw-bold mt-2"> Refer Friends & Earn Rewards! 💰</p>
                                        <p class="text-muted">Invite your friends and get amazing rewards! The more you refer, the more you earn. Start sharing now! 🚀</p>
                                        {/* <span class="text-danger fw-bold" style={{ backgroundColor: 'transparent' }}>Allen Deu</span> */}
                                    </div>
                                    <div class="text-muted small text-end">
                                        <i class="bi bi-clock"></i> 06 Feb 2025 at 10:30 AM
                                    </div>
                                </div>
                                <hr />
                                <div class="list-group-item d-flex justify-content-between align-items-start">
                                    <div>
                                        <span class="badge bg-warning text-dark">💰 Reward Redeemed!</span>
                                        <p class="fw-bold mt-2">Reward Collected! 🎉</p>
                                        <p class="text-muted">Congrats! Your reward has been successfully converted into money. Check your balance now! 💸</p>
                                        {/* <span class="text-danger fw-bold" style={{ backgroundColor: 'transparent' }}>Allen Deu</span> */}
                                    </div>
                                    <div class="text-muted small text-end">
                                        <i class="bi bi-clock"></i>  06 Feb 2025 at 9:30 AM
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
            <style>
                {`.badge.bg-purple {
    background-color: purple;
    color: white;
}
`}
            </style>
        </div>
    );

};
export default Notification_Detail_Super_Admin;	