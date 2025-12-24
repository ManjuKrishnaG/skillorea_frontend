import React, { useState, useEffect, useCallback, useRef } from "react";
import "../../../styles/dashboard.css";
import Confetti from "react-confetti";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { student_get_question_list, student_test_question_submit } from "../../../redux/student/testSlice.js";
import { useDispatch } from "react-redux";
import Tesseract from "tesseract.js";
import { FaCamera } from "react-icons/fa";
import { toastError } from "../../../utils/toastUtils.js";
import { useTrigger } from "../../../hooks/triggerHook.jsx";
import { useWindowSize } from "react-use";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { check_valid_test } from "../../../api_services/apiService.js";
import AI_Loader from "../../../utils/AiLoader.jsx";


const Test_Screen = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const location = useLocation();
  const { width, height } = useWindowSize();
  const { setTriggerFunction } = useTrigger();
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext();

  // Core test states
  const [testStarted, setTestStarted] = useState(false);
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState([]);


  // Timer states
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour
  const [timerDisplay, setTimerDisplay] = useState("60:00");
  const intervalRef = useRef(null);
  const timeLeftRef = useRef(3600);

  // Results states
  const [results, setResults] = useState([]);
  const [score, setScore] = useState(null);
  const [totalScore, setTotalScore] = useState(null);
  const [rewardPoints, setRewardPoints] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // UI states
  const [errorMessage, setErrorMessage] = useState('');
  const [answeredCount, setAnsweredCount] = useState(0);
  const [restrictions, setRestrictions] = useState(false);
  const [aiLoader, setAiLoader] = useState(false)
  const [aiErrorLoader, setAiErrorLoader] = useState(false)
  const [responseStatus, setResponseStatus] = useState(null);

  // Voice recognition states
  const [recognition, setRecognition] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [activeQuestionId, setActiveQuestionId] = useState(null);

  // Get URL parameters
  const chapter_id = searchParams.get('chapterId');
  const test_id = searchParams.get('testId');
  const subject_id = searchParams.get('subjectId');
  const chapterName = searchParams.get('chapterName');
  const numberOfQuestions = searchParams.get('numberOfQuestions');

  // Timer management
  useEffect(() => {
    if (!testStarted || testSubmitted || timeLeft <= 0) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        const newTime = prevTime - 1;
        timeLeftRef.current = newTime;
        setTimerDisplay(formatTime(newTime));

        if (newTime <= 0) {
          clearInterval(intervalRef.current);
          handleSubmit();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [testStarted, testSubmitted]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (timeLeft <= 0 && testStarted && !testSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, testStarted, testSubmitted]);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognitionInstance = new SpeechRecognition();
        recognitionInstance.lang = 'ta-IN';
        recognitionInstance.interimResults = true;
        recognitionInstance.continuous = true;
         recognitionInstance.onend = () => {
        // Restart recognition when it ends automatically
        console.log("Speech recognition stopped. Restarting...");
        recognitionInstance.start();
      };

      recognitionInstance.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          alert('Microphone permission denied.');
        }
      };
        setRecognition(recognitionInstance);
      }
    }
  }, []);

  // Check test validity
  useEffect(() => {
    const fetchValidTest = async () => {
      try {
        const valid = await check_valid_test();
        if (valid.statusCode !== 201) {
          setErrorMessage("Test time exceeded, reward points won't be calculated");
        }
      } catch (error) {
        setErrorMessage("Test time exceeded, reward points won't be calculated");
      }
    };
    fetchValidTest();
  }, []);

  // Fetch questions
  useEffect(() => {
    if (!testStarted) return;

    const fetchQuestions = async () => {
      setLoading(true);
      try {
        if (!subject_id || !chapter_id || !test_id || !user?.student_board_id || !user?.student_grade_id) {
          setLoading(false);
          return;
        }

        const formData = new FormData();
        formData.append("subjectId", subject_id);
        formData.append("chapterId", chapter_id);
        formData.append("boardId", user.student_board_id);
        formData.append("gradeId", user.student_grade_id);
        formData.append("testId", test_id);

        const response = await dispatch(student_get_question_list(formData));
        if (response?.payload?.statusCode === 201) {
          const data = response.payload.data.questions;
          const shuffledOrders = response.payload.data.shuffledOrder;
          
          const orderedQuestions = shuffledOrders.map((id) =>
            data.find((q) => q._id === id)
          );
          
          setQuestions(orderedQuestions);
          setRestrictions(true);
          setShuffledOrder(shuffledOrders);

        } else if (response?.payload?.statusCode === 400) {
          toastError(response.payload?.message);
          setErrorMessage(response.payload?.message);
          setTestStarted(false);
        }
      } catch (error) {
        console.error("Error fetching test details:", error);
      }
      setLoading(false);
    };

    fetchQuestions();
  }, [testStarted]);

  // Restrictions (fullscreen, keyboard blocking)
  useEffect(() => {
    if (!restrictions || testSubmitted) return;

    const requestFullscreen = () => {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
      }
    };

    const preventShortcuts = (event) => {
      const blockedKeys = ["u", "r", "s", "p", "o", "n", "j", "i", "c", "v", "x", "a", "z"];
      
      if (event.key === "Escape" || event.key === "F11") {
        event.preventDefault();
      }
      
      if (event.ctrlKey && blockedKeys.includes(event.key.toLowerCase())) {
        event.preventDefault();
      }
      
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "c") {
        event.preventDefault();
      }
    };

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
      return "";
    };

    requestFullscreen();
    window.addEventListener("keydown", preventShortcuts, true);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("keydown", preventShortcuts, true);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [restrictions, testSubmitted]);

  // Confetti cleanup
  useEffect(() => {
    if (showConfetti) {
      const timeout = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timeout);
    }
  }, [showConfetti]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerChange = (index, value, id, type, questionIndex) => {
    const mcqTypes = ["MCQ", "Choose the correct answer", "True/False"];
    const textTypes = ["Short Answer", "Long Answer"];

    const updatedAnswer = mcqTypes.includes(type)
      ? { questionId: id, selectedOptionIndex: index }
      : textTypes.includes(type)
        ? { questionId: id, answer: value }
        : {};
     const questionElement = document.getElementById(`question-${questionIndex}`);
      
      if (questionElement && questionElement.classList.contains("border-danger")) {
        questionElement.classList.remove("border-danger");
      }
    setUserAnswers((prevAnswers) => {
      const filteredAnswers = prevAnswers.filter((answer) => answer.questionId !== id);
      const newAnswers = [...filteredAnswers, updatedAnswer];
      setAnsweredCount(newAnswers.length);
      return newAnswers;
    });
  };

 const handleSubmit = async () => {
  setAiLoader(true); // Show loader immediately
  
  // Stop timer immediately
  if (intervalRef.current) {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  // Exit fullscreen if active
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  }

  if (testSubmitted) return;

  const currentTime = timeLeftRef.current;
  const timeTaken = 3600 - currentTime;

  try {
    setTestSubmitted(true);

    const formData = new FormData();
    formData.append("studentAnswers", JSON.stringify(userAnswers));
    formData.append("subjectId", subject_id);
    formData.append("testId", test_id);
    formData.append("chapterId", chapter_id);
    formData.append("boardId", user.student_board_id);
    formData.append("gradeId", user.student_grade_id);
    formData.append("shuffledOrder", JSON.stringify(shuffledOrder));
    formData.append("totalTimeTaken", formatTime(timeTaken));
    formData.append("timeRemaining", formatTime(currentTime));
    formData.append("isRevision", false)
    const response = await dispatch(student_test_question_submit(formData));
    
    if (student_test_question_submit.fulfilled.match(response)) {
      const data = response.payload.data;
      setAiLoader(false)

      setResponseStatus(data.statusCode || 200); // Use 200 for success
      setResults(data?.validatedAnswers || []);
      setTotalScore(data?.totalMarks || 0);
      setScore(data?.obtainedMarks || 0);
      setRewardPoints(data?.obtainedRewardPoints || 0);
      setShowModal(true);
      if (data?.obtainedMarks >= questions.length * 0.5) {
        setShowConfetti(true);
      }

      setTriggerFunction(prev => !prev);
    } 
    
    if (student_test_question_submit.rejected.match(response)) {
      setResponseStatus(response.payload?.statusCode || 500); // Default to 500 if no status
    }
  } catch (error) {
    console.error("Error submitting test:", error);
    setResponseStatus(500); // Set generic server error
    setTestSubmitted(false);
  }
};

