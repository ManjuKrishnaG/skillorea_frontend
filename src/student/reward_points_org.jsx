import React, { useState, useEffect } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import "../styles/dashboard.css";
import { reward_point_mail } from "../api_services/apiService.js";
import { toastSuccess, toastError } from "../utils/toastUtils.js";
import { Modal } from "bootstrap";

const Reward_Points = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const [highestScore, setHighestScore] = useState(0);
  const [currentTime, setCurrentTime] = useState("");
  const [attempts, setAttempts] = useState(0);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };


  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const now = new Date();
    const options = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    };
    setCurrentTime(now.toLocaleString("en-US", options));
  }, []);


  useEffect(() => {
    const savedHighestScore = localStorage.getItem("highestScore");
    setHighestScore(savedHighestScore ? parseInt(savedHighestScore) : 0);
  }, []);
  

  const handleButtonClick = async () => {
    const payload = {
      userEmail: "testingm437@gmail.com",
      studentName: "Vignesh",
      score: "50",
    };

    try {
      // Call the API with the payload
      const res = await reward_point_mail(payload);

      // Check response status
      if (res.data.statusCode == 201) {
        toastSuccess(res.data.message);
        // Fetch the modal element using its ID
        const modalElement = document.getElementById("exampleModal");
        // Use Bootstrap's Modal API to close the modal
        const modalInstance = Modal.getInstance(modalElement); // Using the imported Modal class
        if (modalInstance) {
          modalInstance.hide(); // Close the modal
        }
        //   setResponse('Success: ' + res.data.message); // Adjust according to your API response format
      } else {
        toastError(res.data.message);
        //   setError('Failure: ' + res.data.message); // Adjust according to your API response format
      }
    } catch (error) {
      // toastError(res.data.message)
      // setError('An error occurred: ' + error.message);
    }
  };

  useEffect(() => {
    const savedHighestScore = localStorage.getItem("highestScore");
    setHighestScore(savedHighestScore ? parseInt(savedHighestScore) : 0);
  }, []);
  
  
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex justify-content-between">
              <span>
                <h5 className="">Reward Points</h5>
              </span>
              <a
                href="#"
                className="btn px-4"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                style={{
                  background: "#170645",
                  color: "#fff",
                  fontSize: "14px",
                }}
              >
                Enhance Cash
              </a>
            </div>
            <span>
              <p className="mt-3">
                <span style={{ fontWeight: 600 }}>
                  Your Highest reward point February:
                </span>{" "}
                <span style={{ color: "#EE9C00" }} className="fw-semibold">
                  {highestScore.toString().padStart(3, "0")}{" "}
                  {/* Display points as zero-padded 4 digits */}
                </span>
              </p>
            </span>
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
                        <th className="text-center">Total Assessment</th>
                        <th className="text-center">Completed</th>
                        <th className="text-center text-warning">
                          Earned Points
                        </th>
                        {/* <th>Action</th> */}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">1.</td>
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
                        <td className="text-center">25 Questions</td>
                        <td className="text-center text-success">{attempts}</td>
                        <td className="text-center text-warning">
                          {" "}
                          {highestScore.toString().padStart(3, "0")}{" "}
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
                    <li class="page-item">
                      <a class="page-link" href="#">
                        Previous
                      </a>
                    </li>
                    <li class="page-item">
                      <a class="page-link" href="#">
                        1
                      </a>
                    </li>
                    {/* <li class="page-item">
                      <a class="page-link " href="#">
                        2
                      </a>
                    </li> */}
                    {/* <li class="page-item">
                      <a class="page-link" href="#">
                        3
                      </a>
                    </li> */}
                    <li class="page-item disabled">
                      <a class="page-link" href="#">
                        Next
                      </a>
                    </li>
                  </ul>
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
      <div
        class="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content px-3 py-2">
            <div class="modal-header">
              <p className="mb-0 fw-semibold">
                Your Total Reward Points:{" "}
                <span className="total-point fw-semibold fs-5">
                  {highestScore.toString().padStart(3, "0")}
                </span>
              </p>

              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <div className="row">
                  <div className="col">
                    <label for="rewardPointsInput" class="form-label small">
                      Enter Reward Points
                    </label>
                  </div>
                  <div className="col">
                    <input
                      type="number"
                      class="form-control"
                      id="rewardPointsInput"
                      placeholder="1000"
                    />
                  </div>
                </div>
                <small class="info-text small">
                  Enter the number of reward points you want to convert into
                  cash.
                </small>
              </div>
              <div class="mb-3">
                <p
                  className="text-success small"
                  style={{ background: "transparent" }}
                >
                  1 Reward point = 1 Indian Rupee
                </p>
                <p className="small">
                  You will get: <span class="fw-semibold">Rs.1000</span>
                </p>
              </div>
              <div class="mt-4">
                <p className="small">Saved Account</p>
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="radio"
                    name="savedAccount"
                    id="savedAccount1"
                  />
                  <label class="form-check-label small" for="savedAccount1">
                    xxxx xxxx xxxx 1239
                  </label>
                </div>
              </div>
              <div className="mt-3">
                <a
                  href="#"
                  class="text-decoration-none mt-4 small"
                  style={{ color: "#170645" }}
                >
                  + Add New Account
                </a>
              </div>
            </div>
            <div class="modal-footer justify-content-center">
              <a
                onClick={handleButtonClick}
                className="btn px-5"
                style={{
                  background: "#170645",
                  color: "#fff",
                  fontSize: "14px",
                }}
              >
                Withdraw
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Reward_Points;
