import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { chapter_question_answer_detail } from "../../redux/super_admin/subject_syllabus_Slice.js";
import Pagination from "../student/Pagination.jsx";
import { useSelector } from "react-redux";
import Sidebar from "../../layouts/sidebar.jsx";

const Detail_View_Question_Answer = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [loader, setLoader] = useState(true);
  const [chapterDetails, setChapterDetails] = useState(null);
  const [results, setResults] = useState([]);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPageCount, setTotalPageCount] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  
  // State to track which accordions are open
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  
  // Toggle accordion function
  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  // Get state from Redux
  const { schools, totalPages, loading, error } = useSelector(
    (state) => state.subject
  );

  useEffect(() => {
  
    if (id) {
      setLoader(true);
      
      const payload = { 
        id, 
        page: currentPage, 
        limit: itemsPerPage
      };
  
      if (searchQuery.trim()) {
        payload.search = searchQuery;
      }
  
  
      dispatch(chapter_question_answer_detail(payload))
        .then((response) => {
          if (response.payload) {
            // Set chapter details if present         
              setChapterDetails({
                grade: response.payload.grade_name,
                subject: response.payload.subject_name,
                board: response.payload.board_name,
                chapter: response.payload.chapterName
              });    
               
            // Set question data
            if (response.payload.data) {
              setResults(response.payload.data);
              setTotalPageCount(response.payload.totalPages || Math.ceil(response.payload.totalCount / itemsPerPage));
            }
          }
          setLoader(false);
        })
        .catch((error) => {
          console.error("Error fetching question details:", error);
          setLoader(false);
        });
    }
  }, [dispatch, id, currentPage, itemsPerPage, searchQuery]);
  

  // Handle search
  const handleSearch = () => {
    setCurrentPage(1); // Reset to first page when searching
    // The API call will be triggered by the useEffect
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Function to render question content inside accordion
  const renderQuestionContent = (question) => {
    return (
      <>
        {question.image && (
          <div className="mb-3">
            <img 
              src={question.image} 
              alt="Question" 
              className="img-fluid question-image" 
              style={{ maxHeight: "300px" }} 
            />
          </div>
        )}

        {["MCQ", "Choose the correct answer", "True/False"].includes(question?.questionType) &&
          Array.isArray(question.options) && question.options.length > 0 && (
            <div className="mb-3">
              <p className="mb-2"><strong>Options:</strong></p>
              {question.options.map((option, optIndex) => {
                const isCorrect = optIndex === question.correctOptionIndex;

                return (
                  <div key={optIndex} className="form-check">
                    <input
                      type="radio"
                      className="form-check-input"
                      name={`question-${question._id}`}
                      value={option}
                      checked={isCorrect}
                      disabled
                    />
                    <label
                      className="form-check-label"
                      style={{
                        color: isCorrect ? "green" : "black",
                        fontWeight: isCorrect ? "bold" : "normal",
                      }}
                    >
                      {option}
                    </label>
                  </div>
                );
              })}

              <div className="mt-3">
                <p className="mb-1">
                  <strong>Correct Answer:</strong> 
                  <span style={{ color: "#28a745", fontWeight: "bold" }}> {question.correctAnswer}</span>
                </p>
              </div>
            </div>
          )}

        {(question.questionType === "Short Answer" ||
          question.questionType === "Long Answer" ||
          question.questionType === "Fill in the Blanks") && (
            <div className="mb-3">
              <p className="mb-2"><strong>Answer Type:</strong> {question.questionType}</p>
              <p className="mb-1">
                <strong>Correct Answer:</strong>
                <div className="p-2 mt-2" style={{ 
                  backgroundColor: "#f8f9fa", 
                  border: "1px solid #28a745",
                  borderRadius: "4px" 
                }}>
                  {question.correctAnswer}
                </div>
              </p>
            </div>
          )}

        <div className="mt-3 d-flex justify-content-between align-items-center">
          <div
            style={{
              display: "inline-block",
              padding: "8px 15px",
              backgroundColor: "#e6f7e6",
              borderRadius: "8px",
              border: "1px solid #28a745",
              boxShadow: "2px 2px 10px rgba(40, 167, 69, 0.2)",
              fontSize: "16px",
              fontWeight: "bold",
              color: "#155724",
            }}
          >
            🎯 Marks: <span style={{ color: "#28a745" }}>{question.mark}</span>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4 mb-4">
              <div>
                <p className="fw-semibold fs-5">Questions & Answers Details</p>
             
                {chapterDetails && (
                  <div className="chapter-info">
                    <span className="badge bg-primary me-2">Board : {chapterDetails.board}</span>
                    <span className="badge bg-secondary me-2">Grade : {chapterDetails.grade || "Grade"}</span>
                    <span className="badge bg-info me-2">Subject :{chapterDetails.subject || "Subject"}</span>
                    <span className="badge bg-success">Chapter :{chapterDetails.chapter || "Chapter"}</span>
                  </div>
                )}
              </div>
              <div className="text-center">
                <a
                  href="/superadmin/Q&a"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left text-white me-2"></i>Back to List
                </a>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Questions & Answers</p>
                {/* <div className="d-flex">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value || "")}
                    onKeyDown={handleKeyDown}
                    type="text"
                    className="form-control me-2"
                    placeholder="Search questions"
                  />
                  <button className="btn btn-light me-2" onClick={handleSearch}>
                    <i className="fas fa-search"></i>
                  </button>
                </div> */}
              </div>
              <div className="card-body">
                {loader ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading questions...</p>
                  </div>
                ) : results.length > 0 ? (
                  <div className="accordion" id="questionAccordion">
                    {results.map((question, index) => {
                      const questionNumber = currentPage === 1
                        ? index + 1
                        : (currentPage - 1) * 10 + index + 1;
                      
                      const accordionId = `question-${index}`;
                      const isOpen = openAccordion === index;
                      
                      return (
                        <div className="accordion-item mb-3 border" key={index}>
                          <h2 className="accordion-header" id={`heading-${index}`}>
                            <button 
                              className={`accordion-button ${isOpen ? '' : 'collapsed'}`}
                              type="button"
                              onClick={() => toggleAccordion(index)}
                              aria-expanded={isOpen}
                              aria-controls={accordionId}
                              style={{
                                backgroundColor: isOpen ? "#f8f9fa" : "#fff",
                                borderRadius: "5px",
                                fontWeight: "500"
                              }}
                            >
                              <strong>Question {questionNumber}:</strong> 
                              <span className="ms-2">{question.question}</span>
                            </button>
                          </h2>
                          <div 
                            id={accordionId}
                            className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}
                            aria-labelledby={`heading-${index}`}
                          >
                            <div className="accordion-body">
                              {renderQuestionContent(question)}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="alert alert-info">
                    No questions available for this chapter.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Pagination Component */}
      {results.length > 0 && (
        <div className="d-flex justify-content-end align-items-center me-4 mt-4 mb-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPageCount}
            setCurrentPage={setCurrentPage}
          />
        </div>
      )}

      <style>
        {`
        .chapter-info {
          margin-top: 10px;
        }
        
        .question-image {
          border: 1px solid #ddd;
          border-radius: 4px;
          padding: 5px;
          background-color: #f8f9fa;
        }
        
        .form-check {
          margin-bottom: 8px;
          padding-left: 2rem;
        }
        
        .accordion-button:not(.collapsed) {
          background-color: #f0f8ff;
          color: #0c63e4;
          box-shadow: inset 0 -1px 0 rgba(0,0,0,.125);
        }
        
        .accordion-button:focus {
          box-shadow: 0 0 0 0.25rem rgba(23, 6, 69, 0.25);
          border-color: #170645;
        }
        
        .accordion-button::after {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23170645'%3e%3cpath fill-rule='evenodd' d='M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e");
        }
        `}
      </style>
    </div>
  );
};

export default Detail_View_Question_Answer;