import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Row, Col, Card } from "react-bootstrap";
import "../../styles/dashboard.css";
import { Modal, Button } from "react-bootstrap";
import { FaCheckCircle, FaCoins, FaPause, FaPlay, FaSpinner, FaTimesCircle, FaVolumeMute } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { student_get_question_list, student_test_details, student_test_question_submit } from "../../redux/student/testSlice.js";
import { toastError, toastWarning } from "../../utils/toastUtils.js";
import io from 'socket.io-client';
import { v4 as uuidv4 } from 'uuid';
import { QRCodeCanvas } from 'qrcode.react';
import AI_Loader from "../../utils/AiLoader.jsx";
import useKioskRestrictions from "./restrictions.jsx";
import SubmitModal from "../../components/Test/SubmitModal.jsx";
import { test_instructions, update_instructions } from "../../api_services/apiService.js";
import { GiSpeaker } from "react-icons/gi";
import AudioInstructionsComponent from "./instructionsTest.jsx";


const CountdownTimer = forwardRef(({ hours = 0, minutes = 0, seconds = 0, onComplete, onEndTimeCalculated }, ref) => {
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const [remaining, setRemaining] = useState(totalSeconds);
  const shownToastRef = useRef(false);
  const timerRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const endTime = useRef(startTimeRef.current + totalSeconds * 1000);
  // Expose elapsed time to parent via ref
  useImperativeHandle(ref, () => ({
    getElapsedTime: () => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTimeRef.current) / 1000);
      const formatted = formatElapsed(elapsed);
      return { elapsed, formatted };
    },
    stop: () => {
      clearInterval(timerRef.current);
    },
  }));

  const updateTime = () => {
    const now = Date.now();
    const secondsLeft = Math.max(Math.floor((endTime.current - now) / 1000), 0);
    setRemaining(secondsLeft);

    if (secondsLeft <= 0) {
      clearInterval(timerRef.current);
      const elapsed = totalSeconds;
      onComplete?.({
        elapsed,
        formatted: formatElapsed(elapsed),
      });
    }

    // ✅ Use ref instead of state
    if (secondsLeft <= 300 && !shownToastRef.current) {
      toastWarning("You have less than 5 minutes left to complete the test.");
      shownToastRef.current = true; // no re-render
    }
  };

  useEffect(() => {
    onEndTimeCalculated?.(new Date(endTime.current));
    timerRef.current = setInterval(updateTime, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (t) => String(t).padStart(2, "0");

  const hrs = formatTime(Math.floor(remaining / 3600));
  const mins = formatTime(Math.floor((remaining % 3600) / 60));
  const secs = formatTime(remaining % 60);

  const isDanger = remaining <= 300;

  return (
    <div className="text-center">
      <p className="mb-2 fw-medium">Time left</p>
      <div className="d-flex justify-content-center align-items-center gap-4">
        <TimeBox label="hours" value={hrs} isDanger={isDanger} />
        <span className="colon" style={{ marginBottom: "2.5rem" }}>:</span>
        <TimeBox label="minutes" value={mins} isDanger={isDanger} />
        <span className="colon" style={{ marginBottom: "2.5rem" }}>:</span>
        <TimeBox label="seconds" value={secs} isDanger={isDanger} />
      </div>
    </div>
  );
});

const TimeBox = ({ label, value, isDanger }) => (
  <div className="d-flex flex-column align-items-center">
    <div className="d-flex gap-1">
      <div className={isDanger ? "digit-box-danger" : "digit-box"}>
        {value[0]}
      </div>
      <div className={isDanger ? "digit-box-danger" : "digit-box"}>
        {value[1]}
      </div>
    </div>
    <p className="label">{label}</p>
  </div>
);

const formatElapsed = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};






