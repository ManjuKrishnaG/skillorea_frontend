import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import "../../styles/dashboard.css";
import { Row, Col, Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { toastError, toastSuccess, toastWarning } from "../../utils/toastUtils";
import { skill_development_get_questions, skill_development_is_valid, skill_development_test_validate } from "../../redux/super_admin/skill_developmentSlice";
import { useAuth } from "../../hooks/AuthContext";
import TestPeview from "../../components/Test/previewModalSD";
import { Modal, Button } from "react-bootstrap";
import useKioskRestrictions from "../test_screen/restrictions";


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

    if (secondsLeft <= 300 && !shownToastRef.current) {
      toastWarning("You have less than 5 minutes left to complete the test.");
      shownToastRef.current = true;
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
      <div className="d-flex justify-content-center gap-4">
        <TimeBox label="hours" value={hrs} isDanger={isDanger} />
        <span className="colon">:</span>
        <TimeBox label="minutes" value={mins} isDanger={isDanger} />
        <span className="colon">:</span>
        <TimeBox label="seconds" value={secs} isDanger={isDanger} />
      </div>
    </div>
  );
});

const TimeBox = ({ label, value, isDanger }) => (
  <div className="d-flex flex-column align-items-center">
    <div className="d-flex gap-1">
      <div className={isDanger ? "digit-box-danger" : "digit-box"}>{value[0]}</div>
      <div className={isDanger ? "digit-box-danger" : "digit-box"}>{value[1]}</div>
    </div>
    <p className="label">{label}</p>
  </div>
);

const formatElapsed = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const QuizResultsView = ({ endTime }) => {
  console.log("end time", endTime)
  const { testValidation, testValidationLoading, testValidationError } = useSelector((state) => state.skills);
  const [currentQIndex, setCurrentQIndex] = useState(0);

  // Get validated answers from the testValidation response
  const validatedAnswers = testValidation?.data?.validatedAnswers || [];




  if (testValidationLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (testValidationError) {
    return (
      <div className="alert alert-danger" role="alert">
        Error loading test results: {testValidationError}
      </div>
    );
  }

  if (!validatedAnswers.length) {
    return (
      <div className="alert alert-info" role="alert">
        No test results available.
      </div>
    );
  }

  return (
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
              {Math.floor(testValidation?.data?.validatedAnswers.reduce(
                (sum, ans) => sum + ans.obtainedMarks,
                0
              ))}{" "}
              /{" "}
              {Math.floor(testValidation?.data?.validatedAnswers.reduce(
                (sum, ans) => sum + ans.totalMark,
                0
              ))}
            </span>
          </div>
        </div>

        <div className="results-list">
          {testValidation?.data?.validatedAnswers.map(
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
                <div className="d-flex justify-content-between align-items-start mb-2">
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
                        : result.aiFeedback
                          ?.toLowerCase()
                          .includes("partially")
                          ? "bg-warning"
                          : "bg-danger"
                        }`}
                    >
                      {result.obtainedMarks}/{result.totalMarks}{" "}
                      marks
                    </span>
                    <i
                      style={{ backgroundColor: "transparent" }}
                      className={`fas ${result.isCorrect
                        ? "fa-check-circle text-success"
                        : result.aiFeedback
                          ?.toLowerCase()
                          .includes("partially")
                          ? "fa-exclamation-triangle text-warning"
                          : "fa-times-circle text-danger"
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

                  {result.aiFeedback && (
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
                  )}
                </div>
              </div>
            )
          )}
        </div>

        <div className="text-center mt-4 mb-4">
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
  );
};

