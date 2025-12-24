import React, { useState, useEffect } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const Recent_Activity = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [attempts, setAttempts] = useState(0);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };


  useEffect(() => {
    // Get the saved attempts from localStorage
    const savedAttempts = localStorage.getItem("mixedTestAttempts");

    // If savedAttempts is not null, set the value. If it's null, keep it as 0
    if (savedAttempts) {
      setAttempts(parseInt(savedAttempts, 10)); // Convert to integer
    }
  }, []);

  useEffect(() => {
    // Function to format the time as "12:00 PM 06 Jan 2025"
    const formatTime = (date) => {
      const options = {
        hour: "2-digit",
        minute: "2-digit",
        year: "numeric",
        month: "short",
        day: "2-digit",
      };
      return date.toLocaleString("en-US", options);
    };

    // Get the current system time
    const now = new Date();
    setCurrentTime(formatTime(now));

    // Optionally, you could update the time at intervals (every minute or so) if you want to show real-time updates
    const timer = setInterval(() => {
      setCurrentTime(formatTime(new Date()));
    }, 60000); // Update every minute

    // Cleanup interval when the component unmounts
    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    // Redirect to the "/resume" page (change the path as needed)
    navigate("/academy/assessment-subject/assessment_detail");
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <h5 className="my-3">Recent sssActivity</h5>
            <div className="card border-0 my-4 ">
              <div
                className="tab-pane fade active show  rounded-2"
                id="nav-home"
                role="tabpanel"
                aria-labelledby="nav-home-tab"
              >
                <div
                  class="table-responsive rounded-3"
                  style={{ border: "1px solid rgb(70, 12, 169)" }}
                >
                  <table
                    class="table mb-0 align-middle custom-table table-bordered"
                    style={{ border: "1px solid rgb(70, 12, 169)" }}
                  >
                    <thead>
                      <tr>
                        <th className="text-center">S.no</th>
                        <th className="text-center">Date and Time</th>
                        <th className="text-center">Syllabus</th>
                        <th className="text-center">Chapter</th>
                        <th className="text-center">Total Assessments</th>
                        <th className="text-center">Completed</th>
                        <th className="text-center">Action</th>
                        {/* <th>Action</th> */}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">1</td>
                        <td className="text-center">{currentTime}</td>
                        <td className="text-center">
                          <div class="d-flex align-items-center">
                            <img
                              src="https://m.media-amazon.com/images/I/91I3AJ659eL._AC_UF1000,1000_QL80_.jpg"
                              alt="Subject 1"
                              class="subject-image"
                            />
                            <span class="ms-2">Tamil</span>
                          </div>
                        </td>
                        <td className="text-center">01</td>
                        {/* <td className="text-center">Academics</td> */}

                        <td className="text-center">25 Questions</td>
                        <td className="text-center text-success">{attempts}</td>
                        <td className="text-center">
                          <button
                            className="btn rounded-3 btn-sm text-white px-3"
                            style={{ background: "#170645" }}
                            onClick={handleClick}
                          >
                            Resume
                          </button>
                        </td>
                      </tr>
                    </tbody>
                    {/* <tbody>
                                            <tr className="d-flex justify-content-center align-items-center">
                                                <td className="text-center" colSpan="3">
                                                    <div className="nav nav-tabs mb-3 custom-nav-tabs border-0" id="nav-tab" role="tablist">
                                                        <button
                                                            className="nav-link rounded-pill"
                                                            id="nav-profile-tab"
                                                            data-bs-toggle="tab"
                                                            data-bs-target="#nav-profile"
                                                            type="button"
                                                            role="tab"
                                                            aria-controls="nav-profile"
                                                            aria-selected="false"
                                                        >
                                                            Start to Test
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                         </tbody> */}
                  </table>
                </div>
                <div class="d-flex justify-content-end align-items-center me-4 mt-4">
                  <ul class="pagination pagination-sm">
                    <li class="page-item disabled">
                      <a class="page-link" href="#">
                        Previous
                      </a>
                    </li>
                    <li class="page-item">
                      <a class="page-link" href="#">
                        1
                      </a>
                    </li>
                    {/* <li class="page-item"><a class="page-link " href="#">2</a></li>
                                        <li class="page-item"><a class="page-link" href="#">3</a></li> */}
                    <li class="page-item disabled">
                      <a class="page-link" href="#">
                        Next
                      </a>
                    </li>
                  </ul>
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
export default Recent_Activity;
