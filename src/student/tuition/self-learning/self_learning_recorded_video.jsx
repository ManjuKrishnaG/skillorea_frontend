import React from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";

const Self_Learning_Recorded_Video = () => {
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
                        <a href="/tuition/self-learning/subject/pdf" className="text-decoration-none text-black" style={{ color: '#170645', fontSize: '16px' }}><i className="fa-solid fa-arrow-left me-2"></i>
                            Back</a>
                        <div className="d-flex justify-content-between mt-3 fs-6">
                            <span className="align-content-center"> Chapter 1: Lorem, ipsum dolor sit amet consectetur adipisicing elit.</span>


                        </div>
                        <div className="card bg-light my-4 rounded-3 p-3 bg-light border-0 bbg-white">
                            <div class="ratio ratio-16x9">
                                <iframe src="https://www.youtube.com/embed/zpOULjyy-n8?rel=0" title="YouTube video" allowfullscreen=""></iframe>
                            </div>
                            <p className="mt-5">
                                <h6>Transcript</h6>
                                <div className="container">
                                    <p className="small mt-3">
                                        Lorem ipsum dolor sit amet consectetur. Elementum consectetur purus dolor eget orci mus. Sem platea accumsan sapien porttitor arcu posuere consequat et. Odio semper leo et a quis feugiat hac malesuada amet. Metus etiam eu enim eget sed iaculis cras. Facilisis tincidunt pretium sed quis malesuada commodo euismod. Id egestas amet sollicitudin morbi feugiat. Dignissim integer elementum libero non. Tempor arcu ut dui egestas fermentum magna in non. Urna sit leo pharetra est vestibulum tincidunt vitae pulvinar odio. Amet nunc suscipit vitae viverra volutpat vel. Ut at pellentesque ut mi eget auctor id ultricies lorem.
                                        Ac quis mattis pellentesque feugiat sed turpis ultricies. Facilisis adipiscing a tellus fusce amet blandit facilisis nunc. Id ante duis bibendum erat convallis ultrices mauris at. In mus ullamcorper donec sed magna dolor sit urna. Risus mi quis sit eget. Viverra tellus blandit leo nulla non cursus orci. Sed dui ut elementum sapien vitae amet scelerisque et. Risus vel libero quis amet volutpat neque id felis. Blandit in sit amet nunc. Tristique est porta at urna viverra imperdiet vulputate.
                                        Condimentum ipsum accumsan et maecenas sapien aliquam pretium natoque. Vel sodales libero neque turpis. Ac ac consectetur magna euismod pellentesque dolor massa. Adipiscing nulla tincidunt aliquam tempus euismod ac. Nulla leo ipsum ornare enim vitae donec elit non nibh. Ullamcorper turpis enim diam id morbi mi. Et sed duis et turpis consectetur consequat eget. Et viverra viverra sed risus aenean sapien auctor. Nulla semper risus neque sit mauris dignissim ante nunc. Massa urna vel mauris proin faucibus. Adipiscing vitae habitasse placerat morbi tellus eleifend urna enim lectus. Magna neque posuere semper aenean. In bibendum nam dui amet habitasse tristique nulla.
                                    </p>
                                </div>
                            </p>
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
export default Self_Learning_Recorded_Video;