// In your render/return:


  const handleVoiceInput = (questionId) => {
    if (!recognition) return;

    if (activeQuestionId === questionId && isListening) {
      recognition.stop();
      setIsListening(false);
      setActiveQuestionId(null);
      return;
    }

    if (isListening) {
      recognition.stop();
    }

    setActiveQuestionId(questionId);
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join(' ');

      const existingAnswer = userAnswers.find(ans => ans.questionId === questionId);
      const existingText = existingAnswer?.answer || '';
      const newText = existingText ? `${existingText} ${transcript}` : transcript;
      
      const question = questions.find(q => q._id === questionId);
      handleAnswerChange(null, newText, questionId, question?.questionType, );
    };

    recognition.onerror = () => {
      setIsListening(false);
      setActiveQuestionId(null);
    };

    recognition.onend = () => {
      if (activeQuestionId === questionId && isListening) {
        recognition.start();
      } else {
        setIsListening(false);
        setActiveQuestionId(null);
      }
    };

    recognition.start();
  };

  const handleImageUpload = (event, questionId) => {
    const file = event.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg"];
    if (!allowedTypes.includes(file.type)) {
      toastError("Only PNG and JPEG files are allowed!");
      return;
    }

    Tesseract.recognize(file, "eng")
      .then(({ data: { text } }) => {
        const existingAnswer = userAnswers.find(ans => ans.questionId === questionId);
        const existingText = existingAnswer?.answer || '';
        const newText = existingText ? `${existingText} ${text}` : text;
        
        const question = questions.find(q => q._id === questionId);
        handleAnswerChange(null, newText, questionId, question?.questionType);
      })
      .catch((err) => console.error("OCR Error:", err));
  };

  const validateAnswers = () => {
    let unansweredQuestions = [];

    questions.forEach((question, index) => {
      const answer = userAnswers.find((ans) => ans.questionId === question._id);
      const questionElement = document.getElementById(`question-${index}`);
      
      if (questionElement) {
        questionElement.classList.remove("border-danger");
      }

      const isTextQuestion = ["Short Answer", "Long Answer"].includes(question.questionType);
      const isMcqQuestion = ["MCQ", "Choose the correct answer", "True/False"].includes(question.questionType);

      if (isTextQuestion && (!answer || !answer.answer?.trim())) {
        unansweredQuestions.push(index);
        questionElement?.classList.add("border-danger");
      } else if (isMcqQuestion && (!answer || answer.selectedOptionIndex === undefined)) {
        unansweredQuestions.push(index);
        questionElement?.classList.add("border-danger");
      }
    });

    if (unansweredQuestions.length > 0) {
      document.getElementById(`question-${unansweredQuestions[0]}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  };

  // Test start screen
  if (!testStarted) {
    return (
      <div className="container py-5 min-vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="card shadow-lg p-5 w-100" style={{ maxWidth: "700px", borderRadius: "1.5rem" }}>
          <h2 className="text-center text-primary fw-bold mb-4">📘 Test Overview</h2>
          
          <table className="table table-hover table-bordered text-center align-middle">
            <thead className="table-primary">
              <tr>
                <th scope="col">Chapter Name</th>
                <th scope="col">Number of Questions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="fw-semibold">{chapterName}</span></td>
                <td><span className="fw-semibold">{numberOfQuestions}</span></td>
              </tr>
            </tbody>
          </table>

          <div className="text-center mt-4">
            <button 
              className="btn btn-success btn-lg px-5 py-2 fw-bold rounded-pill shadow-sm" 
              onClick={() => setTestStarted(true)}
            >
              🚀 Start Test
            </button>
          </div>
          
          {errorMessage && (
            <div className="alert alert-danger mt-3" role="alert">
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Activity Modal */}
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

      {/* Test Interface */}
      <div className="dashboard">
        {/* Header with Timer */}
        <div className="d-flex justify-content-between align-items-center" style={{ 
          backgroundColor: '#fff', 
          position: 'fixed', 
          top: 0, 
          width: '100%', 
          zIndex: 1000, 
          padding: '10px 20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <span className="fw-semibold">{chapterName.toUpperCase()}</span>
          <div style={{
            backgroundColor: "#170645",
            borderRadius: "8px",
            color: "white",
            padding: "10px 20px",
          }}>
            <span style={{
              color: timeLeft <= 300 ? "red" : "white",
              fontSize: "15px",
              fontWeight: "600",
            }}>
              Time Left: {timerDisplay}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="container" style={{ marginTop: '80px', paddingBottom: '100px' }}>
          {loading ? (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "200px" }}>
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <>
              {/* Questions */}
              {!testSubmitted && (
                <form onSubmit={(e) => e.preventDefault()}>
                  {questions.map((question, index) => (
                    <div key={index} id={`question-${index}`} className="mb-4 card border p-3">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p className="mb-0" style={{ fontSize: "15px" }}>
                          {index + 1}. {question.question}
                        </p>
                        <span className="text-muted" style={{ fontSize: "14px" }}>
                          ({question.mark} marks)
                        </span>
                      </div>

                      {/* MCQ Questions */}
                      {["MCQ", "Choose the correct answer", "True/False"].includes(question.questionType) && (
                        <div className="ms-3">
                          {question.options.map((option, optIndex) => (
                            <div key={optIndex} className="form-check mb-2">
                              <input
                                type="radio"
                                id={`question-${index}-option-${optIndex}`}
                                className="form-check-input"
                                name={`question-${question._id}`}
                                value={option}
                                onChange={() => handleAnswerChange(optIndex, option, question._id, question.questionType, index)}
                              />
                              <label
                                htmlFor={`question-${index}-option-${optIndex}`}
                                className="form-check-label"
                                style={{ fontSize: "14px" }}
                              >
                                {option}
                              </label>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Text Questions */}
                      {["Short Answer", "Long Answer"].includes(question.questionType) && (
                        <div className="d-flex align-items-start">
                          <textarea
                            className="form-control"
                            rows={question.questionType === "Long Answer" ? 6 : 3}
                            value={userAnswers.find(ans => ans.questionId === question._id)?.answer || ""}
                            onChange={(e) => handleAnswerChange(null, e.target.value, question._id, question.questionType, index)}
                            style={{ fontSize: "14px" }}
                          />
                          <div className="ms-2 d-flex flex-column">
                            <button
                              type="button"
                              className={`btn ${isListening && activeQuestionId === question._id ? "btn-danger" : "btn-light"} mb-2`}
                              onClick={() => handleVoiceInput(question._id)}
                              style={{ fontSize: "12px", padding: "5px 8px" }}
                            >
                              {isListening && activeQuestionId === question._id ? "⏹" : "🎤"}
                            </button>
                            <label style={{ cursor: "pointer" }}>
                              <FaCamera size={16} />
                              <input
                                type="file"
                                accept="image/png, image/jpeg"
                                style={{ display: "none" }}
                                onChange={(e) => handleImageUpload(e, question._id)}
                              />
                            </label>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </form>
              )}

              {/* Results Display */}
              {testSubmitted && results.length > 0 && (
                <div className="mt-4">
                  <h4 className="mb-4">Test Results</h4>
                  {results.map((question, index) => (
                    <div key={index} className="mb-4 card p-3">
                      <p className="mb-2"><strong>{index + 1}. {question.question}</strong></p>
                      
                      {/* MCQ Results */}
                      {["MCQ", "Choose the correct answer", "True/False"].includes(question.questionType) && (
                        <div className="mb-3">
                          {question.options?.map((option, optIndex) => {
                            const isSelected = optIndex === question.selectedOptionIndex;
                            const isCorrect = option === question.correctAnswer;
                            
                            return (
                              <div key={optIndex} className="form-check">
                                <input
                                  type="radio"
                                  className="form-check-input"
                                  checked={isSelected}
                                  disabled
                                />
                                <label
                                  className="form-check-label"
                                  style={{
                                    color: isSelected ? (isCorrect ? "green" : "red") : (isCorrect ? "green" : "black"),
                                    fontWeight: isSelected || isCorrect ? "bold" : "normal",
                                  }}
                                >
                                  {option}
                                </label>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Text Results */}
                      {["Short Answer", "Long Answer"].includes(question.questionType) && (
                        <div className="mb-3">
                          <textarea
                            className="form-control"
                            value={question.userAnswer || "No answer provided"}
                            disabled
                            rows={3}
                            style={{
                              backgroundColor: question.obtainedMarks > 0 ? "#d4edda" : "#f8d7da",
                              borderColor: question.obtainedMarks > 0 ? "#28a745" : "#dc3545",
                            }}
                          />
                        </div>
                      )}

                      {/* {question.selectedOptionIndex !== null &&
                                      question.options[question.selectedOptionIndex] !== question.correctAnswer && (
                                        <p style={{ color: "green", fontWeight: "bold", marginTop: "5px" }}>
                                          ✅ Correct Answer: {question.correctAnswer}
                                        </p>
                                      )} */}

                      <div className="mt-3">
                                <div className="mt-3">
                                  <div
                                    style={{
                                      display: "inline-block",
                                      padding: "8px 15px",
                                      backgroundColor: question.obtainedMarks > 0 ? "#e6f7e6" : "#f8d7da", // Green for positive, Red for zero/negative
                                      borderRadius: "8px",
                                      border: question.obtainedMarks > 0 ? "1px solid #28a745" : "1px solid #dc3545",
                                      boxShadow: question.obtainedMarks > 0
                                        ? "2px 2px 10px rgba(40, 167, 69, 0.2)"
                                        : "2px 2px 10px rgba(220, 53, 69, 0.2)",
                                      fontSize: "16px",
                                      fontWeight: "bold",
                                      color: question.obtainedMarks > 0 ? "#155724" : "#721c24",
                                      marginTop: "10px",
                                    }}
                                  >
                                    🎯 Marks Awarded:
                                    <span style={{ color: question.obtainedMarks > 0 ? "#28a745" : "#dc3545" }}>
                                      {question.obtainedMarks}/{question.totalMarks}
                                    </span>
                                  </div>
                                </div>


                              </div>

                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Submit Button - Fixed at bottom */}
        {!testSubmitted && (
          <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#fff',
            padding: '15px',
            boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
            zIndex: 1000
          }}>
            <div className="container d-flex justify-content-between align-items-center">
              <div>
                <small className="text-muted">
                  Answered: {answeredCount}/{questions.length}
                </small>
              </div>
              <button
                type="button"
                className="btn px-4 py-2"
                style={{ background: "#170645", color: "#fff" }}
                data-bs-toggle="modal"
                data-bs-target="#submitModal"
              >
                Submit Test
              </button>
            </div>
          </div>
        )}

        {/* Confetti */}
        {showConfetti && (
          <Confetti
            width={width}
            height={height}
            numberOfPieces={500}
            gravity={0.1}
            style={{ position: "fixed", top: 0, left: 0, zIndex: 1060 }}
          />
        )}
{aiLoader && (
  <AI_Loader 
    responseStatus={responseStatus} 
    onClose={() => {
      setResponseStatus(null);
      setAiLoader(false);
    }}
  />
)}
{showModal && (
  <div
    className="modal show d-block"
    style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
  >
    <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "400px", margin: "auto" }}>
      <div
        className="modal-content border-0 shadow-lg"
        style={{
          backgroundColor: "#1C0165",
          borderRadius: "1rem",
          padding: "2rem 1.5rem",
          color: "#fff",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.2)",
        }}
      >
        <div className="modal-body text-center p-0">
          {/* Title */}
          <h4
            className="mb-4"
            style={{
              color: "#00d4ff",
              fontWeight: "600",
              fontSize: "1.8rem",
              lineHeight: 1.2,
            }}
          >
             {score === questions.length ? "Perfect Score!" :
                     score >= questions.length * 0.8 ? "Excellent!" :
                     score >= questions.length * 0.5 ? "Good Job!" : "Keep Trying!"}
          </h4>

          {/* Score Display */}
          <div
            style={{
              fontSize: "2.5rem",
              fontWeight: "bold",
              color: "#00ffe7",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.3rem",
              marginBottom: "1rem",
            }}
          >
            <span>{score}</span>
            <span style={{ fontSize: "1.5rem", color: "#bbb" }}>/</span>
            <span style={{ fontSize: "1.5rem", color: "#bbb" }}>{totalScore}</span>
          </div>

          {/* Reward Points */}
          <div
            style={{
              marginBottom: "1.5rem",
              fontSize: "1.1rem",
              color: "#f0e68c",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <i className="fas fa-coins text-warning"></i>
            <span>
              You have earned  <strong style={{ color: "#fff", fontWeight: "500", fontSize: "1.2rem" }}>
                {rewardPoints}
              </strong> Reward Points{" "}
             
            </span>
          </div>

          {/* Close Button */}
          <button
            className="btn"
            onClick={() => setShowModal(false)}
            style={{
              backgroundColor: "#00d4ff",
              color: "#1C0165",
              fontWeight: "bold",
              borderRadius: "2rem",
              padding: "0.5rem 1.5rem",
              boxShadow: "0 0 8px #00d4ff",
              transition: "all 0.3s ease-in-out",
              fontSize: "1rem",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#00bfe0")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#00d4ff")}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
)}



        {/* Submit Confirmation Modal */}
        <div className="modal fade" id="submitModal" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-body text-center">
                <h5 className="mb-4">Submit Test?</h5>
                <p>Questions Answered: <strong>{answeredCount}/{questions.length}</strong></p>
                <p>Questions Remaining: <strong>{questions.length - answeredCount}</strong></p>
                
                {answeredCount < questions.length && (
                  <div className="alert alert-warning">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    You have unanswered questions!
                  </div>
                )}
              </div>
              <div className="modal-footer justify-content-center">
                {answeredCount === questions.length ? (
                  <button
                    className="btn btn-success"
                    data-bs-dismiss="modal"
                    onClick={handleSubmit}
                  >
                    Submit Test
                  </button>
                ) : (
                  <button
                    className="btn btn-warning"
                    data-bs-dismiss="modal"
                    onClick={() => {
                      const isValid = validateAnswers();
                      if (isValid) handleSubmit();
                    }}
                  >
                    Check & Submit
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Test_Screen;