import React, { useEffect, useState } from "react";

import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { Modal, Button, Form } from "react-bootstrap";
import { GrTrash, GrUpdate } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import {
  chapter_question_answer_detail,
  delete_question,
  update_question,
} from "../../redux/super_admin/subject_syllabus_Slice";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import Sidebar from "../../layouts/sidebar";

const View_Detail = () => {
  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const [activeTab, setActiveTab] = useState("MCQ");
  const [showModal, setShowModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const handleOpenModal = (question) => {
    console.log("questionss", question)
    setSelectedQuestion(question);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedQuestion(null);
  };


  let questionType = {};

  const [currenrPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();
  const location = useLocation();
  const questionId = location.state?.questionId;

  const {
    questionDetailLoading,
    questionDetails,
    questionDetailError,
    updateQuestionLoading,
    updateQuestion,
    updateQuestionError,
    deleteQuestionLoading,
  } = useSelector((state) => state.subject);
  const [mappedQuestions, setMapedQuestions] = useState(null);
  const questionTypes = ["MCQ", "Short Answer", "State Precisely", "Answer in Brief", "Long Answer"];
  const [editedQuestion, setEditedQuestion] = useState({});

  const [selectedQuestionFiles, setSelectedQuestionFiles] = useState([]);
  const [selectedAnswerFiles, setSelectedAnswerFiles] = useState([]);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [imagesToRemove, setImagesToRemove] = useState({
    questionImages: [],
    answerImages: [],
  });

  const handleOpenDeleteModal = (question) => {
    setSelectedQuestion(question);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  useEffect(() => {
    if (selectedQuestion) {
      setEditedQuestion({ ...selectedQuestion });
    }
  }, [selectedQuestion]);

  useEffect(() => {
    if (!questionId) return;
    dispatch(
      chapter_question_answer_detail({ id: questionId, page: currenrPage })
    );
  }, [questionId]);

  useEffect(() => {
    if (questionDetails) {
      const mapped = questionDetails.reduce((acc, q) => {
        const type = q.questionType;
        if (type === "MCQ") {
          if (!acc.MCQ) acc.MCQ = [];

          acc.MCQ.push({
            _id: q._id,
            question: q.question,
            questionImage: q.image,
            options: q.options,
            correctOptionIndex: q.correctOptionIndex,
            correctAnswer: q.correctAnswer,
            mark: q.mark,
            answerImage: q.answerImage,
          });
        } else if (type === "Short Answer") {
          if (!acc["Short Answer"]) acc["Short Answer"] = [];
          acc["Short Answer"].push({
            _id: q._id,
            question: q.question,
            questionImage: q.image,
            answerKeyword: q.answerKeyword,
            correctAnswer: q.correctAnswer,
            mark: q.mark,
            answerImage: q.answerImage,
          });
        } else if (type === "State Precisely") {
          if (!acc["State Precisely"]) acc["State Precisely"] = [];
          acc["State Precisely"].push({
            _id: q._id,
            question: q.question,
            questionImage: q.image,
            answerKeyword: q.answerKeyword,
            correctAnswer: q.correctAnswer,
            mark: q.mark,
            answerImage: q.answerImage,
          });
        } else if (type === "Answer in Brief") {
          if (!acc["Answer in Brief"]) acc["Answer in Brief"] = [];
          acc["Answer in Brief"].push({
            _id: q._id,
            question: q.question,
            questionImage: q.image,
            answerKeyword: q.answerKeyword,
            correctAnswer: q.correctAnswer,
            mark: q.mark,
            answerImage: q.answerImage,
          });
        } else if (type === "Long Answer") {
          if (!acc["Long Answer"]) acc["Long Answer"] = [];
          acc["Long Answer"].push({
            _id: q._id,
            question: q.question,
            questionImage: q.image,
            answerKeyword: q.answerKeyword,
            correctAnswer: q.correctAnswer,
            mark: q.mark,
            answerImage: q.answerImage,
          });
        }

        return acc;
      }, {});
      setMapedQuestions(mapped);
    }
  }, [questionDetails]);

  useEffect(() => {
    if (selectedQuestion) {
      setEditedQuestion({ ...selectedQuestion });
    }
  }, [selectedQuestion]);

  // Question Image change

  const handleQuestionImageChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setSelectedQuestionFiles((prev) => [...prev, ...previews]); // ✅ append
  };

  const handleRemoveQuestionImage = (index, e) => {
    e.stopPropagation();

    e.preventDefault();
    setSelectedQuestionFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Answer Image change

  const handleAnswerImageChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setSelectedAnswerFiles((prev) => [...prev, ...previews]); // ✅ append
  };

  const handleRemoveAnswerImage = (index, e) => {
    e.stopPropagation();

    e.preventDefault();
    setSelectedAnswerFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Mark for removal

  const toggleImageRemoval = (type, index) => {
    setImagesToRemove((prev) => {
      const currentArray = prev[type];
      const isMarked = currentArray?.includes(index);

      if (isMarked) {
        // Remove from removal list
        return {
          ...prev,
          [type]: currentArray.filter((i) => i !== index),
        };
      } else {
        // Add to removal list
        return {
          ...prev,
          [type]: [...currentArray, index],
        };
      }
    });
  };

  // Update question

  const handleUpdateQuestion = async () => {
    try {
      const formData = new FormData();

      // Add basic question data
      formData.append("questionCollectionId", questionId); // Make sure this variable is available
      formData.append("questionId", editedQuestion._id);
      formData.append("question", editedQuestion.question || "");
      formData.append("correctAnswer", editedQuestion.correctAnswer || "");
      formData.append("mark", editedQuestion.mark || 0);
      formData.append(
        "answerKeyword",
        JSON.stringify(editedQuestion.answerKeyword || [])
      );

      if (activeTab === "MCQ") {
        formData.append(
          "options",
          JSON.stringify(editedQuestion.options || [])
        );
      formData.append("correctOptionIndex", editedQuestion.correctOptionIndex)
      }

      const remainingQuestionImages = (
        editedQuestion.questionImage || []
      ).filter((img, index) => !imagesToRemove.questionImages.includes(index));

      const remainingAnswerImages = (editedQuestion.answerImage || []).filter(
        (img, index) => !imagesToRemove.answerImages.includes(index)
      );

      if (remainingQuestionImages.length > 0) {
        formData.append(
          "existingQuestionImages",
          JSON.stringify(remainingQuestionImages)
        );
      }

      if (remainingAnswerImages.length > 0) {
        formData.append(
          "existingAnswerImages",
          JSON.stringify(remainingAnswerImages)
        );
      }

      selectedQuestionFiles.forEach((file, index) => {
        formData.append(
          `questionImages_${editedQuestion._id}_${index}`,
          file.file
        );
      });

      selectedAnswerFiles.forEach((file, index) => {
        formData.append(
          `answerImages_${editedQuestion._id}_${index}`,
          file.file
        );
      });

      const response = await dispatch(update_question(formData));
      if (update_question.fulfilled.match(response)) {
        toastSuccess("Question updated Successfully");
        handleCloseModal();
        setImagesToRemove({
          questionImages: [],
          answerImages: [],
        });

        dispatch(
          chapter_question_answer_detail({ id: questionId, page: currenrPage })
        );
      } else if (update_question.rejected.match(response)) {
        toastError("Failed t update question");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Network error occurred while updating question");
    }
  };

  const deleteQuestion = async () => {
    const formData = new FormData();
    formData.append("questionCollectionId", questionId);
    formData.append("questionId", editedQuestion?._id);
    const response = await dispatch(delete_question(formData));

    if (delete_question.fulfilled.match(response)) {
      toastSuccess("Question deleted successfully");
      setSelectedQuestion(null);

      setImagesToRemove({
        questionImages: [],
        answerImages: [],
      });
      handleCloseDeleteModal();
      dispatch(
        chapter_question_answer_detail({ id: questionId, page: currenrPage })
      );
    } else if (delete_question.rejected.match(response)) {
      toastError("Failed to remove question");
    }
  };

  return (
    <>
      {questionDetailLoading && (
        <div className="loader-backdrop">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container mt-5">
              <div className="d-flex justify-content-between w-100 mt-4 mb-4">
                <div>
                  <p className="fw-semibold fs-5">
                    Questions & Answers Details
                  </p>
                </div>
                <div className="text-center">
                  <Link
                    to="/superadmin/Q&a"
                    className="btn px-3 me-2 py-2"
                    style={{
                      background: "#170645",
                      color: "#fff",
                      fontSize: "14px",
                    }}
                  >
                    <i className="fa-solid fa-arrow-left text-white me-2"></i>
                    Back to List
                  </Link>
                </div>
              </div>

              <div className="my-5">
                <div
                  className="card border-0 rounded-4 p-4"
                  style={{ backgroundColor: "#f4f4ff" }}
                >
                  {/* Toggle Buttons */}
                  <div className="d-flex justify-content-center">
                    <div
                      className="btn-group mb-4"
                      role="group"
                      style={{ width: "500px" }}
                    >
                      {questionTypes?.map((type) => (
                        <button
                          key={type}
                          className={`btn ${
                            activeTab === type
                              ? "bg-custom text-white"
                              : "border text-custom bg-white"
                          }`}
                          onClick={() => setActiveTab(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div>
                    {mappedQuestions?.[activeTab]?.map((q, idx) => (
                      <div key={idx} className="mb-4">
                        <div className="d-flex justify-content-between align-items-start">
                          <p className="fw-bold">
                            Q{idx + 1}: {q.question}
                          </p>
                         
                          <div className="d-flex justify-content-end">
                            <button
                              className="btn btn-sm ms-3"
                              style={{
                                padding: "8px 0px",
                                width: "125px",
                                backgroundColor: "#ff9500",
                                color: "white",
                                border: "1px solid #ff7b00",
                                borderRadius: "20px",
                                fontSize: "14px",
                                fontWeight: "600",
                                cursor: "pointer",
                              }}
                              onClick={() => handleOpenModal(q)}
                            >
                              <GrUpdate /> Update
                            </button>

                            {/* Delete icon */}
                            <button
                              className="btn btn-sm ms-3"
                              style={{
                                padding: "8px 0px",
                                width: "125px",
                                backgroundColor: "red",
                                color: "white",
                                borderRadius: "20px",
                                fontSize: "14px",
                                fontWeight: "600",
                                cursor: "pointer",
                              }}
                              disabled={deleteQuestionLoading}
                              onClick={() => handleOpenDeleteModal(q)}
                            >
                              <GrTrash />{" "}
                              {deleteQuestionLoading ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </div>

                        {/* 1M MCQ Layout */}
                        {activeTab === "MCQ" && (
                          <>
                            <ul className="list-group my-2">
                               {/* Question Image */}

                           {Array.isArray(q.questionImage) &&
                            q.questionImage.length > 0 ? (
                              <>
                                {q.questionImage.map((imgSrc, i) => (
                                  
                                  <img
                                    key={i}
                                    src={imgSrc}
                                    alt={`question-img-${i}`}
                                    className="me-2 mb-2"
                                    style={{ maxWidth: "150px" }}
                                  />
                                ))}
                              </>
                            ) : typeof q.questionImage === "string" ? (
                              <>
                                <p>Question Image</p>
                                <img
                                  src={q.questionImage}
                                  alt="question-img"
                                  style={{ maxWidth: "150px" }}
                                />
                              </>
                            ) : (
                              <p className="text-danger">No Images</p>
                            )}

                          {/* End of question Image */}
                              {q.options.map((opt, i) => (
                                <li
                                  key={i}
                                  // className={`list-group-item d-flex align-items-center ${
                                  //   opt === q.answer
                                  //     ? "list-group-item-success"
                                  //     : ""
                                  // }`}
                                  className={`list-group-item d-flex align-items-center ${
                                    opt === q.correctAnswer ? "" : ""
                                  }`}
                                >
                                  <input
                                    className="form-check-input me-2"
                                    type="checkbox"
                                    disabled
                                    checked={opt === q.correctAnswer}
                                    readOnly
                                  />
                                  {opt}
                                </li>
                              ))}
                            </ul>

                            <p className="fw-bold" style={{ color: "#00c624" }}>
                              <span>Answer:</span> {q.correctAnswer}
                            </p>
                            
                          </>
                        )}

                        {/* 2M and 5M Layout */}
                        {(activeTab === "Short Answer" ||
                          activeTab === "Long Answer" ||
                          activeTab === "State Precisely" ||
                          activeTab === "Answer in Brief") && (
                          <>
                            <p>
                              <strong>Answer:</strong>{" "}
                              <span className="small"> {q.correctAnswer}</span>
                            </p>
                            <h6>Question Image</h6>

                            {Array.isArray(q.questionImage) &&
                            q.questionImage.length > 0 ? (
                              <>
                                {q.questionImage.map((imgSrc, i) => (
                                  <img
                                    key={i}
                                    src={imgSrc}
                                    alt={`question-img-${i}`}
                                    className="me-2 mb-2"
                                    style={{ maxWidth: "150px" }}
                                  />
                                ))}
                              </>
                            ) : typeof q.questionImage === "string" ? (
                              <>
                                <p>Question Image</p>
                                <img
                                  src={q.questionImage}
                                  alt="question-img"
                                  style={{ maxWidth: "150px" }}
                                />
                              </>
                            ) : (
                              <p className="text-danger">No Images</p>
                            )}

                            <p className="fw-bold" style={{ color: "#00c624" }}>
                              <span>Keyword:</span>{" "}
                              {Array.isArray(q.answerKeyword)
                                ? q.answerKeyword.join(", ")
                                : "None"}
                            </p>
                            <h6>Answer Image</h6>

                            {Array.isArray(q.answerImage) ? (
                              <>
                                {q.answerImage.map((imgSrc, i) => (
                                  <img
                                    key={i}
                                    src={imgSrc}
                                    alt={`answer-img-${i}`}
                                    className="me-2 mb-2"
                                    style={{ maxWidth: "150px" }}
                                  />
                                ))}
                              </>
                            ) : typeof q.answerImage === "string" ? (
                              <img
                                src={q.answerImage}
                                alt="answer-img"
                                style={{ maxWidth: "150px" }}
                              />
                            ) : (
                              <p className="text-danger">No Answer Images</p>
                            )}
                          </>
                        )}

                        <hr />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal */}
                <Modal show={showModal} onHide={handleCloseModal} centered>
                  <Modal.Header closeButton>
                    <Modal.Title>Update {activeTab} Question</Modal.Title>
                  </Modal.Header>
                  <Modal.Body>
                    <Form onSubmit={(e) => e.preventDefault()}>
                      {/* Question */}
                      <Form.Group className="mb-3">
                        <Form.Label>Question</Form.Label>
                        <Form.Control
                          type="text"
                          value={editedQuestion?.question || ""}
                          onChange={(e) =>
                            setEditedQuestion((prev) => ({
                              ...prev,
                              question: e.target.value,
                            }))
                          }
                        />
                      </Form.Group>

                      {/* Question Image Preview */}
                      {Array.isArray(editedQuestion?.questionImage) &&
                        editedQuestion.questionImage.length > 0 && (
                          <>
                            <Form.Group className="mb-3">
                              <Form.Label>Existing Question Images</Form.Label>
                              <div className="d-flex flex-wrap gap-2">
                                {editedQuestion.questionImage.map(
                                  (imgSrc, index) => (
                                    <div
                                      key={index}
                                      style={{ position: "relative" }}
                                    >
                                      <img
                                        src={imgSrc}
                                        alt={`question-${index}`}
                                        style={{
                                          maxWidth: "100px",
                                          opacity:
                                            imagesToRemove.questionImages?.includes(
                                              index
                                            )
                                              ? 0.5
                                              : 1,
                                          filter:
                                            imagesToRemove.questionImages?.includes(
                                              index
                                            )
                                              ? "grayscale(100%)"
                                              : "none",
                                        }}
                                        className="mb-2"
                                      />

                                      {/* Checkbox to mark for removal */}
                                      <div
                                        style={{
                                          position: "absolute",
                                          top: "5px",
                                          left: "5px",
                                          background: "rgba(0,0,0,0.7)",
                                          borderRadius: "3px",
                                          padding: "2px",
                                        }}
                                      >
                                        <Form.Check
                                          type="checkbox"
                                          id={`remove-question-${index}`}
                                          checked={imagesToRemove.questionImages?.includes(
                                            index
                                          )}
                                          onChange={() =>
                                            toggleImageRemoval(
                                              "questionImages",
                                              index
                                            )
                                          }
                                          label=""
                                          style={{ margin: 0 }}
                                        />
                                      </div>

                                      {/* Show "Will be removed" indicator */}
                                      {imagesToRemove.questionImages?.includes(
                                        index
                                      ) && (
                                        <div
                                          style={{
                                            position: "absolute",
                                            bottom: "0",
                                            left: "0",
                                            right: "0",
                                            background: "rgba(255,0,0,0.8)",
                                            color: "white",
                                            fontSize: "10px",
                                            textAlign: "center",
                                            padding: "2px",
                                          }}
                                        >
                                          Will be removed
                                        </div>
                                      )}
                                    </div>
                                  )
                                )}
                              </div>
                              {imagesToRemove.questionImages?.length > 0 && (
                                <small className="text-muted">
                                  {imagesToRemove.questionImages?.length}{" "}
                                  image(s) marked for removal
                                </small>
                              )}
                            </Form.Group>
                          </>
                        )}

                      <Form.Group className="mb-3">
                        <Form.Label>Upload New Question Images</Form.Label>
                        <div className="d-flex flex-wrap gap-2">
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleQuestionImageChange}
                          />
                        </div>

                        {selectedQuestionFiles.length > 0 && (
                          <div className="mt-3 d-flex flex-wrap gap-2">
                            {selectedQuestionFiles.map((item, idx) => (
                              <div
                                key={idx}
                                style={{ position: "relative", width: "100px" }}
                              >
                                <img
                                  src={item.previewUrl}
                                  alt={`questionImage_${editedQuestion._id}_${idx}`}
                                  style={{
                                    width: "100px",
                                    height: "100px",
                                    objectFit: "cover",
                                    borderRadius: "5px",
                                  }}
                                />
                                <Button
                                  type="button"
                                  onClick={(e) =>
                                    handleRemoveQuestionImage(idx, e)
                                  }
                                  style={{
                                    position: "absolute",
                                    top: "-8px",
                                    right: "-8px",
                                    background: "red",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "50%",
                                    width: "20px",
                                    height: "20px",
                                    cursor: "pointer",
                                    fontSize: "12px",
                                  }}
                                >
                                  ×
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </Form.Group>

                      {/* MCQ Section */}
                      {activeTab === "MCQ" && (
                        <>
                          <Form.Group className="mb-3">
                            <Form.Label>Options</Form.Label>
                            {editedQuestion?.options?.map((opt, i) => (
                              <div
                                key={i}
                                className="d-flex align-items-center mb-2"
                              >
                                <Form.Control
                                  value={opt}
                                  onChange={(e) => {
                                    const updatedOptions = [
                                      ...editedQuestion.options,
                                    ];
                                    updatedOptions[i] = e.target.value;
                                    setEditedQuestion((prev) => {
                                      const newCorrectAnswer =
                                        prev.correctOptionIndex === i
                                          ? e.target.value
                                          : prev.correctAnswer;
                                      return {
                                        ...prev,
                                        options: updatedOptions,
                                        correctAnswer: newCorrectAnswer,
                                       
                                      };
                                    });
                                  }}
                                />
                                <Form.Check
                                  type="radio"
                                  name="correctOption"
                                  className="ms-2"
                                  checked={
                                    editedQuestion?.correctOptionIndex === i
                                  }
                                  onChange={() =>
                                    setEditedQuestion((prev) => ({
                                      ...prev,
                                      correctOptionIndex: i,
                                      correctAnswer: editedQuestion.options[i],
                                    }))
                                  }
                                />
                              </div>
                            ))}
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label>Correct Option Index</Form.Label>
                            <Form.Control
                              readOnly
                              value={editedQuestion?.correctOptionIndex ?? ""}
                            />
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label>Correct Answer</Form.Label>
                            <Form.Control
                              readOnly
                              value={editedQuestion?.correctAnswer || ""}
                            />
                          </Form.Group>
                        </>
                      )}

                      {/* Short/Long Answer */}
                      {(activeTab === "Short Answer" ||
                          activeTab === "Long Answer" ||
                          activeTab === "State Precisely" ||
                          activeTab === "Answer in Brief") && (
                        <>
                          <Form.Group className="mt-3">
                            <Form.Label>Answer Keywords</Form.Label>
                            {editedQuestion?.answerKeyword?.map((kw, i) => (
                              <div key={i} className="d-flex mb-2 gap-2">
                                <Form.Control
                                  type="text"
                                  value={kw}
                                  onChange={(e) =>
                                    setEditedQuestion((prev) => {
                                      const updatedKeywords = [
                                        ...prev.answerKeyword,
                                      ];
                                      updatedKeywords[i] = e.target.value;
                                      return {
                                        ...prev,
                                        answerKeyword: updatedKeywords,
                                      };
                                    })
                                  }
                                />
                                <Button
                                  variant="danger"
                                  size="sm"
                                  onClick={() =>
                                    setEditedQuestion((prev) => {
                                      const updatedKeywords = [
                                        ...prev.answerKeyword,
                                      ];
                                      updatedKeywords.splice(i, 1);
                                      return {
                                        ...prev,
                                        answerKeyword: updatedKeywords,
                                      };
                                    })
                                  }
                                >
                                  Remove
                                </Button>
                              </div>
                            ))}

                            {/* Force Change Button */}
                            <Button
                              variant="warning"
                              size="sm"
                              className="mb-3"
                              onClick={() => {
                                setEditedQuestion((prev) => {
                                  // Check if any keyword contains commas (malformed format)
                                  const hasCommaKeywords = prev.answerKeyword?.some(kw => kw.includes(','));

                                  if (hasCommaKeywords) {
                                    // Convert malformed keywords to proper format
                                    const updatedKeywords = prev.answerKeyword.flatMap(kw => {
                                      // If keyword contains commas, split it
                                      if (kw.includes(',')) {
                                        return kw.split(',').map(k => k.trim()).filter(k => k.length > 0);
                                      }
                                      // If no commas, keep as is
                                      return kw;
                                    });

                                    return {
                                      ...prev,
                                      answerKeyword: updatedKeywords,
                                    };
                                  }

                                  return prev;
                                });
                              }}
                            >
                              Force Change Keywords
                            </Button>

                            {/* Add New Keyword Button */}
                            <Button
                              variant="success"
                              size="sm"
                              onClick={() =>
                                
                                setEditedQuestion((prev) => ({
                                  ...prev,
                                  answerKeyword: [...prev.answerKeyword, ""],
                                }))
                              }
                            >
                              Add Keyword
                            </Button>
                            {/* <Button
                              variant="primary"
                              size="sm"
                              onClick={() =>
                                setEditedQuestion((prev) => ({
                                  ...prev,
                                  answerKeyword: [
                                    ...(prev.answerKeyword || []),
                                    "",
                                  ],
                                }))
                              }
                            >
                              + Add Keyword
                            </Button> */}
                          </Form.Group>

                          <Form.Group className="mb-3">
                            <Form.Label>Correct Answer</Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              value={editedQuestion?.correctAnswer || ""}
                              onChange={(e) =>
                                setEditedQuestion((prev) => ({
                                  ...prev,
                                  correctAnswer: e.target.value,
                                }))
                              }
                            />
                          </Form.Group>
                        </>
                      )}

                      {/* Mark */}
                      <Form.Group className="mb-3">
                        <Form.Label>Mark</Form.Label>
                        <Form.Control
                          type="number"
                          value={editedQuestion?.mark || ""}
                          onChange={(e) =>
                            setEditedQuestion((prev) => ({
                              ...prev,
                              mark: parseInt(e.target.value),
                            }))
                          }
                        />
                      </Form.Group>

                      {/* Answer Image Preview */}
                      {Array.isArray(editedQuestion?.answerImage) &&
                        editedQuestion.answerImage.length > 0 && (
                          <Form.Group className="mb-3">
                            <Form.Label>Existing Answer Images</Form.Label>
                            <div className="d-flex flex-wrap gap-2">
                              {editedQuestion.answerImage.map(
                                (imgSrc, index) => (
                                  <div
                                    key={index}
                                    style={{ position: "relative" }}
                                  >
                                    <img
                                      src={imgSrc}
                                      alt={`answer-${index}`}
                                      style={{
                                        maxWidth: "100px",
                                        opacity:
                                          imagesToRemove.answerImages?.includes(
                                            index
                                          )
                                            ? 0.5
                                            : 1,
                                        filter:
                                          imagesToRemove.answerImages?.includes(
                                            index
                                          )
                                            ? "grayscale(100%)"
                                            : "none",
                                      }}
                                      className="mb-2"
                                    />

                                    {/* Checkbox to mark for removal */}
                                    <div
                                      style={{
                                        position: "absolute",
                                        top: "5px",
                                        left: "5px",
                                        background: "rgba(0,0,0,0.7)",
                                        borderRadius: "3px",
                                        padding: "2px",
                                      }}
                                    >
                                      <Form.Check
                                        type="checkbox"
                                        id={`remove-answer-${index}`}
                                        checked={imagesToRemove.answerImages?.includes(
                                          index
                                        )}
                                        onChange={() =>
                                          toggleImageRemoval(
                                            "answerImages",
                                            index
                                          )
                                        }
                                        label=""
                                        style={{ margin: 0 }}
                                      />
                                    </div>

                                    {/* Show "Will be removed" indicator */}
                                    {imagesToRemove.answerImages?.includes(
                                      index
                                    ) && (
                                      <div
                                        style={{
                                          position: "absolute",
                                          bottom: "0",
                                          left: "0",
                                          right: "0",
                                          background: "rgba(255,0,0,0.8)",
                                          color: "white",
                                          fontSize: "10px",
                                          textAlign: "center",
                                          padding: "2px",
                                        }}
                                      >
                                        Will be removed
                                      </div>
                                    )}
                                  </div>
                                )
                              )}
                            </div>
                            {imagesToRemove.answerImages?.length > 0 && (
                              <small className="text-muted">
                                {imagesToRemove.answerImages?.length} image(s)
                                marked for removal
                              </small>
                            )}
                          </Form.Group>
                        )}

                      {/* Answer new image upload */}

                      {(activeTab === "Short Answer" ||
                          activeTab === "Long Answer" ||
                          activeTab === "State Precisely" ||
                          activeTab === "Answer in Brief") && (
                        <Form.Group className="mb-3">
                          <Form.Label>Upload New Answer Images</Form.Label>
                          <div className="d-flex flex-wrap gap-2">
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={handleAnswerImageChange}
                            />
                          </div>

                          {selectedAnswerFiles.length > 0 && (
                            <div className="mt-3 d-flex flex-wrap gap-2">
                              {selectedAnswerFiles.map((item, idx) => (
                                <div
                                  key={idx}
                                  style={{
                                    position: "relative",
                                    width: "100px",
                                  }}
                                >
                                  <img
                                    src={item.previewUrl}
                                    alt={`answerImage_${editedQuestion._id}_${idx}`}
                                    style={{
                                      width: "100px",
                                      height: "100px",
                                      objectFit: "cover",
                                      borderRadius: "5px",
                                    }}
                                  />
                                  <Button
                                    type="button"
                                    onClick={(e) =>
                                      handleRemoveAnswerImage(idx, e)
                                    }
                                    style={{
                                      position: "absolute",
                                      top: "-8px",
                                      right: "-8px",
                                      background: "red",
                                      color: "white",
                                      border: "none",
                                      borderRadius: "50%",
                                      width: "20px",
                                      height: "20px",
                                      cursor: "pointer",
                                      fontSize: "12px",
                                    }}
                                  >
                                    ×
                                  </Button>
                                </div>
                              ))}
                            </div>
                          )}
                        </Form.Group>
                      )}
                    </Form>
                  </Modal.Body>

                  <Modal.Footer>
                    <Button
                      style={{
                        padding: "10px 20px",
                        backgroundColor: "white",
                        color: "#111",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                      onClick={handleCloseModal}
                    >
                      Cancel
                    </Button>
                    <Button
                      style={{
                        padding: "10px 20px",
                        backgroundColor: "#06103B",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                      disabled={updateQuestionLoading}
                      onClick={handleUpdateQuestion} // Add the onClick handler
                    >
                      {updateQuestionLoading ? "Updating..." : "Save Changes"}
                    </Button>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Modal */}

        {isDeleteModalOpen && (
          <div
            className="modal fade show"
            style={{
              display: "block",
              backgroundColor: "rgba(255, 255, 255, 0.8)",
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-body">
                  <p className="fw-semibold mb-4">Delete Question</p>
                  <p className="text-center">
                    Are you sure you want to delete?
                  </p>
                  <p className="text-center">{selectedQuestion?.question}</p>
                  <div className="w-100 d-flex justify-content-center">
                    <div
                      className="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                      role="alert"
                    >
                      <p className="text-center text-muted mb-0 small">
                        <i className="fas fa-exclamation-triangle text-danger"></i>{" "}
                        You cannot recover the data after deleting.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="modal-footer d-flex justify-content-center">
                  <button
                    onClick={deleteQuestion}
                    type="button"
                    className="btn btn-custom"
                  >
                    Delete
                  </button>
                  <button
                    onClick={handleCloseDeleteModal}
                    type="button"
                    className="btn border border-2"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* End of Delete Modal */}
        <style>
          {`
    .btn-group .btn {
      border-color: #070759;
      color: #070759;
    }
    .btn-group .btn.bg-custom {
      background-color: #070759 !important;
      color: #fff !important;
      z-index: 0 !important;
    }
    .btn-group .btn.text-custom {
      color: #070759 !important;
    }
      .loader-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.6); /* transparent white */
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050; /* make sure it's above modals */
}

.spinner-border {
  width: 3rem;
  height: 3rem;
}

  `}
        </style>
      </div>
    </>
  );
};

export default View_Detail;
