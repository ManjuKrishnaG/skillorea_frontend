import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import Confetti from "react-confetti";
import PartyPopper from "../../assets/images/icons/party-popper.gif";
import Tesseract from "tesseract.js"; // Import Tesseract.js for OCR
import { useNavigate } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";


const TwoMarkTest = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(null);
  const [timer, setTimer] = useState(15 * 60); // 20 minutes
  const [rewardPoints, setRewardPoints] = useState(0);
  const [randomQuestions, setRandomQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [modalScore, setModalScore] = useState(null);
  const timerRef = useRef(null);
  const fileInputRef = useRef(null); // Ref for file input
  const navigate = useNavigate();
      const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
  
  // Speech Recognition initialization
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // src/data/questionsData.js
  const questions = [
    {
      type: "fill-in-the-blank",
      question:
        "A student multiplied 7236 by 65 instead of multiplying by 56. By how much was his answer greater than the correct answer?",
      answer: "65124",
    },
    {
      type: "fill-in-the-blank",
      question:
        "To stitch a shirt, 2 m 15 cm cloth is needed. Out of 40 m cloth, how many shirts can be stitched and how much cloth will remain?",
      answer: "18 shirts and 1 m 30 cm of cloth",
    },
    {
      type: "fill-in-the-blank",
      question:
        "Medicine is packed in boxes, each weighing 4 kg 500g. How many such boxes can be loaded in a van which cannot carry beyond 800 kg?",
      answer: "177 boxes",
    },
    {
      type: "fill-in-the-blank",
      question:
        "The distance between the school and a student’s house is 1 km 875 m. Every day, she walks both ways. Find the total distance covered by her in six days.",
      answer: "22,500 meters",
    },

    {
      question:
        "How many ten thousands are there in the smallest 6-digit number?",
      type: "fill-in-the-blank",
      answer: "10",
    },
  ];

  const getRandomQuestions = () => {
    const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    return shuffledQuestions.slice(0, 5); // Select 5 random questions
  };

  useEffect(() => {
    initializeTest();
    return () => clearInterval(timerRef.current);
  }, []);

  const initializeTest = () => {
    setUserAnswers(new Array(5).fill(""));
    setScore(null);
    setRewardPoints(0);
    setTimer(15 * 60);
    setRandomQuestions(getRandomQuestions());
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(); // Auto-submit when time runs out
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  const handleAnswerChange = (index, value) => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[index] = value;
    setUserAnswers(updatedAnswers);
  };

  const handleVoiceInput = (index) => {
    recognition.start();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleAnswerChange(index, transcript);
    };
  };

  const handleImageUpload = (event, index) => {
    const file = event.target.files[0];
    if (file) {

      Tesseract.recognize(file, "eng", {
        logger: (m) => console.log(m), // Logs OCR progress
      })
        .then(({ data: { text } }) => {

          // Split extracted text by new lines and trim each line
          const extractedAnswers = text
            .split("\n")
            .map((answer) => answer.trim());

          // Update userAnswers state with all extracted answers, handling multiple lines
          const updatedAnswers = [...userAnswers];
          updatedAnswers[index] = extractedAnswers.join(" "); // Join lines if multiple lines are returned

          setUserAnswers(updatedAnswers); // Update answers state with extracted text
        })
        .catch((error) => {
          console.error("OCR extraction failed: ", error);
        });
    }
  };

  const handleSubmit = () => {
    clearInterval(timerRef.current);
    let points = 0;
  
    // Calculate points based on user answers
    randomQuestions.forEach((question, index) => {
      if (question.type === "fill-in-the-blank") {
        if (userAnswers[index].toLowerCase() === question.answer.toLowerCase()) {
          points += 1;
        }
      }
    });
  
    // Get current time and validate time ranges
    const currentDate = new Date();
    const currentHour = currentDate.getHours(); // Get the current hour (0-23)
    const today = currentDate.toISOString().split("T")[0]; // Get today's date (YYYY-MM-DD)
  
    // Allowed time ranges: 5-7 AM and 6-9 PM
    const isMorning = currentHour >= 5 && currentHour < 12;
    const isEvening = currentHour >= 18 && currentHour < 21;
  
    if (isMorning || isEvening) {
      // Retrieve attempt data from localStorage
      const storedData = JSON.parse(localStorage.getItem("testAttempts")) || {};
  
      // Reset attempts if the date has changed
      if (storedData[today] === undefined) {
        storedData[today] = {
          highestScore: points, // Store current score as the highest for the day
          attempts: [{ time: currentDate.toLocaleTimeString(), score: points }], // Add first attempt
        };
      } else {
        // Update the attempts and highest score for today
        const todayData = storedData[today];
        todayData.highestScore = Math.max(todayData.highestScore, points);
        todayData.attempts.push({ time: currentDate.toLocaleTimeString(), score: points });
      }
  
      // Save updated test attempts to localStorage
  
     
    } else {
      console.log(
        "Test results are not being stored as the current time is outside the allowed range."
      );
    }
  
    // Update state with the points
    setScore(points);
    setModalScore(points);
    setRewardPoints(points * 2);
    setShowConfetti(true);
  
    setTimeout(() => {
      setShowConfetti(false);
    }, 10000); // Confetti lasts for 10 seconds
  };
  

  const renderQuestions = () => {
    return randomQuestions.map((question, index) => (
      <div key={index} className="mb-4">
        <h6 className="mb-2">
          {index + 1}. {question.question}
        </h6>
        <div className="d-flex align-items-center">
          {/* Text Input */}
          <input
            type="text"
            className="form-control me-2"
            value={userAnswers[index]} // Display the entire extracted answer
            onChange={(e) => handleAnswerChange(index, e.target.value)}
            disabled={score !== null}
          />

          {/* Voice Input Button */}
          <button
            className="btn btn-outline-secondary"
            onClick={() => handleVoiceInput(index)}
            disabled={score !== null}
          >
            🎤
          </button>

          {/* Image Upload Button */}
          <label
            htmlFor={`image-upload-${index}`}
            className="btn btn-outline-secondary ms-2"
          >
            📷
          </label>
          <input
            type="file"
            id={`image-upload-${index}`}
            accept="image/*"
            onChange={(e) => handleImageUpload(e, index)} // Ensure correct function is called
            style={{ display: "none" }}
          />
        </div>

        {/* Answer validation after test submission */}
        {score !== null && (
          <div
            className={`mt-2 ${
              userAnswers[index].trim().toLowerCase() ===
              question.answer.toLowerCase()
                ? "text-success"
                : "text-danger"
            }`}
          >
            {userAnswers[index].trim().toLowerCase() ===
            question.answer.toLowerCase()
              ? "Correct answer"
              : `Wrong answer! Correct answer: ${question.answer}`}
          </div>
        )}
      </div>
    ));
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleModalShown = () => {
    setShowConfetti(true);
  };

  const handleModalHidden = () => {
    setShowConfetti(false);
  };

  const handleRetest = () => {
    navigate("/academy/assessment-subject/assessment_detail");
  };

  const handleRevision = () => {
    navigate("/academy/syllabus");
  };

  useEffect(() => {
    const modal = document.getElementById("congratsModal");
    modal.addEventListener("shown.bs.modal", handleModalShown);
    modal.addEventListener("hidden.bs.modal", handleModalHidden);
    return () => {
      modal.removeEventListener("shown.bs.modal", handleModalShown);
      modal.removeEventListener("hidden.bs.modal", handleModalHidden);
    };
  }, []);

  return (
    <>
      
      <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex justify-content-between">
              <span>
                <a
                  href="/academy/assessment-subject/assessment_detail"
                  className="text-decoration-none text-black"
                  style={{ fontSize: "14px" }}
                >
                  <i className="fa-solid fa-arrow-left me-2"></i>Back
                </a>
                {/* Lesson 1 : NUMBER */}
              </span>
              <div
                style={{
                  backgroundColor: "#170645",
                  borderRadius: "13px",
                  color: "white",
                  padding: "8px 20px",
                }}
              >
                {" "}
                <span className="fw-semibold">Time Left &nbsp; : &nbsp; </span>
                <strong>{formatTime(timer)}</strong>
              </div>
              {/* <strong>{formatTime(timer)}</strong> */}
            </div>
            {/* <h5 className="my-3">2 Marks</h5> */}
            <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
              {renderQuestions()}
              <div className="d-flex justify-content-between mt-4">
                <div>
                  {score === null ? (
                    <button
                      className="btn px-4 me-2 py-2"
                      style={{
                        background: "#170645",
                        color: "#fff",
                        fontSize: "14px",
                      }}
                      data-bs-toggle="modal"
                      data-bs-target="#congratsModal"
                      onClick={handleSubmit}
                    >
                      Submit
                    </button>
                  ) : (
                    <>
                      <button
                        className="btn draw-border me-2"
                        onClick={handleRetest}
                      >
                        Retest
                      </button>
                      <button
                        className="btn draw-border me-2"
                        onClick={handleRevision}
                      >
                        Revision
                      </button>
                    </>
                  )}
                </div>
                {score !== null && (
                  <div className="text-center">
                    <p>
                      You scored <strong>{score}</strong> out of{" "}
                      <strong>{randomQuestions.length}</strong>.
                    </p>
                  </div>
                )}
                <div>
                  {score !== null && (
                    <div className="">
                      <div className="score-card">
                        <p className="mb-0">
                          You have scored{" "}
                          <span className="highlight fs-4">{score}</span>
                          out of <span className="highlight fs-4">5</span>
                          <span className="emoji ms-1">
                            <img
                              src={PartyPopper}
                              alt=""
                              style={{ width: "35px", marginBottom: "13px" }}
                            />
                          </span>
                        </p>
                        <p>
                          You have earned
                          <span className="emoji ms-1">
                            <i
                              className="fa-solid fa-coins fs-6 me-1 text-warning"
                              style={{ backgroundColor: "transparent" }}
                            ></i>
                          </span>
                          <span className="highlight reward fs-4">
                            {rewardPoints}
                          </span>
                          <span className="reward"> Reward points</span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={window.innerWidth} // Full page width
          height={window.innerHeight} // Full page height
          numberOfPieces={1050} // Moderate number of confetti
          gravity={0.3} // Slow falling speed
          wind={0} // No horizontal movement
          recycle={false} // Confetti stops after animation
          style={{
            position: "fixed", // Fixed position to keep it in front of the screen
            top: 0,
            left: 0,
            zIndex: 1060, // Ensure it's above the modal
          }}
        />
      )}{" "}
      <div
        className="modal fade"
        id="congratsModal"
        tabIndex="-1"
        aria-hidden="true"
        style={{
          background: "rgb(16,4,47)",
          background:
            "linear-gradient(90deg, rgba(16,4,47,1) 21%, rgba(23,6,69,1) 46%, rgba(12,3,35,1) 78%, rgba(0,0,0,1) 100%)",
        }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-0" style={{ backgroundColor: "fff" }}>
            <div className="modal-body">
              <div class="dummy-positioning d-flex">
                <div class="wrapper-2"></div>
                <div class="success-icon">
                  <div class="wrapper"></div>
                  <div class="success-icon__tip"></div>
                  <div class="success-icon__long"></div>
                </div>
              </div>
              <h3 className="text-center mt-2 mb-0">Excellent!</h3>
              <p className="text-center mb-0 mt-2">
                You're just one step away from greatness—keep pushing, the best
                is yet to come!{" "}
                <span className="emoji ms-1">
                  <img
                    src={PartyPopper}
                    alt=""
                    style={{ width: "35px", marginBottom: "13px" }}
                  />
                </span>
              </p>
              <p className="text-center mt-4">
                Your Score: <strong>{modalScore}</strong> out of{" "}
                <strong>{questions.length}</strong>
              </p>
            </div>
            <div className="modal-footer d-flex justify-content-center pt-0">
              <button class="btn draw-border" data-bs-dismiss="modal">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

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
    </>
  
  );
};

export default TwoMarkTest;
