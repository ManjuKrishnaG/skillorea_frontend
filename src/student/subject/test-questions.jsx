
import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import axios from 'axios';
import Confetti from "react-confetti";
import Success_Gif from "../../assets/images/icons/success_gif.gif";
import Animation_New from "../../assets/images/icons/animation_new.gif";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";

const Test_Question = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [userAnswers, setUserAnswers] = useState([]);
    const [score, setScore] = useState(null);
    const [rewardPoints, setRewardPoints] = useState(0);
    const [timer, setTimer] = useState(20 * 60); 
    const [questionsToDisplay, setQuestionsToDisplay] = useState([]);
    const timerRef = useRef(null);
        const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
    
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const questions = [
        {
            type: "fill-in-the-blank",
            question: "The smallest 7-digit number is ___.",
            answer: "1,000,000"
        },
        {
            type: "multiple-choice",
            question: "What is the largest 8-digit number?",
            options: ["99,999,999", "10,000,000", "1,000,000"],
            answer: "99,999,999"
        },
        {
            type: "true-false",
            question: "The place value of 5 in 7005380 is Five Thousand.",
            answer: "true"
        },
        {
            type: "fill-in-the-blank",
            question: "The expanded form of the number 76,70,905 is ___.",
            answer: "70,00,000 + 6,00,000 + 70,000 + 900 + 5"
        },
        {
            type: "multiple-choice",
            question: "In the Indian System of Numeration, the number 67999037 is written as ___?",
            options: ["6,79,99,037", "67,99,90,37", "6,799,9037"],
            answer: "6,79,99,037"
        },
        {
            type: "true-false",
            question: "The number 8,00,000 is greater than 7,99,999.",
            answer: "true"
        },
        {
            type: "multiple-choice",
            question: "What is the successor of 99,999?",
            options: ["100,000", "99,998", "10,000"],
            answer: "100,000"
        },
        {
            type: "fill-in-the-blank",
            question: "The predecessor of 1,00,000 is ___.",
            answer: "99,999"
        },
        {
            type: "true-false",
            question: "The digit in the tens place of 56,789 is 8.",
            answer: "false"
        },
        {
            type: "multiple-choice",
            question: "Which is the largest 5-digit number?",
            options: ["10,000", "99,999", "1,00,000"],
            answer: "99,999"
        },
        // Additional questions
        {
            type: "fill-in-the-blank",
            question: "The greatest 5-digit number is ___.",
            answer: "99,999"
        },
        {
            type: "multiple-choice",
            question: "Which number is the smallest?",
            options: ["12,345", "1,234", "123,456"],
            answer: "1,234"
        },
        {
            type: "true-false",
            question: "The number 10,000 is greater than 1,000.",
            answer: "true"
        },
        {
            type: "fill-in-the-blank",
            question: "The expanded form of 65,309 is ___.",
            answer: "60,000 + 5,000 + 300 + 9"
        },
        {
            type: "multiple-choice",
            question: "What is the predecessor of 10,000?",
            options: ["9,999", "10,001", "9,000"],
            answer: "9,999"
        },
        {
            type: "true-false",
            question: "The number 999 is a 3-digit number.",
            answer: "true"
        },
        {
            type: "fill-in-the-blank",
            question: "The largest 6-digit number is ___.",
            answer: "999,999"
        },
        {
            type: "multiple-choice",
            question: "Which of the following is the smallest 4-digit number?",
            options: ["1,234", "2,000", "1,000"],
            answer: "1,000"
        },
        {
            type: "true-false",
            question: "The place value of 9 in 123,456 is 90,000.",
            answer: "false"
        },
        {
            type: "fill-in-the-blank",
            question: "The expanded form of 45,789 is ___.",
            answer: "40,000 + 5,000 + 700 + 80 + 9"
        },
        {
            type: "multiple-choice",
            question: "Which number is greater than 100,000?",
            options: ["90,000", "150,000", "100,000"],
            answer: "150,000"
        },
        {
            type: "true-false",
            question: "The number 123,456 is a 6-digit number.",
            answer: "true"
        },
        {
            type: "multiple-choice",
            question: "What is the predecessor of 99,999?",
            options: ["100,000", "99,998", "99,999"],
            answer: "99,998"
        },
        {
            type: "fill-in-the-blank",
            question: "The smallest 6-digit number is ___.",
            answer: "100,000"
        },
        {
            type: "true-false",
            question: "The digit in the hundreds place of 87,654 is 7.",
            answer: "false"
        },
        {
            type: "multiple-choice",
            question: "Which number is equal to 1,000,000?",
            options: ["100,000", "1,000,000", "10,000,000"],
            answer: "1,000,000"
        },

        {
            type: "fill-in-the-blank",
            question: "The greatest 4-digit number is ___.",
            answer: "9,999"
        },
        {
            type: "multiple-choice",
            question: "Which of the following is the largest 3-digit number?",
            options: ["999", "1,000", "9999"],
            answer: "999"
        },
        {
            type: "true-false",
            question: "The number 5,678 is greater than 6,789.",
            answer: "false"
        },
        {
            type: "fill-in-the-blank",
            question: "The expanded form of 23,567 is ___.",
            answer: "20,000 + 3,000 + 500 + 60 + 7"
        }
    ];
    
    
    

    // Shuffle the questions and select a random 10 questions
    const getRandomQuestions = () => {
        const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
        return shuffledQuestions.slice(0, 10); // Select 10 random questions
    };

    useEffect(() => {
        initializeTest();
        // Load the reward points from localStorage when the component is mounted
        const storedRewardPoints = localStorage.getItem('rewardPoints');
        if (storedRewardPoints) {
            setRewardPoints(parseInt(storedRewardPoints, 10));
        }

        return () => clearInterval(timerRef.current);
    }, []);

    const initializeTest = () => {
        setQuestionsToDisplay(getRandomQuestions());
        setUserAnswers(new Array(10).fill("")); // Set answers array for 10 questions
        setScore(null);
        setRewardPoints(0);
        setTimer(20 * 60);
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

   
// In your frontend code (e.g., React component or wherever the form is submitted)

const handleSubmit = async () => {
    // Check if all questions are answered
    const allFieldsFilled = questionsToDisplay.every((question, index) => userAnswers[index].trim() !== "");

    if (!allFieldsFilled) {
        const confirmSubmit = window.confirm("Some questions are unanswered. Are you sure you want to submit?");
        if (!confirmSubmit) return;
    }

    clearInterval(timerRef.current); // Stop the timer

    let points = 0;
    questionsToDisplay.forEach((question, index) => {
        if (userAnswers[index].trim().toLowerCase() === question.answer.toLowerCase()) {
            points += 1;
        }
    });

    setScore(points);
    const newRewardPoints = points; // 1 point = 1 INR
    setRewardPoints(newRewardPoints);


    const studentEmail = localStorage.getItem('userEmail'); // Get user's email
    const studentName = user.name; // Assuming user object exists with name

    try {
        const response = await axios.post('https://www.skilloreaapi.test.ktig.info/api/submit-test', {
            userEmail: studentEmail,
            studentName: studentName,
            score: points,
        });
        alert(`Test submitted successfully! Your score is: ${points}`);
    } catch (error) {
        console.error("Error submitting test:", error);
        alert("There was an error submitting your test.");
    }
};


    
    
    const renderQuestions = () => {
        return questionsToDisplay.map((question, index) => (
            <div key={index} className="mb-4">
                <h6 className="mb-2">
                    {index + 1}. {question.question}
                </h6>
                {question.type === "fill-in-the-blank" && (
                    <input
                        type="text"
                        className="form-control"
                        value={userAnswers[index]}
                        onChange={(e) => handleAnswerChange(index, e.target.value)}
                        disabled={score !== null}
                    />
                )}
                {question.type === "multiple-choice" && (
                    <div>
                        {question.options.map((option, optIndex) => (
                            <div key={optIndex} className="form-check">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name={`question-${index}`}
                                    value={option}
                                    onChange={(e) => handleAnswerChange(index, e.target.value)}
                                    disabled={score !== null}
                                />
                                <label className="form-check-label">{option}</label>
                            </div>
                        ))}
                    </div>
                )}
                {question.type === "true-false" && (
                    <div>
                        <div className="form-check">
                            <input
                                type="radio"
                                className="form-check-input"
                                name={`question-${index}`}
                                value="true"
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                disabled={score !== null}
                            />
                            <label className="form-check-label">True</label>
                        </div>
                        <div className="form-check">
                            <input
                                type="radio"
                                className="form-check-input"
                                name={`question-${index}`}
                                value="false"
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                disabled={score !== null}
                            />
                            <label className="form-check-label">False</label>
                        </div>
                    </div>
                )}
                {score !== null && (
                    <div
                        className={`mt-2 ${userAnswers[index].trim().toLowerCase() === question.answer.toLowerCase() ? "text-success" : "text-danger"}`}
                    >
                        {userAnswers[index].trim().toLowerCase() === question.answer.toLowerCase()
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
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };


    // confetti
    const [showConfetti, setShowConfetti] = useState(false);

    // Function to handle modal shown event
    const handleModalShown = () => {
        setShowConfetti(true);

        // Stop confetti after a certain amount of time (e.g., 10 seconds)
        setTimeout(() => {
            setShowConfetti(false);
        }, 5000); // Confetti will stay for 10 seconds
    };

    // Function to handle modal hidden event
    const handleModalHidden = () => {
        // Optional: You can hide the confetti immediately when the modal is closed
        setShowConfetti(false);
    };

    useEffect(() => {
        const modal = document.getElementById("congratsModal");

        // Add event listeners for modal show and hide
        modal.addEventListener("shown.bs.modal", handleModalShown);
        modal.addEventListener("hidden.bs.modal", handleModalHidden);

        // Clean up event listeners on unmount
        return () => {
            modal.removeEventListener("shown.bs.modal", handleModalShown);
            modal.removeEventListener("hidden.bs.modal", handleModalHidden);
    };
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
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
                        <div className="d-flex justify-content-between">
                            <span>
                                <a
                                    href="/academy/assessment-subject"
                                    className="text-decoration-none text-black"
                                    style={{ fontSize: "14px" }}
                                >
                                    <i className="fa-solid fa-arrow-left me-2"></i>Back
                                </a>
                                Lesson 1 : NUMBER
                            </span>

                            <div className="mb-4">
                                <strong>Time Remaining: </strong>
                                <span className="text-danger">{formatTime(timer)}</span>
                            </div>
                            {/* <span className="reward-point ms-3 bg-light px-xl-3 px-lg-1 py-1 rounded-2">
                                <i className="fa-solid fa-coins fs-6 me-1 text-warning"></i>
                                <span className="small">
                                    Reward Points: {rewardPoints.toString().padStart(4, "0")}
                                </span>
                            </span> */}
                        </div>

                   

                        <h5 className="my-3">1 Marks</h5>
                        <div className="container">
                        {renderQuestions()}
                            <div className="text-start mt-4">
                                {score === null ? (
                                    <button
                                        className="btn px-4 me-2"
                                    style={{ background: '#170645', color: '#fff', fontSize: '14px' }} data-bs-toggle="modal"
                                    data-bs-target="#congratsModal"
                                        onClick={handleSubmit}
                                    disabled={score !== null}
                                    >
                                        Submit
                                    </button>
                                ) : (
                                    <button
                                        className="btn px-4"
                                        style={{ background: '#6c757d', color: '#fff', fontSize: '14px' }}
                                        onClick={initializeTest}
                                    >
                                        Retake Test
                            </button>
                                )}
                            </div>
                            {score !== null && (
                                <div className="mt-4">
                                <h6>Your Score: {score} / 10</h6>

                                </div>
                            )}
                            {/* Confetti */}
                            {showConfetti && (
                                <Confetti
                                    width={window.innerWidth} // Full page width
                                    height={window.innerHeight} // Full page height
                                    numberOfPieces={1050} // Moderate number of confetti
                                    gravity={0.1} // Slow falling speed
                           F         wind={0} // No horizontal movement
                                    recycle={false} // Confetti stops after animation
                                    style={{
                                        position: "fixed", // Fixed position to keep it in front of the screen
                                        top: 0,
                                        left: 0,
                                        zIndex: 1060, // Ensure it's above the modal
                                    }}
                                />
                            )}



                            {/* Modal */}
                            <div
                                className="modal fade"
                                id="congratsModal"
                                tabIndex="-1"
                                aria-labelledby="exampleModalLabel"
                                aria-hidden="true"
                                style={{ backgroundColor: "#170645" }}
                            >
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content p-0" style={{ backgroundColor: "fff" }}>
                                        {/* <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">
                    Congratulations!
                </h5>
                <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                ></button>
            </div> */}
                                        <div className="modal-body">
                                            {/* <img src={Animation_New} alt="" className="img-fluid" /> */}
                                            <div class="dummy-positioning d-flex">
                                                <div class="wrapper-2"></div>
                                                <div class="success-icon">
                                                    <div class="wrapper"></div>
                                                    <div class="success-icon__tip"></div>
                                                    <div class="success-icon__long"></div>
                                                </div>

                                            </div>
                                        <h3 className="text-center mt-2">Awesome</h3>
                                            <p className="text-center"> You did it! 🎉</p>
                                           </div>
                                        <div className="modal-footer d-flex justify-content-evenly">
                                            <button class="btn draw-border" data-bs-dismiss="modal">Close</button>
                                            <button class="btn draw-border">Retest</button>
                                            <button class="btn draw-border">Revision</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        </>

        
    );
};

export default Test_Question;