const TrackerBox = ({
  label,
  questions,
  currentQIndex,
  answers,
  images,
  currentQuestions,
  onClick,
  highlightUnanswered
}) => {
  return (
    <div className="p-3 rounded border">
      <p className="fw-bold mb-2 text-center">{label} Mark</p>
      <hr />
      <div className="d-flex flex-wrap gap-2 justify-content">
        {questions?.map((_, idx) => {
          let status = "not-answered";
          const qId = currentQuestions?.[idx]?._id;

          // Check if attended by text
          const hasText = answers[idx] !== undefined && answers[idx] !== "";

          // Check if attended by image
          const hasImage = images?.[qId]?.length > 0;


          if (currentQIndex === idx) {
            status = "current";
          } else if (hasText || hasImage) {
            status = "answered";
          }

          // Highlight unanswered ones if flag is on
          const highlightClass =
            highlightUnanswered && status === "not-answered"
              ? "highlight-red"
              : "";

          return (
            <button
              key={idx}
              className={`tracker-btn ${status} ${highlightClass}`}
              onClick={() => onClick(idx)}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};





const Screen_Test = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { user, fetchUser } = useAuth();
  console.log("user", user)
  const [selectedType, setSelectedType] = useState("1");
  const [showQR, setShowQR] = useState(false);
  const [qrScanned, setQrScanned] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers1M, setAnswers1M] = useState({});
  const [answers2M, setAnswers2M] = useState({});
  const [answers3M, setAnswers3M] = useState({});
  const [answers4M, setAnswers4M] = useState({});
  const [answers5M, setAnswers5M] = useState({});
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);
  const [showModal, setShowModal] = useState(true);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false)
  const [testDetails, setTestDetails] = useState(null)
  const [questions, setQuestions] = useState(null)
  const [shuffledOrder, setShuffledOrder] = useState(null)
  const [restrictions, setRestrictions] = useState(false);
  const [currentQuestions, setCurrentQuestions] = useState(null)
  const [userAnswers, setUserAnswers] = useState([])
  const [sessionId] = useState(uuidv4());
  const [image, setImage] = useState({});
  const [questionId, setQuestionId] = useState(null)
  const [aiLoader, setAiLoader] = useState(false);
  const [responseStatus, setResponseStatus] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [showDetailedImage, setShowDetailedImage] = useState(false);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_AI_URL;
  const [endTime, setEndTime] = useState(null);
  const recognitionRef = useRef(null);
  const [activeQuestionId, setActiveQuestionId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [scoreShowModal, setScoreShowModal] = useState(false);
  const [score, setScore] = useState(null);
  const [totalScore, setTotalScore] = useState(null);
  const [instructions, setInstructions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(null);
  const [rewardPoints, setRewardPoints] = useState(null);
  const [showScoreCard, setShowScoreCard] = useState(false);
  const [percentage, setPercentage] = useState(0)
  const userAnswersRef = useRef([]);
  const [previewQuesImage, setPreviewQuesImage] = useState(null);
  const [currentDateAndTime, setCurrentDateAndTime] = useState("")
  const [play, setPlay] = useState(false);
 
  // Track  
  const [highlightUnanswered, setHighlightUnanswered] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);


  const detailedQuestionImageView = (src) => {
    setPreviewQuesImage(src);
  };







  const convertScore = (score, maxScore) => {
    if (typeof score !== "number" || typeof maxScore !== "number" || maxScore === 0) {
      return 0;
    }
    const finalScore = ((score / maxScore) * 100).toFixed(2)
    return finalScore;
  };

  const handleClose = () => setShowScoreCard(false);

  const timerRef = useRef();
  // test validation state
  const { testValidation, testValidationLoading, testValidationError } = useSelector((state) => state.studentTest);
  // Get URL parameters
  const chapter_id = searchParams.get('chapterId');
  const test_id = searchParams.get('testId');
  const subject_id = searchParams.get('subjectId');
  const chapterName = searchParams.get('chapterName');
  const numberOfQuestions = searchParams.get('numberOfQuestions');
  const [availableTypes, setAvailableTypes] = useState([])

  const selectedMarks = [1, 2, 3, 4, 5];
  let questionTypes = {}

  questions?.forEach((q) => {
    if (selectedMarks.includes(q.mark)) {
      if (!questionTypes[q.mark]) {
        questionTypes[q.mark] = []
      }
      questionTypes[q.mark].push(q)
    }
  })

  // Track

  const handleCancel = () => {
    setShowSubmitModal(false);
    setHighlightUnanswered(false);
  };



  const handleCheckAndSubmit = () => {
    setHighlightUnanswered(true); // show red borders
    setShowSubmitModal(false);
  };




  const handleOptionChange = (questionIndex, val, questionId) => {
    let updatedAnswer;
    if (selectedType === "1") {
      updatedAnswer = { questionId, selectedOptionIndex: val };
      setAnswers1M({ ...answers1M, [questionIndex]: val });
    } else if (selectedType === "2") {
      updatedAnswer = { questionId, answer: val };
      setAnswers2M({ ...answers2M, [questionIndex]: val });
    } else if (selectedType === "3") {
      updatedAnswer = { questionId, answer: val };
      setAnswers3M({ ...answers2M, [questionIndex]: val });
    } else if (selectedType === "4") {
      updatedAnswer = { questionId, answer: val };
      setAnswers4M({ ...answers2M, [questionIndex]: val });
    }else {
      updatedAnswer = { questionId, answer: val };
      setAnswers5M({ ...answers5M, [questionIndex]: val });
    }

    setUserAnswers((prevAnswers) => {
      const filteredAnswers = prevAnswers.filter((answer) => answer.questionId !== questionId);
      const newAnswers = [...filteredAnswers, updatedAnswer];

      // Keep ref in sync
      userAnswersRef.current = newAnswers;

      return newAnswers;
    });
  };
  useEffect(() => {

    const instructionData = async () => {
      const datas = {
        instructionName: "test"
      }
      const response = await test_instructions(datas);
      const data = response?.data?.content || [];
      setInstructions(data);


    };

    instructionData();
  }, []);


  // set current questions

  useEffect(() => {
    if (!questions) return

    setCurrentQuestions(questionTypes[selectedType])
  }, [questions, selectedType])

  const getAnswerState = () => {

    if (selectedType === "1") return answers1M;
    if (selectedType === "2") return answers2M;
    return answers5M;
  };

  const checkSectionCompletion = (type) => {
    const answers =
      type === "1" ? answers1M : type === "2" ? answers2M : type === "3" ? answers3M : type === "4" ? answers4M : answers5M;
    const totalQuestions = questionTypes[type].length;
    const answeredQuestions = Object.keys(answers).length;
    return answeredQuestions === totalQuestions;
  };

const handleNext = () => {
  if (currentQIndex === currentQuestions.length - 1) {
    if (checkSectionCompletion(selectedType)) {
      if (selectedType === "1") {
        setSelectedType("2");
      } else if (selectedType === "2") {
        if (availableTypes.includes("3")) setSelectedType("3");
        else if (availableTypes.includes("4")) setSelectedType("4");
        else setSelectedType("5");
      } else if (selectedType === "3") {
        if (availableTypes.includes("4")) setSelectedType("4");
        else setSelectedType("5");
      } else {
        setShowCompletionModal(true);
        return;
      }
      setCurrentQIndex(0);
      setShowCompletionModal(true);
    }
  } else {
    setCurrentQIndex((prev) => prev + 1);
  }
};



  // helper to format date

  const formattedStartDate = (date) => {
    const formatted = new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return formatted
  }

  let fetchTestDetailsLoaded = false
  // fetch test details
  useEffect(() => {
    const fetchTestDetails = async () => {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("subjectId", subject_id);
        formData.append("chapterId", chapter_id);
        formData.append("testId", test_id);

        const response = await dispatch(student_test_details(formData));
        if (student_test_details.fulfilled.match(response)) {
          const data = response.payload.data;
          setTestDetails(data);
          const formattedStartDate = new Date(data.startDate).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });

          // Set formatted datetime
          setCurrentDateAndTime(`${formattedStartDate}, ${new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).replace(":", ".")}`);

          fetchTestDetailsLoaded = true
        } else if (student_test_details.rejected.match(response)) {
          console.error("Failed to fetch test details:", response);
        }
      } catch (error) {
        console.error("Error fetching test details:", error);
      }
      setLoading(false);
    };




    fetchTestDetails();
  }, [dispatch]);




  // Fetch Questions

  // Ensure Mic access

  const requestMicAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Optional: Stop all tracks after access to avoid background use
      stream.getTracks().forEach(track => track.stop());

      // Proceed to the test
      fetchQuestions();
    } catch (error) {
      fetchQuestions();
      toastError("Microphone is disabled.");
    }
  }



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
      if (student_get_question_list.fulfilled.match(response)) {
        const data = response.payload.data.questions;
        const shuffledOrders = response.payload.data.shuffledOrder;

        const orderedQuestions = shuffledOrders.map((id) =>
          data.find((q) => q._id === id)
        );
        setAvailableTypes([...new Set(orderedQuestions.map(q => q.mark))].sort((a, b) => a - b).map(String))
        console.log("Availbale Types : ", [...new Set(orderedQuestions.map(q => q.mark))].sort((a, b) => a - b).map(String))
        setQuestions(orderedQuestions);
        setRestrictions(true);
        setShuffledOrder(shuffledOrders);
        setShowModal(false)

      } else if (student_get_question_list.rejected.match(response)) {
        toastError(response.payload?.message);
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error fetching test details:", error);
    }
    setLoading(false);
  };


  // Static Content

  const dos = [
    "Read each question carefully before answering.",
    "Ensure a stable internet connection throughout the test.",
    "Submit your answers within the allotted time limit.",
    "Review all your responses before final submission"
  ]

  const donts = [
    "Don’t switch tabs, minimize, or leave the test screen.",
    "Don’t use multiple devices or browsers to access the test.",
    "Don’t press the back button or navigate away from the test page.",
    "Don’t attempt to submit after the timer runs out, as answers are automatically submitted.",
    "Don’t use unauthorized external help or resources."
  ]


  useEffect(() => {
    if (!questionId || !sessionId) return;

    const socket = io(`${API_BASE_URL}`);
    const uniqueRoom = `${sessionId}_${questionId}`;
    socket.emit("join_session", uniqueRoom);

    socket.on("image_uploaded", (data) => {
      // Check if there's already a text answer
      if (hasTextAnswer(questionId)) {
        // Optional: show warning and don't add images
        // toastWarning("Please clear the text answer before uploading images");
        return;
      }

      // Update images state
      setImage((prev) => ({
        ...prev,
        [questionId]: [...(prev[questionId] || []), ...(data.images || [])]
      }));

      // Update userAnswers state
      setUserAnswers((prevAnswers) => {
        const existingAnswer = prevAnswers.find(ans => ans.questionId === questionId);

        if (!existingAnswer) {
          const newAnswers = [...prevAnswers, { questionId, answer: "" }];
          userAnswersRef.current = newAnswers;
          return newAnswers;
        }

        return prevAnswers;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [sessionId, questionId]);

  useEffect(() => {
    if (
      selectedType === "5" &&
      currentQIndex === currentQuestions?.length - 1 &&
      testValidationLoading
    ) {
      setAiLoader(true);
    }
  }, [testValidationLoading, selectedType, currentQIndex, currentQuestions?.length]);



  const uploadLink = `${window.location.origin}/upload/${sessionId}?questionId=${questionId}`;

  const handleSubmitTest = async ({ timeout, malpractice }) => {

    // Prevent duplicate submits
    if (completed) return;

    if (timeout) {
      toastWarning("Test time is over, submitting your answers.");
    }
    // if (!timeout && !malpractice) {
    //   const unanswered = currentQuestions.filter((q, index) => {
    //     return !isQuestionAnswered(q._id, index);
    //   });

    //   if (unanswered.length > 0) {
    //     setShowSubmitModal(true);
    //     return;
    //   }
    // }

    // ✅ Mark completed early
    setCompleted(true);
    setShowSubmitModal(false)
    setAiLoader(true);

    // ✅ Stop the timer
    if (timerRef.current?.stop) {
      timerRef.current.stop();
    }

    // ✅ Get elapsed time
    let elapsed = 0;
    let formatted = "00:00";
    if (timerRef.current?.getElapsedTime) {
      const timeData = timerRef.current.getElapsedTime();
      elapsed = timeData.elapsed;
      formatted = timeData.formatted;
    }
    setEndTime(formatted);

    // ✅ Convert base64 to File
    function base64ToFile(base64, filename, mimetype) {
      const arr = base64.split(',');
      const mime = mimetype || arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) u8arr[n] = bstr.charCodeAt(n);
      return new File([u8arr], filename, { type: mime });
    }

    // ✅ Build final answers
    const finalAnswers = {
      subjectId: subject_id,
      chapterId: chapter_id,
      testId: test_id,
      boardId: user.student_board_id,
      gradeId: user.student_grade_id,
      totalTimeTaken: formatted, // "MM:SS"
      isRevision: false,
      ...(shuffledOrder.length > 0 && { shuffledOrder }),
    };

    const formData = new FormData();
    const answeredIds = new Set();
    const studentAnswers = [];

    // ✅ Handle image uploads
    if (image && Object.keys(image).length > 0) {
      console.log("has images", image)
      Object.entries(image).forEach(([questionId, images]) => {
        if (Array.isArray(images) && images.length > 0) {
          images.forEach((img, index) => {
            const file = base64ToFile(img, `image_${questionId}_${index}.png`);
            formData.append(`image_${questionId}_${index}`, file);
          });

          const existingAnswer = userAnswers.find((ua) => ua.questionId === questionId);
          if (!existingAnswer) {
            studentAnswers.push({ questionId, answer: "" });
            answeredIds.add(questionId);
          }
        }
      });
    }

    // ✅ Append text answers
    const currentUserAnswers = userAnswersRef.current;

    if (currentUserAnswers.length > 0) {
      currentUserAnswers.forEach((ua) => {
        if (!answeredIds.has(ua.questionId)) {
          studentAnswers.push(ua);
        }
      });
    }

    console.log("studentAnswers send to backend", studentAnswers)

    finalAnswers.studentAnswers = studentAnswers;
    formData.append("studentResults", JSON.stringify(finalAnswers));

    // ✅ Submit test
    try {
      const response = await dispatch(student_test_question_submit(formData));

      if (student_test_question_submit.fulfilled.match(response)) {
        setResponseStatus(200);
        setAiLoader(false);
        setRestrictions(false)
        setShowScoreCard(true);
        setScore(Math.floor(response.payload?.data?.obtainedMarks));
        setTotalScore(response.payload?.data?.totalMarks);
        setRewardPoints(response.payload?.data?.obtainedRewardPoints);
        setPercentage(convertScore(Math.floor(response.payload?.data?.obtainedMarks), response.payload?.data?.totalMarks))

      } else {
        setResponseStatus(500);
        toastError("Something went wrong while submitting the test.");
        setRestrictions(false)

      }
    } catch (err) {
      setResponseStatus(500);
      setRestrictions(false)
      setAiLoader(false);
      console.error("❌ Submit error:", err);
      toastError("Network error while submitting the test.");
    }
  };

  const handleCheckSubmit = async () => {
    setShowSubmitModal(true)
  }



  const isQuestionAnswered = (questionId, index) => {
    const answer = getAnswerState()?.[index];

    const hasText =
      typeof answer === "string" ? answer.trim().length > 0 : false;

    const hasArray =
      Array.isArray(answer) ? answer.length > 0 : false;

    const hasImage = image?.[questionId]?.length > 0;

    return hasText || hasArray || hasImage;
  };


  // Handle Voice for specific QUestion
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";
    }
  }, []);




  const handleVoiceInput = (questionIndex, questionId) => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      console.log("Speech Recognition not supported in your browser.");
      return;
    }

    if (activeQuestionId === questionId && isListening) {
      recognition.stop();
      setIsListening(false);
      setActiveQuestionId(null);
      return;
    }

    if (isListening) recognition.stop();

    setActiveQuestionId(questionId);
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join(' ');

      const existingAnswer = userAnswers.find(ans => ans.questionId === questionId);
      const existingText = existingAnswer?.answer || '';
      const newText = existingText ? `${existingText} ${transcript}` : transcript;

      handleOptionChange(questionIndex, newText, questionId);
    };

    recognition.onerror = (err) => {
      if (err.error !== 'aborted') {
        console.error("Speech recognition error:", err);
      }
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


  // useKioskRestrictions({
  //   restrictions: restrictions,
  //   completed: completed,
  //   handleSubmitTest
  // });



  const hasTextAnswer = (questionId) => {
    const textAnswer = userAnswers.find(ans => ans.questionId === questionId);
    return textAnswer && textAnswer.answer && textAnswer.answer.trim() !== "";
  };

  const hasImages = (questionId) => {
    return image && image[questionId] && image[questionId].length > 0;
  };



  return (
    <>

      {aiLoader && (
        <AI_Loader
          responseStatus={responseStatus}
          onClose={() => {
            setResponseStatus(null);
            setAiLoader(false);
          }}
        />
      )}
      {!showModal && questions &&
        <div className="dashboard">
          <div id="page-content-wrapper">
            <div className="container">
              <img src="/images/logo/new_logo.png" className="logo" />

              <div className="d-flex justify-content-between align-items-center">
                <p className="fw-semibold fs-5 mb-0">
                  {chapterName}
                </p>
                <CountdownTimer
                  ref={timerRef}
                  hours={1}
                  minutes={0}
                  seconds={0}
                  onComplete={({ elapsed, formatted }) => {
                    setEndTime(formatted);
                    handleSubmitTest({ timeout: true });
                  }}
                  onEndTimeCalculated={(endTime) => {
                  }}
                />

              </div>

              <Card
                className="p-4 mt-2 border-0 rounded-3"
                style={{ backgroundColor: "#F5F5F5" }}
              >
                <Row>
                  {/* Test Results View */}
                  {(!testValidationError && testValidation && testValidation?.validatedAnswers?.length > 0) ? (
                    <Col md={12}>
                      <div className="results-container scrollable-section-1">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <h5 className="fw-bold text-dark">Test Results</h5>
                          <div className="results-legend d-flex justify-content-center">
                            <span className="legend-item me-4 small fw-semibold">
                              <div
                                className="box"
                                style={{
                                  backgroundColor: "#28a745",
                                  width: "10px",
                                  height: "10px",
                                  display: "inline-block",
                                  marginRight: "5px",
                                }}
                              ></div>
                              Correct
                            </span>
                            <span className="legend-item me-4  small fw-semibold">
                              <div
                                className="box"
                                style={{
                                  backgroundColor: "#dc3545",
                                  width: "10px",
                                  height: "10px",
                                  display: "inline-block",
                                  marginRight: "5px",
                                }}
                              ></div>
                              Wrong
                            </span>
                            <span className="legend-item  small fw-semibold">
                              <div
                                className="box"
                                style={{
                                  backgroundColor: "#ffc107",
                                  width: "10px",
                                  height: "10px",
                                  display: "inline-block",
                                  marginRight: "5px",
                                }}
                              ></div>
                              Partially Correct
                            </span>
                          </div>
                          <div className="score-badge">
                            <span
                              className="badge"
                              style={{
                                padding: "10px 0",
                                width: "120px",
                                backgroundColor: "#06103B",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                fontSize: "14px",
                                fontWeight: "500",
                                cursor: "pointer",
                              }}
                            >
                              Score:{" "}
                              {Math.floor(testValidation.validatedAnswers.reduce(
                                (sum, ans) => sum + ans.obtainedMarks,
                                0
                              ))}{" "}
                              /{" "}
                              {Math.floor(testValidation.validatedAnswers.reduce(
                                (sum, ans) => sum + ans.totalMarks,
                                0
                              ))}
                            </span>
                          </div>
                        </div>

                        <div className="results-list">
                          {testValidation.validatedAnswers.map(
                            (result, index) => (
                              <div
                                key={result.questionId || index}
                                className="result-item p-3 mb-3 rounded-3 border-0"
                                style={{
                                  backgroundColor: "#ffffff",
                                  borderColor: result.isCorrect
                                    ? "#28a745"
                                    : result.aiFeedback
                                      ?.toLowerCase()
                                      .includes("partially")
                                      ? "#ffc107"
                                      : "#dc3545",
                                  borderWidth: "2px",
                                }}
                              >
                                <div className="d-flex justify-content-between mb-2">
                                  <h6 className="fw-bold mb-1">
                                    Question {index + 1} - {result.questionType}
                                  </h6>
                                  <div
                                    className="d-flex align-items-center"
                                    style={{ backgroundColor: "transparent" }}
                                  >
                                    <span
                                      style={{ backgroundColor: "transparent" }}
                                      className={`badge me-2 px-3 py-2 rounded-5 ${result.isCorrect
                                        ? "bg-success"
                                        : result.obtainedMarks === 0
                                          ? "bg-danger"
                                          : result.obtainedMarks === result.totalMarks ? "bg-success" : "bg-warning"
                                        }`}
                                    >
                                      {result.obtainedMarks}/{result.totalMarks}{" "}
                                      marks
                                    </span>
                                    <i
                                      style={{ backgroundColor: "transparent" }}
                                      className={`fas ${result.isCorrect
                                        ? "fa-check-circle text-success"
                                        : result.obtainedMarks === 0
                                          ? "fa-times-circle text-danger"
                                          : "fa-exclamation-circle text-warning"
                                        }`}
                                    ></i>
                                  </div>
                                </div>

                                <div className="question-text mb-3">
                                  <p className="mb-2 fw-medium small">
                                    {result.question}
                                  </p>
                                </div>

                                <div className="answers-section">
                                  <div className="user-answer mb-3">
                                    <h6 className="fw-bold text-muted mb-3 small">
                                      Your Answer:
                                    </h6>
                                    <div className="px-3 py-3 small rounded-2 bg-light">
                                      <p className="mb-1">
                                        {result.userAnswer ||
                                          "No answer provided"}
                                      </p>
                                      {result.userAnswerImages &&
                                        result.userAnswerImages.length > 0 && (
                                          <div className="user-images d-flex flex-wrap gap-2 mt-2">
                                            {result.userAnswerImages.map(
                                              (img, imgIndex) => (
                                                <img
                                                  key={imgIndex}
                                                  src={`https://studysmartdocuments.s3.ap-south-1.amazonaws.com/student-answers/${user?._id}/${result.questionId}/${img}`}
                                                  alt={`User answer image ${imgIndex + 1
                                                    }`}
                                                  className="img-thumbnail"
                                                  style={{
                                                    width: "60px",
                                                    height: "60px",
                                                    objectFit: "cover",
                                                  }}
                                                />
                                              )
                                            )}
                                          </div>
                                        )}
                                    </div>
                                  </div>

                                  {!result.isCorrect && (
                                    <div className="correct-answer">
                                      <h6
                                        className="fw-bold text-success mb-3 small"
                                        style={{
                                          backgroundColor: "transparent",
                                        }}
                                      >
                                        Correct Answer:
                                      </h6>
                                      <div className="p-2 rounded-2 bg-light border border-success">
                                        <p className="mb-0 text-dark small fw-semibold">
                                          {result.correctAnswer}
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {/* {result.aiFeedback && (
                                    <div className="ai-feedback mt-3">
                                      <h6
                                        className="fw-bold mb-3 small"
                                        style={{ color: "#161663" }}
                                      >
                                        AI Feedback:
                                      </h6>
                                      <div
                                        className="p-2 rounded-2 bg-light"
                                        style={{ border: "1px solid #161663" }}
                                      >
                                        <p className="mb-0 text-dark small fw-semibold px-2 py-2">
                                          {result.aiFeedback}
                                        </p>
                                      </div>
                                    </div>
                                  )} */}
                                </div>
                              </div>
                            )
                          )}
                        </div>

                        <div className="text-center mt-4">
                          <button
                            className="btn"
                            style={{
                              padding: "13px 30px",
                              backgroundColor: "#06103B",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              fontSize: "14px",
                              fontWeight: "500",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              // Navigate back to dashboard or test list
                              window.close()
                            }}
                          >
                            Close Results
                          </button>
                        </div>
                      </div>
                    </Col>
                  ) : (
                    /* Original Test Interface */
                    <>
                      <Col md={7}>
                        <h5 className="fw-bold mb-2">
                          {selectedType === "1" ? "Multiple Choice" : selectedType === "2" ? "Short Answers" : "Long Answers"}
                        </h5>
                        <hr />
                        <div className="container">
                          <p>
                            {currentQuestions?.[currentQIndex].question || ""}
                          </p>

                          {/* Image */}

                          {currentQuestions?.[currentQIndex]?.questionImage?.length > 0 &&
                            currentQuestions[currentQIndex].questionImage.map((img, index) => (
                              <img
                                key={index}
                                className="rounded-3 mb-3 m-1"
                                style={{ width: "90px", height: '90px' }}
                                src={img}
                                alt={`Question Image ${index + 1}`}
                                onClick={() => {
                                  detailedQuestionImageView(img)
                                }}
                              />
                            ))}


                          {currentQuestions?.[currentQIndex].mark === 1 ? (
                            <>
                              {currentQuestions[currentQIndex].options.map((opt, i) => (
                                <div className="form-check mb-3" key={i}>
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    name={`q-${currentQIndex}`}
                                    id={`q-${currentQIndex}-${i}`}
                                    checked={getAnswerState()[currentQIndex] === i}
                                    onChange={() =>
                                      handleOptionChange(currentQIndex, i, currentQuestions?.[currentQIndex]._id)
                                    }
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor={`q-${currentQIndex}-${i}`}
                                  >
                                    {opt}
                                  </label>
                                </div>
                              ))}
                            </>
                          ) : (
                            <div>
                              <div className="row">
                                <div className="col-10">
                                  {currentQuestions?.[currentQIndex]?.questionImage?.length > 0 &&
                                    currentQuestions[currentQIndex].questionImage.map((img, index) => (
                                      <img
                                        key={index}
                                        className="rounded-3 mb-3 m-1"
                                        style={{ width: "90px", height: '90px' }}
                                        src={img}
                                        alt={`Question Image ${index + 1}`}
                                        onClick={() => {
                                          setShowDetailedImage(true);
                                          setSelectedImageIndex(idx);
                                          // setSelectedQuestionId(currentQuestions[currentQIndex]._id);
                                        }}
                                      />
                                    ))}

                                  <textarea
                                    className="form-control"
                                    rows="5"
                                    cols="10"
                                    placeholder={hasImages(currentQuestions?.[currentQIndex]?._id) ? "Remove images to type an answer" : "Write your answer here"}
                                    value={getAnswerState()[currentQIndex] || ""}
                                    disabled={hasImages(currentQuestions?.[currentQIndex]?._id)}
                                    onChange={(e) =>
                                      handleOptionChange(currentQIndex, e.target.value, currentQuestions?.[currentQIndex]._id)
                                    }>
                                  </textarea>


                                </div>
                                <div className="col-1 px-0">
                                  <button className="input-group-text rounded-end-2"
                                    onClick={() => {
                                      handleVoiceInput(currentQIndex, currentQuestions?.[currentQIndex]._id);
                                      // setRecognition(true)
                                    }}
                                  >
                                    {/* <i className="fa-solid fa-microphone"> */}
                                    {isListening && activeQuestionId === currentQuestions?.[currentQIndex]._id ? "⏹" : "🎤"}

                                    {/* </i> */}
                                  </button>
                                </div>
                                <div className="col-1 px-0">
                                  <div
                                    className={`input-group-text px-3 ms-3 d-flex align-items-center justify-content-center ${hasTextAnswer(currentQuestions?.[currentQIndex]?._id) ? 'disabled-qr' : ''
                                      }`}
                                    style={{
                                      cursor: hasTextAnswer(currentQuestions?.[currentQIndex]?._id) ? "not-allowed" : "pointer",
                                      backgroundColor: hasTextAnswer(currentQuestions?.[currentQIndex]?._id) ? "#e9ecef" : "#f9f9f9",
                                      transition: "background 0.2s ease",
                                      opacity: hasTextAnswer(currentQuestions?.[currentQIndex]?._id) ? 0.5 : 1,
                                    }}
                                    onClick={() => {
                                      if (hasTextAnswer(currentQuestions?.[currentQIndex]?._id)) {
                                        // Optional: show a toast message
                                        // toastWarning("Please clear the text answer before uploading images");
                                        return;
                                      }

                                      const qId = currentQuestions?.[currentQIndex]._id;
                                      setQuestionId(qId);
                                      setShowQR(true);
                                    }}
                                  >
                                    <i className="fa-solid fa-qrcode fs-4"></i>
                                  </div>
                                </div>


                              </div>

                              <div className="row mt-3 gx-3">
                                <div className="col-md-8">
                                  <div className="border rounded-4 p-2" style={{ minHeight: "130px" }}>
                                    <div className="d-flex flex-wrap gap-2">
                                      {image && image[currentQuestions?.[currentQIndex]?._id]?.length > 0 ? (
                                        image[currentQuestions[currentQIndex]._id].map((img, idx) => (
                                          <div
                                            key={idx}
                                            style={{
                                              width: "60px",
                                              height: "60px",
                                              position: "relative",
                                            }}
                                            className="image-container"
                                          >
                                            {/* Delete Icon */}
                                            <span
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                const questionId = currentQuestions[currentQIndex]._id;
                                                const updatedImages = [...image[questionId]];
                                                updatedImages.splice(idx, 1);

                                                // Update images state
                                                setImage((prev) => ({
                                                  ...prev,
                                                  [questionId]: updatedImages,
                                                }));

                                                // If this was the last image, remove from userAnswers
                                                if (updatedImages.length === 0) {
                                                  if (updatedImages.length === 0) {
                                                    setUserAnswers(prev => {
                                                      const newAnswers = prev.filter(ans => ans.questionId !== questionId);
                                                      // Add this line  
                                                      userAnswersRef.current = newAnswers;
                                                      return newAnswers;
                                                    });
                                                  }
                                                }
                                              }}
                                              className="delete-icon"
                                            >
                                              ❌
                                            </span>

                                            {/* Image */}
                                            <img
                                              src={img}
                                              alt={`Uploaded ${idx}`}
                                              className="img-thumbnail w-100 h-100 image-hover"
                                              style={{ objectFit: "cover", cursor: "pointer" }}
                                              onClick={() => {
                                                setShowDetailedImage(true);
                                                setSelectedImageIndex(idx);
                                                setSelectedQuestionId(currentQuestions[currentQIndex]._id);
                                              }}
                                            />
                                          </div>

                                        ))
                                      ) : (
                                        <div className="w-100 text-center text-muted py-4">
                                          No Images uploaded
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                {/* <div className="col-md-4 text-center">
                                  <div
                                    className="border rounded-4 d-flex align-items-center justify-content-center"
                                    style={{
                                      height: "130px",
                                      cursor: "pointer",
                                      backgroundColor: "#f9f9f9",
                                      transition: "background 0.2s ease",
                                    }}
                                    onClick={() => setShowQR(true)}
                                  >
                                    <i className="fa-solid fa-plus" style={{ fontSize: "26px", color: "#333" }}></i>
                                  </div>
                                </div> */}
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="d-flex justify-content-between gap-2 mt-4">
                          <div>
                              <button
                                className="btn me-2"
                                style={{
                                  padding: "10px 0",
                                  width: "120px",
                                  backgroundColor: "white",
                                  color: "#111",
                                  border: "1px solid #d1d5db",
                                  borderRadius: "4px",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                  cursor: "pointer",
                                }}
                                disabled={currentQIndex === 0}
                                onClick={() => setCurrentQIndex((prev) => prev - 1)}
                              >
                                Previous
                              </button>
<button
  className="btn"
  style={{
    padding: "10px 0",
    width: "120px",
    backgroundColor: "#06103B",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
  }}
  onClick={() => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setActiveQuestionId(null);
    }

    if (currentQIndex === currentQuestions?.length - 1) {
      if (checkSectionCompletion(selectedType)) {
        if (["1", "2", "3", "4"].includes(selectedType)) {
          setCurrentQIndex(0);
          setShowCompletionModal(true);
        } else {
          handleCheckSubmit();
        }
      } else {
        // Check if this is the last available type
        const isLastType = availableTypes && selectedType === availableTypes[availableTypes.length - 1];
        
        if (isLastType) {
          handleCheckSubmit();
          return;
        }

        setSelectedType(prev => {
          if (prev === "1") return "2";
          if (prev === "2") {
            if (availableTypes?.includes("3")) return "3";
            if (availableTypes?.includes("4")) return "4";
            return "5";
          }
          if (prev === "3") return "4";
          return "5";
        });

        setCurrentQIndex(0);
      }
    } else {
      handleNext();
    }
  }}
>
  {currentQIndex === currentQuestions?.length - 1 && 
   availableTypes && 
   selectedType === availableTypes[availableTypes.length - 1] ? (
    testValidationLoading ? (
      <FaSpinner className="animate-spin mx-2" />
    ) : (
      "Submit"
    )
  ) : (
    "Next"
  )}
</button>

                            </div>



                          {/* Common Submit button */}

                          <button
                            className="btn"
                            style={{
                              padding: "10px 0",
                              width: "120px",
                              backgroundColor: "green",
                              color: "#fff",
                              border: "1px solid #d1d5db",
                              borderRadius: "4px",
                              fontSize: "14px",
                              fontWeight: "500",
                              cursor: "pointer",
                            }}
                            disabled={currentQIndex === 0}
                            onClick={() => handleCheckSubmit()}
                          >
                            Submit
                          </button>


                          {/* End of common  */}
                        </div>
                      </Col>
                      <Col md={1}></Col>
                      <Col md={4}>
                        <div className="legend d-flex justify-content-around mb-3">
                          <span className="legend-item">
                            <div className="box current-box"></div> Current
                          </span>
                          <span className="legend-item">
                            <div className="box not-answered-box"></div> Not Answered
                          </span>
                          <span className="legend-item">
                            <div className="box answered-box"></div> Answered
                          </span>
                        </div>

                        <div className="tab-container mb-3">
                          <div className="tab-buttons">
                            {Object.keys(questionTypes).map((type) => (
                              <button
                                key={type}
                                className={`tab-button ${selectedType === type ? "active" : ""}`}
                                onClick={() => {
                                  setSelectedType(type);
                                  setCurrentQIndex(0);
                                }}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                          <div className="tab-content">
                            <TrackerBox
                              currentQuestions={currentQuestions}

                              label={selectedType.replace("M", "")}
                              questions={questionTypes[selectedType]}
                              currentQIndex={currentQIndex}
                              answers={getAnswerState()}
                              images={image}
                              onClick={(idx) => {
                                setCurrentQIndex(idx);
                                if (isListening && recognitionRef.current) {
                                  recognitionRef.current.stop();
                                  setIsListening(false);
                                  setActiveQuestionId(null);
                                }

                              }
                              }
                              highlightUnanswered={highlightUnanswered}
                            />
                          </div>
                        </div>
                      </Col>
                    </>
                  )}
                </Row>
              </Card>

              {showCompletionModal && (
                <div
                  className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
                  style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
                >
                  <div className="bg-white p-4 rounded" style={{ width: "400px" }}>
                    <h5 className="text-center fw-semibold mb-3">
                      {selectedType === "1"
                        ? "1 Mark Section Completed!"
                        : selectedType === "2"
                          ? "2 Mark Section Completed!"
                          : "Test Completed!"}
                    </h5>
                    <div className="text-center mb-4">
                      <p>
                        {selectedType === "1"
                          ? "Moving to 2 Mark questions..."
                          : selectedType === "2"
                            ? "Moving to 5 Mark questions..."
                            : "Congratulations! You have completed the test."}
                      </p>
                    </div>
                    <div className="d-flex justify-content-center">
                      <button
                        className="btn btn-primary"
                        onClick={() => {
                          selectedType === "1" ? setSelectedType("2") : selectedType === "2" ? setSelectedType("5") : handleCheckSubmit();
                          setShowCompletionModal(false)
                        }}
                      >
                        {selectedType === "5" ? "Close" : "Continue"}
                      </button>
                    </div>
                  </div>
                </div>
              )}


              {showQR && (
                <div
                  className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
                  style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
                >
                  <div className="bg-white p-4 rounded" style={{ width: "300px" }}>
                    <h6 className="text-center fw-semibold mb-3">Scan QR to Upload</h6>
                    <div className="d-flex justify-content-center">
                      <QRCodeCanvas value={uploadLink} size={200} />
                    </div>

                    <div className="d-flex justify-content-between mt-4">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setShowQR(false)}
                      >
                        Cancel
                      </button>
                      {/* <button
                        className="btn btn-primary btn-sm"
                        onClick={() => showQR(false)}
                      >
                        Scan Complete
                      </button> */}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>


        </div>
      }
      {/* Score Card */}

      {showScoreCard && (
        <>


          <Modal onHide={handleClose} show={showScoreCard} backdrop="static"
            centered
            contentClassName="px-3 py-2 rounded-4" size="lg" >
            <Modal.Body>


              {percentage <= 30 ?

                <div
                  className="rounded-4"
                  style={{
                    background:
                      "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                  }}
                >
                  <div className="row">
                    <div className="col">
                      <div className="py-4 px-3 text-center">
                        <p
                          className="fw-semibold fs-5"
                          style={{ color: "rgba(0, 198, 36, 1)" }}
                        >
                          Well Try 👍
                        </p>
                        <p className="small text-muted">
                          Great effort! Learning is a journey, and you're just getting started. Keep going!
                        </p>
                        <div>
                          <img
                            src="/assets/images/jar/okay.gif"
                            style={{ width: "350px" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div
                        className="rounded-4 p-3 mb-4 text-white"
                        style={{ backgroundColor: "#0B1C7B" }}
                      >
                        <div className="">
                          <div className="d-flex  align-items-center flex-wrap">
                            <p>You have scored</p>
                            <p className="d-flex align-items-center gap-2 ms-3">
                              <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                {score}
                              </span>
                              <span className="text-white small">out of</span>
                              <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                {totalScore}
                              </span>
                              <img
                                src="/assets/images/jar/confetti.gif"
                                alt="Party Confetti"
                                width={40}
                                style={{ marginLeft: "4px" }}
                              />
                            </p>
                          </div>
                          <div>
                            <p className="mb-1 fw-light small">You have earned</p>
                            <h5 className="fw-bold d-flex align-items-center">
                              <span role="img" aria-label="coins">
                                <img
                                  src="/images/points_reward.png"
                                  style={{ width: "25px" }}
                                  alt=""
                                />
                              </span>
                              <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                                {" "}
                                <span className="fs-3">{rewardPoints}</span>
                                <span className="small ms-2">Reward points</span>{" "}
                              </span>
                            </h5>
                          </div>
                        </div>
                      </div>

                      {/* Solution Percentage */}
                      <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
                        Solution Percentage
                      </h6>
                      <div className="row">
                        <div
                          className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                          style={{
                            width: "120px",
                            height: "120px",
                            fontSize: "24px",
                            fontWeight: "bold",
                            color: "#00c624",
                            border: "5px solid #00c624",
                          }}
                        >
                          {percentage}%
                        </div>
                        {/* <div className="col gap-4 flex-wrap text-muted small">
                             <div className="row mb-2">
                               <div className="col-1">
                                 <FaCheckCircle style={{ color: "#00c624" }} size={16} />
                               </div>
                               <div className="col small ms-2">Correct Answer</div>
                             </div>
                             <div className="row mb-2">
                               <div className="col-1">
                                 <GoXCircleFill className="text-danger" size={16} />
                               </div>
                               <div className="col small ms-2">InCorrect Answer</div>
                             </div>
                             <div className="row mb-2">
                               <div className="col-1">
                                 <MinusCircle color="#ff9800" size={16} />
                               </div>
                               <div className="col small ms-2">Un Answered</div>
                             </div>
                             <div className="row mb-2">
                               <div className="col-1">
                                 <FaCoins color="#FFD700" size={16} />
                               </div>
                               <div className="col small ms-2">Reward Points</div>
                             </div>
                           </div> */}
                      </div>

                      {/* Check my answers */}
                      <div className="text-start mt-4">
                        <a
                          onClick={handleClose}
                          href="#"
                          className="fw-bold small"
                          style={{ color: "#070759" }}
                        >
                          Check my answers
                        </a>

                      </div>
                    </div>
                  </div>
                  {/* <div className="d-flex justify-content-between align-items-center">
                       <p className="fw-semibold small" style={{ color: "#070759" }}>
                         <BsArrowRepeat className="me-1" size={18} />
                         Retry
                       </p>
                       <p className="fw-semibold small" style={{ color: "#070759" }}>
                         Next
                         <MdKeyboardArrowRight size={18} />
                       </p>
                     </div> */}
                </div> :


                percentage > 30 && percentage <= 70 ?
                  <div
                    className="rounded-4"
                    style={{
                      background:
                        "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                    }}
                  >
                    <div className="row">
                      <div className="col">
                        <div className="py-4 px-3 text-center">
                          <p
                            className="fw-semibold fs-5"
                            style={{ color: "rgba(0, 198, 36, 1)" }}
                          >
                            Good Job 👏
                          </p>
                          <p className="small text-muted">
                            Let's review key topics; every effort helps you master concepts
                          </p>
                          <div>
                            <img
                              src="/assets/images/jar/good.gif"
                              style={{ width: "350px" }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div
                          className="rounded-4 p-3 mb-4 text-white"
                          style={{ backgroundColor: "#0B1C7B" }}
                        >
                          <div className="">
                            <div className="d-flex  align-items-center flex-wrap">
                              <p>You have scored</p>
                              <p className="d-flex align-items-center gap-2 ms-3">
                                <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                  {score}
                                </span>
                                <span className="text-white small">out of</span>
                                <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                  {totalScore}
                                </span>
                                <img
                                  src="/assets/images/jar/confetti.gif"
                                  alt="Party Confetti"
                                  width={40}
                                  style={{ marginLeft: "4px" }}
                                />
                              </p>
                            </div>
                            <div>
                              <p className="mb-1 fw-light small">You have earned</p>
                              <h5 className="fw-bold d-flex align-items-center">
                                <span role="img" aria-label="coins">
                                  <img
                                    src="/images/points_reward.png"
                                    style={{ width: "25px" }}
                                    alt=""
                                  />
                                </span>
                                <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                                  {" "}
                                  <span className="fs-3">{rewardPoints}</span>
                                  <span className="small ms-2">Reward points</span>{" "}
                                </span>
                              </h5>
                            </div>
                          </div>
                        </div>

                        {/* Solution Percentage */}
                        <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
                          Solution Percentage
                        </h6>
                        <div className="row">
                          <div
                            className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                            style={{
                              width: "120px",
                              height: "120px",
                              fontSize: "24px",
                              fontWeight: "bold",
                              color: "#00c624",
                              border: "5px solid #00c624",
                            }}
                          >
                            {percentage}
                          </div>
                          {/* <div className="col gap-4 flex-wrap text-muted small">
                               <div className="row mb-2">
                                 <div className="col-1">
                                   <FaCheckCircle style={{ color: "#00c624" }} size={16} />
                                 </div>
                                 <div className="col small ms-2">Correct Answer</div>
                               </div>
                               <div className="row mb-2">
                                 <div className="col-1">
                                   <GoXCircleFill className="text-danger" size={16} />
                                 </div>
                                 <div className="col small ms-2">InCorrect Answer</div>
                               </div>
                               <div className="row mb-2">
                                 <div className="col-1">
                                   <MinusCircle color="#ff9800" size={16} />
                                 </div>
                                 <div className="col small ms-2">Un Answered</div>
                               </div>
                               <div className="row mb-2">
                                 <div className="col-1">
                                   <FaCoins color="#FFD700" size={16} />
                                 </div>
                                 <div className="col small ms-2">Reward Points</div>
                               </div>
                             </div> */}
                        </div>

                        {/* Check my answers */}
                        <div className="text-start mt-4">
                          <a
                            href="#"
                            className="fw-bold small"
                            style={{ color: "#070759" }}
                          >
                            Check my answers
                          </a>
                        </div>
                      </div>
                    </div>
                    {/* <div className="d-flex justify-content-between align-items-center">
                         <p className="fw-semibold small" style={{ color: "#070759" }}>
                           <BsArrowRepeat className="me-1" size={18} />
                           Retry
                         </p>
                         <p className="fw-semibold small" style={{ color: "#070759" }}>
                           Next
                           <MdKeyboardArrowRight size={18} />
                         </p>
                       </div> */}
                  </div>

                  :

                  percentage > 70 && percentage <= 100

                    ?

                    <div size="lg" centered>
                      <div
                        className="rounded-4"
                        style={{
                          background:
                            "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                        }}
                      >
                        <div className="row">
                          <div className="col">
                            <div className="py-4 px-3 text-center">
                              <p
                                className="fw-semibold fs-5"
                                style={{ color: "rgba(0, 198, 36, 1)" }}
                              >
                                Excellent 🔥
                              </p>
                              <p className="small text-muted">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                eiusmod
                              </p>
                              <div>
                                <img
                                  src="/assets/images/jar/excellent.gif"
                                  style={{ width: "350px" }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="col">
                            <div
                              className="rounded-4 p-3 mb-4 text-white"
                              style={{ backgroundColor: "#0B1C7B" }}
                            >
                              <div className="">
                                <div className="d-flex  align-items-center flex-wrap">
                                  <p>You have scored</p>
                                  <p className="d-flex align-items-center gap-2 ms-3">
                                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                      {score}
                                    </span>
                                    <span className="text-white small">out of</span>
                                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                                      {totalScore}
                                    </span>
                                    <img
                                      src="/assets/images/jar/confetti.gif"
                                      alt="Party Confetti"
                                      width={40}
                                      style={{ marginLeft: "4px" }}
                                    />
                                  </p>
                                </div>
                                <div>
                                  <p className="mb-1 fw-light small">You have earned</p>
                                  <h5 className="fw-bold d-flex align-items-center">
                                    <span role="img" aria-label="coins">
                                      <img
                                        src="/images/points_reward.png"
                                        style={{ width: "25px" }}
                                        alt=""
                                      />
                                    </span>
                                    <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                                      {" "}
                                      <span className="fs-3">{rewardPoints}</span>
                                      <span className="small ms-2">Reward points</span>{" "}
                                    </span>
                                  </h5>
                                </div>
                              </div>
                            </div>

                            {/* Solution Percentage */}
                            <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
                              Solution Percentage
                            </h6>
                            <div className="row">
                              <div
                                className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                                style={{
                                  width: "120px",
                                  height: "120px",
                                  fontSize: "24px",
                                  fontWeight: "bold",
                                  color: "#00c624",
                                  border: "5px solid #00c624",
                                }}
                              >
                                {percentage}
                              </div>

                            </div>

                            {/* Check my answers */}
                            <div className="text-start mt-4">
                              <a
                                href="#"
                                className="fw-bold small"
                                style={{ color: "#070759" }}
                              >
                                Check my answers
                              </a>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>


                    :

                    <></>
              }

            </Modal.Body>


          </Modal>

        </>

      )}

      {/* For test preview */}
      <Modal
        show={showModal}
        keyboard={false}
        onHide={() => setShowModal(false)}
        size="lg"
        backdrop="static"
        centered
        contentClassName="bg-white px-3 py-2 rounded-4"
      >
        <Modal.Body>
          <div className="mb-2 d-flex justify-content-between">
            <h5 className="fw-bold">Test details</h5>
            <div className="">
              {/* <button
                className="btn-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              ></button> */}
            </div>
          </div>
          <div>
            {" "}
            <p className="mb-2 small fw-semibold">
              <span className="fw-semibold text-muted"></span>
              {chapterName}
            </p>
          </div>
          <div className="mt-3 info-card text-white d-flex justify-content-between rounded-4 px-4 py-3 mb-4">
            <div>
              <p className="mb-1 small">Start Date & Time</p>
              <strong>{currentDateAndTime}</strong>
            </div>
            <div>
              <p className="mb-1 small">Duration</p>
              <strong>{testDetails?.durationTime} mins</strong>
            </div>
            <div>
              <p className="mb-1 small">Attempts</p>
              <strong>{testDetails?.attemptCount}</strong>
            </div>
            <div>
              <p className="mb-1 small">No.of Questions</p>
              <strong>{testDetails?.numberOfQuestions}</strong>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-5">
              <h6 className="fw-semibold mb-3">Question models:</h6>
              <p className="mb-3 small text-muted">
                1 Marks : <strong className="ms-3">15 questions</strong>
              </p>
              <p className="mb-3 small text-muted">
                2 Marks : <strong className="ms-3">8 questions</strong>
              </p>
              <p className="mb-3 small text-muted">
                5 Marks : <strong className="ms-3">5 questions</strong>
              </p>
            </div>

            <div className="col-7">
              <div className="border border-warning shadow bg-light rounded-3 px-3 py-2">
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-warning-subtle p-2 rounded-circle">
                    {/* <BsCoin size={24} color="#f0ad4e" /> */}
                    <img
                      src="/images/certificate/coin.png"
                      alt=""
                      style={{ width: "24px", height: "24px" }}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <p className="mb-0 fw-semibold text-dark">
                      You will get reward points for each mark
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <AudioInstructionsComponent instructions={instructions} name={"test"} />

          <div className="form-check mt-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="agreeCheck"
              checked={agree}
              onChange={() => {
                setAgree(!agree)
              }}
            />
            <label className="form-check-label small" htmlFor="agreeCheck">
              I have read and understood the instructions.
            </label>
          </div>

          <div className="text-center mt-4">
            <button
              className="btn"
              disabled={!agree || loading}
              onClick={() => {
                if (user?.instructions.find(inst => inst.name === "test")?.listened !== true) {
                  toastError("Play all instructions before starting the test");
                  return
                }
                requestMicAccess()
              }}
              style={{
                padding: "10px 50px",
                backgroundColor: "#06103B",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
            >
              {loading ? "Loading..." : "Start Test"}
            </button>
          </div>
        </Modal.Body>
      </Modal>


      {/* Detailed images view */}

      {showDetailedImage && image[selectedQuestionId]?.[selectedImageIndex] && (
        <div className="fullscreen-overlay" onClick={() => setShowDetailedImage(false)}>
          <img
            src={image[selectedQuestionId][selectedImageIndex]}
            alt="Detailed View"
            className="detailed-image"
          />
        </div>
      )}


      {/* Question detailed image view */}


      {previewQuesImage && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          onClick={() => setPreviewQuesImage(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-body p-0">
                <img src={previewQuesImage} alt="Preview" className="img-fluid rounded" />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setPreviewQuesImage(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Check for COmpletion  */}

      {showSubmitModal && (
        <SubmitModal
          show={showSubmitModal}
          // onCancel={handleCancel}
          onFinalSubmit={() => handleSubmitTest({ timeout: false })}
          onCheckAndSubmit={handleCheckAndSubmit}
          answers={userAnswers}
          total={questions.length}
        />
      )
      }




      {/* End of Score Card */}


      {/* Set of detailed image view */}
      <style>{`
            .tracker-btn {
              width: 36px;
              height: 36px;
              border-radius: 10px;
              font-weight: 500;
              border: 1px solid #ccc;
              background: white;
              color: #000;
            }
              .tracker-btn.highlight-red {
  border: 2px solid red !important;
}
            .tracker-btn.current {
              background-color: #002eff;
              color: white;
            }
            .tracker-btn.answered {
              background-color: #2ebf34;
              color: white;
            }
            .legend-item {
              display: flex;
              align-items: center;
              gap: 4px;
            }
            .box {
              width: 12px;
              height: 12px;
              border-radius: 10px;
            }
            .current-box {
              background-color: #002eff;
            }
            .answered-box {
              background-color: #2ebf34;
            }
            .not-answered-box {
              border: 1px solid #333;
            }
            // .digit-box {
            //   background-color: #f4f3f7;
            //   width: 32px;
            //   height: 40px;
            //   display: flex;
            //   justify-content: center;
            //   align-items-center;
            //   border-radius: 8px;
            //   font-size: 16px;
            //   font-weight: 600;
            //   animation: fadeScale 0.3s ease-in-out;
            // }
            .digit-box {
          background-color: #f4f3f7;
          width: 32px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          animation: fadeScale 0.3s ease-in-out;
        }
           .digit-box-danger {
          background-color: #f4f3f7;
          width: 32px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          color: red;
          animation: fadeScale 0.3s ease-in-out;
        }

            .tab-container {
              border: 1px solid #06103B;
              border-radius: 8px;
              overflow: hidden;
            }
            .tab-buttons {
              display: flex;
              background-color: #f8f9fa;
              // border-bottom: 1px solid #ddd;
            }
            .tab-button {
              flex: 1;
              padding: 12px 16px;
              border: none;
              background-color: transparent;
              cursor: pointer;
              font-weight: 500;
              transition: all 0.3s ease;
              border-right: 1px solid #ddd;
            }
            .tab-button:last-child {
              border-right: none;
            }
            .tab-button.active {
              background-color: #06103B;
              color: white;
            }
            .tab-button:hover:not(.active) {
              background-color: #e9ecef;
            }
            .tab-content {
              // background-color: white;
              padding: 0;
            }
            .tab-content .p-3 {
              border: none;
              margin: 0;
              border-radius: 0;
            }
              .fullscreen-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.85);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  cursor: zoom-out;
}

.detailed-image {
  max-width: 90%;
  max-height: 90%;
  border-radius: 10px;
  box-shadow: 0 0 30px rgba(255,255,255,0.2);
  transition: transform 0.3s ease-in-out;
}
  .image-hover {
  transition: background-color 0.3s;
}

.image-hover:hover {
  background-color: #e0e0e0; /* light gray */
}
  .image-container {
  position: relative;
}

.delete-icon {
  position: absolute;
  top: 4px;
  right: 4px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  padding: 2px 5px;
  font-size: 12px;
  cursor: pointer;
  display: none;
  z-index: 1;
}

.image-container:hover .delete-icon {
  display: block;
}
  .disabled-qr {
  pointer-events: none;
}



          `}</style>
    </>
  );
};

export default Screen_Test;