const QuizTestView = ({
  questions,
  currentQIndex,
  setCurrentQIndex,
  answers,
  handleOptionChange,
  getStatusClass,
  evaluate,
  testValidationLoading
}) => {
  return (
    <Card className="p-4 mb-4 shadow-sm border-0" style={{ backgroundColor: "#f5f4f7" }}>
      <Row>
        <Col md={8} className="mb-4">
          <h5 className="fw-bold" style={{ color: "#06103B" }}>
            1 mark - Question {currentQIndex + 1}
          </h5>
          <hr />
          <p className="fw-semibold text-dark">
            {questions?.[currentQIndex]?.questionContent}
          </p>

          <div className="mb-4">
            {questions?.[currentQIndex]?.options?.map((opt, i) => (
              <div className="form-check mb-2 py-2" key={i}>
                <input
                  className="form-check-input"
                  type="radio"
                  name={`question-${currentQIndex}`}
                  id={`q${currentQIndex}-opt${i}`}
                  checked={answers[currentQIndex]?.selectedOptionIndex === i}
                  onChange={() => handleOptionChange(currentQIndex, i)}
                />
                <label
                  className="form-check-label small text-muted"
                  htmlFor={`q${currentQIndex}-opt${i}`}
                >
                  {opt}
                </label>
              </div>
            ))}
          </div>
        </Col>

        <Col md={4} className="mb-4">
          <div className="d-flex align-items-center gap-3 mb-2">
            <span className="d-flex align-items-center gap-1">
              <div className="rounded-2 bg-primary" style={{ width: 12, height: 12 }}></div>
              Current
            </span>
            <span className="d-flex align-items-center gap-1">
              <div className="rounded-2 border border-secondary" style={{ width: 12, height: 12 }}></div>
              Not Answered
            </span>
            <span className="d-flex align-items-center gap-1">
              <div className="rounded-2 bg-success" style={{ width: 12, height: 12 }}></div>
              Answered
            </span>
          </div>

          <div className="d-flex justify-content-center flex-column align-items-center my-4">
            <div className="p-3 rounded" style={{ border: "2px solid #06103B" }}>
              <p className="fw-bold mb-2 text-center">1 Mark</p>
              <hr />
              <div className="d-flex flex-wrap gap-2">
                {questions?.map((_, idx) => (
                  <button
                    key={idx}
                    className={`btn slot-btn ${getStatusClass(idx)}`}
                    onClick={() => setCurrentQIndex(idx)}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Col>

        <Col md={12}>
          <div className="d-flex justify-content-end mb-4">
            <button
              className="btn"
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
              onClick={() => setCurrentQIndex(currentQIndex - 1)}
            >
              Previous
            </button>
            &nbsp;&nbsp;
            {currentQIndex === questions?.length - 1 ? (
              <button
                className="btn btn-success"
                style={{ padding: "10px 20px", fontWeight: 600 }}
                onClick={evaluate}
                disabled={testValidationLoading}
              >
                {testValidationLoading ? "Submitting..." : "Submit"}
              </button>
            ) : (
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
                onClick={() =>
                  setCurrentQIndex((prev) => Math.min(prev + 1, questions.length - 1))
                }
              >
                Next
              </button>
            )}
          </div>
        </Col>
      </Row>
    </Card>
  );
};

const Skill_Development_Test_Screen = () => {
  const [isToggled, setIsToggled] = useState(false);
  const { skillDevelopmentQuestions, shuffledIds, error, isValidTest, isValidTestLoading, isValidTestError } = useSelector((state) => state.skills);
  const [endTime, setEndTime] = useState(null);

  console.log("sheffled ids", shuffledIds)
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const [completed, setCompleted] = useState(false)
  const { id } = useParams();
  const chapterName = searchParams.get("title");
  const { testValidation, testValidationLoading, testValidationError } = useSelector((state) => state.skills);
  const { user } = useAuth();
  const timerRef = useRef();
  const [restrictions, setRestrictions] = useState(false)
  const [showScoreCard, setShowScoreCard] = useState(false)
  const [score, setScore] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [rewardPoints, setRewardPoints] = useState(0)
  const [percentage, setPercentage] = useState(0)
    const [isCompleted, setIsCompleted] = useState(false)
  const handleClose = () => setShowScoreCard(false);
  const answersRef = useRef([]);
  const shuffledIdsRef = useRef([]);

  const fetchQuestions = async () => {
    if (!id || !user) return;
    const formData = new FormData();
    formData.append("studentId", user?._id);
    formData.append("skillId", id);
    dispatch(skill_development_get_questions(formData));
    setRestrictions(true)
  };

  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = skillDevelopmentQuestions?.map((ques, index) => ({
    id: index + 1,
    _id: ques._id,
    questionContent: ques.question,
    options: ques.options,
  }));

  const handleOptionChange = (qIndex, selectedIndex) => {
    const updatedAnswers = [...answers];
    updatedAnswers[qIndex] = {
      questionId: questions[qIndex]._id,
      selectedOptionIndex: selectedIndex
    };
    setAnswers(updatedAnswers);
  };

  const getStatusClass = (index) => {
    if (currentQIndex === index) return "bg-primary text-white";
    if (answers[index] !== undefined) return "bg-success text-white";
    return "border border-secondary text-muted";
  };


  const convertScore = (score, maxScore) => {
    if (typeof score !== "number" || typeof maxScore !== "number" || maxScore === 0) {
      return 0;
    }
    const finalScore = ((score / maxScore) * 100).toFixed(2)
    return finalScore;
  };

  const evaluate = async ({ timeout }) => {
    if (!user) return;
    if (completed) return;

    if (timeout) {
      toastWarning("Test time is over, submitting your answers.");
    }

    if (timerRef.current?.stop) {
      timerRef.current.stop();
    }

    if(!timeout){
    
    }

    let elapsed = 0;
    let formatted = "00:00";
    if (timerRef.current?.getElapsedTime) {
      const timeData = timerRef.current.getElapsedTime();
      elapsed = timeData.elapsed;
      formatted = timeData.formatted;
    }
    setEndTime(formatted);

    const completeAnswers = shuffledIdsRef.current.map((qid) => {
      const existing = answersRef.current.find((a) => a.questionId === qid);
      return {
        questionId: qid,
        selectedOptionIndex: existing?.selectedOptionIndex ?? -1,
      };
    });

    const unanswered = completeAnswers.filter(question => question.selectedOptionIndex === -1).length

    if(unanswered > 0){
      toastError("Please answer all questions before submitting the test.")
      return
    }
    const formData = new FormData();
    formData.append("skillId", id);
    formData.append("userAnswers", JSON.stringify(completeAnswers));
    formData.append("shuffledOrder", JSON.stringify(shuffledIdsRef.current));
    formData.append("studentId", user?._id);

    const response = await dispatch(skill_development_test_validate(formData));
    if (skill_development_test_validate.fulfilled.match(response)) {
      console.log("test response", response)
      setRestrictions(false)
      setShowScoreCard(true);
      setScore(Math.floor(response.payload?.data?.obtainedMarks));
      setTotalScore(response.payload?.data?.totalMarks);
      setRewardPoints(response.payload?.data?.obtainedRewardPoints || 0);
      setPercentage(convertScore(Math.floor(response.payload?.data?.obtainedMarks || 0), response.payload?.data?.totalMarks || 25))
      setRestrictions(false)
      setIsCompleted(response?.payload?.data?.isCompleted)
    } else if (skill_development_test_validate.rejected.match(response)) {
      toastError("Something went wrong while submitting the test.");
      setRestrictions(false)
    setCompleted(true)
    }
  };

  // Check if we have validation results to show
  useEffect(() => {
    if (testValidation?.data?.validatedAnswers?.length > 0) {
      setShowResults(true);
    }
  }, [testValidation]);

  // Check for valid Test

  useEffect(() => {
    if (!id) return
    const formData = new FormData()
    formData.append("skillId", id)
    dispatch(skill_development_is_valid(formData))
  }, [id])


  // Restrictions
  useKioskRestrictions({
    restrictions: restrictions,
    completed: completed,
    handleSubmitTest:  evaluate
  });

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    shuffledIdsRef.current = shuffledIds;
  }, [shuffledIds]);

  return (
    <>
      {/* Preview Modal */}
      <TestPeview
        setShowModal={setShowModal}
        showModal={showModal}
        agree={agree}
        setAgree={setAgree}
        isValidTest={isValidTest}
        loading={loading}
        setLoading={setLoading}
        fetchQuestions={fetchQuestions}
        chapterName={chapterName}
        numberOfQuestions={"10"}
        seriesName={"sdTest"}
        durationTime={"30"}

      />

      {/* Main Content - Only show when modal is closed and questions exist */}
      {!showModal && questions && (
        <div className="dashboard">
          <div id="" className={isToggled ? "toggled" : ""}>
            <div className="container-fluid">
              <div className="my-4 d-flex justify-content-between">
                <p className="fw-semibold fs-5 mb-0">
                  {/* {showResults ? "Test Results - Skill Development" : "Skill Development Test"} */}
                  Skill Development : {chapterName}
                </p>
                <CountdownTimer ref={timerRef} hours={0} minutes={30} seconds={0} onComplete={({ elapsed, formatted }) => {
                  setEndTime(formatted);
                  evaluate({ timeout: true });
                }}
                  onEndTimeCalculated={(endTime) => {
                    console.log("Scheduled to end at:", endTime.toLocaleTimeString());
                  }} />         </div>

              {showResults ? (
                <QuizResultsView endTime={endTime} />
              ) : (
                <QuizTestView
                  questions={questions}
                  currentQIndex={currentQIndex}
                  setCurrentQIndex={setCurrentQIndex}
                  answers={answers}
                  handleOptionChange={handleOptionChange}
                  getStatusClass={getStatusClass}
                  evaluate={evaluate}
                  testValidationLoading={testValidationLoading}
                />
              )}
            </div>
          </div>
        </div>
      )}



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
                      </div>

                      {/* Check my answers */}
                      <div className="text-start mt-4 mb-4">
                        <span
                          onClick={handleClose}
                          className="fw-bold small mb-2"
                          style={{ color: "#070759", cursor : "pointer" }}
                        >
                          Check my answers
                        </span>

                      </div>
                    </div>
                  </div>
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

                        {/* Cert  */}
                  

                            

                        {/* cert */}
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
                        </div>
                        {/* Check my answers */}
                        <div className="text-start mt-4">
                          <span
                            onClick={handleClose}
                            className="fw-bold small mb-2"
                            style={{ color: "#070759", cursor : "pointer" }}
                          >
                            Check my answers
                          </span>
                        </div>
                      </div>
                    </div>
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
                            <div className="text-start mt-4 mb-4">
                              <span
                              onClick={handleClose}
                                className="fw-bold small"
                                style={{ color: "#070759", cursor: "pointer" }}
                              >
                                Check my answers
                              </span>
                            </div>
                          </div>
                        </div>
                                
                      </div>
                      
                    </div>
                  
                    :
                    <></>
              }

                    {!isCompleted ? (
  <div className="py-4 px-3 text-center">
    <p
      className="fw-semibold fs-5"
      style={{ color: "rgba(0, 198, 36, 1)" }}
    >
      Score above 85% to unlock your certificate!
    </p>
    <p className="small text-muted">
      Let’s revisit the key topics — every step takes you closer to mastery.
    </p>
   
  </div>
) : (
  <div className="py-4 px-3 text-center">
    <p
      className="fw-semibold fs-5"
      style={{ color: "rgba(0, 198, 36, 1)" }}
    >
      Great Work! 🎉
    </p>
    <p className="small text-muted">
      You've successfully earned your certificate. Keep shining!
    </p>
    
  </div>
)}

            </Modal.Body>


          </Modal>

        </>

      )}


      {/* End of score card */}

      {/* Styles */}
      <style>
        {`
          .btn.slot-btn {
            width: 38px;
            height: 38px;
            padding: 0;
            border-radius: 10px;
            font-weight: 500;
          }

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


          .label {
            font-size: 12px;
            font-weight: 500;
            margin-top: 6px;
            color: #000;
          }

          .colon {
            font-size: 24px;
            font-weight: 600;
          }

          @keyframes fadeScale {
            0% {
              transform: scale(0.95);
              opacity: 0.4;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </>
  );
};

export default Skill_Development_Test_Screen;