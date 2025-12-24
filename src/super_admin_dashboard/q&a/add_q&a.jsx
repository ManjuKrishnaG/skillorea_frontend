import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import { getStudentGradeApi, getStudentBoardApi, get_syllabus_superadmin } from "../../api_services/apiService.js";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { chapterCreate, getfilterSubjects, question_create } from "../../redux/super_admin/subject_syllabus_Slice";
import { get_Student_subject_syllabus_list_api } from "../../api_services/apiService.js";
import { question_Validation_Schema, question_list_Validation_Schema } from "../../utils/super_admin/super_admin_ValidationSchema.js";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/dashboard.css";
import useFetchData from "../../hooks/useFetchData.js";
import { Modal } from "bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";

const Add_Question_Answer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [isToggled, setIsToggled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleModalClose = () => {
    setShowModal(false);
    question_list_formik.resetForm();
    setQuestionImageFiles([]);
    setAnswerImageFiles([]);
    setQuestionImagePreviews([]);
    setAnswerImagePreviews([]);
  };
  const [errorMessage, setErrorMessage] = useState("")


  const handleModalOpen = () => {
    setShowModal(true);
  };
  // Ensure bootstrap is available
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.bootstrap === 'undefined') {
      console.error("Bootstrap JS is not loaded. Make sure to include it in your HTML.");
    }
  }, []);

  const { questionLoading, uploadedQuestions, questionError } = useSelector((state) => state.subject)

  const { data: student_boards } = useFetchData(getStudentBoardApi);
  const { data: grades } = useFetchData(getStudentGradeApi);
  const [subjects, setSubjects] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  // Store actual File objects for each question
  const [questionImageFiles, setQuestionImageFiles] = useState([]);
  const [answerImageFiles, setAnswerImageFiles] = useState([]);

  // Store preview URLs for display
  const [questionImagePreviews, setQuestionImagePreviews] = useState([]);
  const [answerImagePreviews, setAnswerImagePreviews] = useState([]);

  const handleQuestionImageChange = (e) => {
    const files = Array.from(e.target.files);

    // Store actual files
    setQuestionImageFiles(prev => [...prev, ...files]);

    // Create preview URLs
    const previews = files.map((file) => URL.createObjectURL(file));
    setQuestionImagePreviews(prev => [...prev, ...previews]);

    // Update formik with files
    question_list_formik.setFieldValue("questionImageFiles", [...questionImageFiles, ...files]);
  };

  const handleRemoveQuestionImage = (idx) => {
    const filteredFiles = questionImageFiles.filter((_, i) => i !== idx);
    const filteredPreviews = questionImagePreviews.filter((_, i) => i !== idx);

    setQuestionImageFiles(filteredFiles);
    setQuestionImagePreviews(filteredPreviews);
    question_list_formik.setFieldValue("questionImageFiles", filteredFiles);
  };

  const handleAnswerImageChange = (e) => {
    const files = Array.from(e.target.files);

    // Store actual files
    setAnswerImageFiles(prev => [...prev, ...files]);

    // Create preview URLs
    const previews = files.map((file) => URL.createObjectURL(file));
    setAnswerImagePreviews(prev => [...prev, ...previews]);

    // Update formik with files
    question_list_formik.setFieldValue("answerImageFiles", [...answerImageFiles, ...files]);
  };

  const handleRemoveAnswerImage = (idx) => {
    const filteredFiles = answerImageFiles.filter((_, i) => i !== idx);
    const filteredPreviews = answerImagePreviews.filter((_, i) => i !== idx);

    setAnswerImageFiles(filteredFiles);
    setAnswerImagePreviews(filteredPreviews);
    question_list_formik.setFieldValue("answerImageFiles", filteredFiles);
  };

  const question_list_formik = useFormik({
    initialValues: {
      question: "",
      questionType: "",
      keywords: [],
      mark: "",
      options: [],
      correctOptionIndex: null,
      answer: "",
      questionImageFiles: [],
      answerImageFiles: []
    },
    onSubmit: (values, { resetForm }) => {
      const updatedValues = {
        ...values,
        questionImageFiles: questionImageFiles,
        answerImageFiles: answerImageFiles
      };

      // Remove unnecessary fields based on question type
      if (updatedValues.questionType !== "MCQ") {
        updatedValues.options = [];
        updatedValues.correctOptionIndex = null;
      }

      if (editingIndex !== null) {
        const updatedQuestions = [...questions];
        updatedQuestions[editingIndex] = updatedValues;
        setQuestions(updatedQuestions);
        question_formik.setFieldValue("questions", updatedQuestions);
        setEditingIndex(null);
      } else {
        const newQuestion = {
          _id: Date.now().toString(), // Generate unique ID for each question
          ...updatedValues,
        };

        const updatedQuestions = [...questions, newQuestion];
        setQuestions(updatedQuestions);
        question_formik.setFieldValue("questions", updatedQuestions);
      }

      // Reset form and clear images
      resetForm();
      setQuestionImageFiles([]);
      setAnswerImageFiles([]);
      setQuestionImagePreviews([]);
      setAnswerImagePreviews([]);


      const modalElement = document.getElementById("addQuestionAnswerModal");

      if (modalElement) {
        let modalInstance = window.bootstrap?.Modal.getInstance(modalElement);

        if (!modalInstance) {
          modalInstance = new window.bootstrap.Modal(modalElement);
        }

        modalInstance.hide();
      }
    },
  });



  const handleEdit = (index) => {
    setEditingIndex(index);
    const questionToEdit = questions[index];

    // Set form values
    question_list_formik.setValues({
      question: questionToEdit.question,
      questionType: questionToEdit.questionType,
      keywords: questionToEdit.keywords,
      mark: questionToEdit.mark,
      options: questionToEdit.options || [],
      correctOptionIndex: questionToEdit.correctOptionIndex,
      answer: questionToEdit.answer,
      questionImageFiles: questionToEdit.questionImageFiles || [],
      answerImageFiles: questionToEdit.answerImageFiles || []
    });

    // Set image files and previews for editing
    setQuestionImageFiles(questionToEdit.questionImageFiles || []);
    setAnswerImageFiles(questionToEdit.answerImageFiles || []);

    // Create preview URLs if files exist
    const questionPreviews = (questionToEdit.questionImageFiles || []).map(file =>
      typeof file === 'string' ? file : URL.createObjectURL(file)
    );
    const answerPreviews = (questionToEdit.answerImageFiles || []).map(file =>
      typeof file === 'string' ? file : URL.createObjectURL(file)
    );

    setQuestionImagePreviews(questionPreviews);
    setAnswerImagePreviews(answerPreviews);
    setShowModal(true)
  };

  const handleDelete = (index) => {
    const updatedQuestions = questions.filter((_, i) => i !== index);
    setQuestions(updatedQuestions);
    question_formik.setFieldValue("questions", updatedQuestions);
  };

  const question_formik = useFormik({
    initialValues: {
      boardId: "",
      gradeId: "",
      subjectId: "",
      chapterId: "",
      questions: []
    },
    // validationSchema: question_Validation_Schema,
    onSubmit: async (values, { resetForm }) => {
      try {
        // Check if questions array is empty
        if (values.questions.length === 0) {
          toastError("Please add at least one question before submitting");
          return;
        }

        const formData = new FormData();
        formData.append("subjectId", values.subjectId);
        formData.append("chapterId", values.chapterId);
        formData.append("gradeId", values.gradeId);
        formData.append("boardId", values.boardId);

        // Prepare questions data without image files
        const questionsData = values.questions.map(question => {
          const { questionImageFiles, answerImageFiles, ...questionData } = question;
          return {
            ...questionData,
            questionId: question._id || Date.now().toString() + Math.random()
          };
        });

        // Add questions to the form data
        formData.append("questions", JSON.stringify(questionsData));

        // Add images with the expected naming convention
        values.questions.forEach((question, questionIndex) => {
          const questionId = question._id || Date.now().toString() + Math.random();

          // Add question images
          if (question.questionImageFiles && question.questionImageFiles.length > 0) {
            question.questionImageFiles.forEach((file, fileIndex) => {
              formData.append(`questionImages_${questionId}_${fileIndex}`, file);
            });
          }

          // Add answer images
          if (question.answerImageFiles && question.answerImageFiles.length > 0) {
            question.answerImageFiles.forEach((file, fileIndex) => {
              formData.append(`answerImages_${questionId}_${fileIndex}`, file);
            });
          }
        });

        console.log("Data", formData)

        const result = await dispatch(question_create(formData));
        console.log("result", result)
        if (question_create.fulfilled.match(result)) {
         
            toastSuccess("Questions added successfully!");
            resetForm();
            setQuestions([]);
            // setTimeout(() => {
            //   navigate("/superadmin/Q&a");
            // }, 2000);
         
        } else if (question_create.rejected.match(result)) {
          toastError("Something went wrong. Please try again.");
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        toastError('Something went wrong. Please try again.');
      }
    },
  });

  // Function to check if both board and grade are selected
  const isBoardAndGradeSelected = question_formik.values.boardId && question_formik.values.gradeId;

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // fetch all subjects
  useEffect(() => {
    if (isBoardAndGradeSelected) {
      fetchAllSubjects();
    }
  }, [question_formik.values.boardId, question_formik.values.gradeId]);

  const fetchAllSubjects = async () => {
    try {
      const response = await dispatch(getfilterSubjects({
        boardId: question_formik.values.boardId,
        gradeId: question_formik.values.gradeId
      })).unwrap();

      if (response.statusCode === 201) {
        setSubjects(response.data);
      } else {
        setSubjects([]);
        question_formik.setFieldValue("subjectId", "");
        question_formik.setFieldValue("subjectName", "");
        question_formik.setFieldValue("chapterId", "");
        question_formik.setFieldValue("chapterName", "");
        question_formik.setFieldValue("chapterNumber", "");
      }
    } catch (err) {
      console.error("Error fetching subjects:", err);
    } finally {
      setLoading(false);
    }
  }

  // fetch chapters
  const { boardId, gradeId, subjectId } = question_formik.values;
  const isBoardGradeSubjectSelected = boardId && gradeId && subjectId;

  useEffect(() => {
    if (isBoardGradeSubjectSelected) {
      fetchChapters();
    }
  }, [boardId, gradeId, subjectId]);

  const fetchChapters = async () => {
    setLoading(true);
    try {
      const student_boardId = question_formik.values.boardId;
      const student_gradeId = question_formik.values.gradeId;
      const student_subjectId = question_formik.values.subjectId;

      const studentData = {
        boardId: student_boardId,
        gradeId: student_gradeId,
        subjectId: student_subjectId,
      };
  
      const response = await get_syllabus_superadmin(studentData);
      console.log("responseresponseresponse", response)
      if (response.statusCode === 201) {
        setChapters(response.data);
        setErrorMessage("")
      } else {
        setChapters([]);
        question_formik.setFieldValue("chapterId", "");
        question_formik.setFieldValue("chapterName", "");
        question_formik.setFieldValue("chapterNumber", "");
        setErrorMessage("No chapters found")
      }
    } catch (error) {
      console.error("Error fetching syllabus:", error);
      setChapters([]);
        question_formik.setFieldValue("chapterId", "");
        question_formik.setFieldValue("chapterName", "");
        question_formik.setFieldValue("chapterNumber", "");
        setErrorMessage(error.data?.message || "No chapters found")

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-2">
              <p className="fw-semibold fs-5">Add Question and Answer</p>
              <div className="text-center">
                <Link
                  to="/superadmin/Q&a/clone"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="text-white me-2"></i>Clone Questions
                </Link>
                <a
                  href="/superadmin/Q&a"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left text-white me-2"></i>back
                </a>
              </div>
            </div>

            <div className="row">
              <div className="col-7">
                <form onSubmit={question_formik.handleSubmit}>
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label" style={{ fontSize: "15px" }}>
                      Student Board
                    </label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ fontSize: "15px" }}
                        id="boardId"
                        {...question_formik.getFieldProps("boardId")}
                        value={question_formik.values.boardId}
                        onChange={(e) => {
                          const selectedBoard = student_boards?.find(sb => sb._id === e.target.value);
                          question_formik.setFieldValue("boardId", selectedBoard?._id || "");
                          question_formik.setFieldValue("boardName", selectedBoard?.board_name || "");
                        }}
                      >
                        <option value="" disabled>Select Board</option>
                        {student_boards?.length > 0 ? (
                          student_boards.map((sb) => (
                            <option key={sb._id} value={sb._id}>
                              {sb.board_name}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>No Student Boards available</option>
                        )}
                      </select>
                      {question_formik.touched.boardId && question_formik.errors.boardId && (
                        <div className="invalid-feedback-error">
                          {question_formik.errors.boardId}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label" style={{ fontSize: "15px" }}>
                      Student Grade
                    </label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ fontSize: "15px" }}
                        id="gradeId"
                        {...question_formik.getFieldProps("gradeId")}
                        value={question_formik.values.gradeId}
                    onChange={(e) => {
  const selectedGrade = grades?.find(grade => grade._id === e.target.value);

  // 1️⃣ Update grade fields
  question_formik.setFieldValue("gradeId", selectedGrade?._id || "");
  question_formik.setFieldValue("gradeLevel", selectedGrade?.grade_name || "");

  // 2️⃣ Reset dependent fields (subject + chapter)
  question_formik.setFieldValue("subjectId", "");
  question_formik.setFieldValue("subjectName", "");
  question_formik.setFieldValue("chapterId", "");
  question_formik.setFieldValue("chapterName", "");
  question_formik.setFieldValue("chapterNumber", "");

  // 3️⃣ Optionally clear local subject/chapter arrays if you store them in state
  setSubjects([]);
  setChapters([]);

  // 4️⃣ Then trigger your API call for new subjects if needed
  fetchSubjectsByGrade(selectedGrade?._id);
}}

                      >
                        <option value="" disabled>Select Grade</option>
                        {grades?.length > 0 ? (
                          grades.map((grade) => (
                            <option key={grade._id} value={grade._id}>
                              {grade.grade_name}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>No grades available</option>
                        )}
                      </select>
                      {question_formik.touched.gradeId && question_formik.errors.gradeId && (
                        <div className="invalid-feedback-error">
                          {question_formik.errors.gradeId}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label" style={{ fontSize: '15px' }}>Subject</label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ fontSize: '15px' }}
                        id="subjectId"
                        {...question_formik.getFieldProps("subjectId")}
                        value={question_formik.values.subjectId}
                   onChange={(e) => {
  const selectedSubject = subjects.find(subject => subject._id === e.target.value);
  question_formik.setFieldValue("subjectId", selectedSubject?._id || "");
  question_formik.setFieldValue("subjectName", selectedSubject?.title || "");

  // Reset chapter fields
  question_formik.setFieldValue("chapterId", "");
  question_formik.setFieldValue("chapterName", "");
  question_formik.setFieldValue("chapterNumber", "");

  // Clear old chapters before refetch
  setChapters([]);

  fetchChaptersBySubject(selectedSubject?._id);
}}

                        disabled={!isBoardAndGradeSelected || subjects.length === 0}
                      >
                        <option style={{ fontSize: '15px' }} value="" disabled>
                          Select Subject
                        </option>
                        
                        {subjects.length > 0 ? (
                          subjects.map((subject) => (
                            <option key={subject._id} value={subject._id}>
                              {subject.title} {subject.groupName ? <span>( {subject.groupName} / {subject.streamName} )</span> : <span></span> } 
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>No Subject available</option>
                        )}
                      </select>
                      {question_formik.touched.subjectId && question_formik.errors.subjectId && (
                        <div className="invalid-feedback-error">
                          {question_formik.errors.subjectId}
                        </div>
                      )}
                        <div className="invalid-feedback-error">
                    {errorMessage}
                  </div>
                    </div>
                   
                  </div>
                 

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label" style={{ fontSize: '15px' }}>Chapter Name</label>
                    <div className="col-sm-8">
                      <select className="form-select"
                        style={{ fontSize: '15px' }}
                        id="chapterId"
                        {...question_formik.getFieldProps("chapterId")}
                        value={question_formik.values.chapterId}
                        onChange={(e) => {
                          const selectedChapter = chapters.find(chapter => chapter._id === e.target.value);
                          question_formik.setFieldValue("chapterId", selectedChapter?._id || "");
                          question_formik.setFieldValue("chapterName", selectedChapter?.chapterName || "");
                          question_formik.setFieldValue("chapterNumber", selectedChapter?.chapterNumber || "");
                        }}
                        disabled={!isBoardGradeSubjectSelected || chapters.length === 0}
                      >
                        <option style={{ fontSize: '15px' }} value="" disabled>
                          Select Chapter Name
                        </option>
                        {chapters.length > 0 ? (
                          chapters.map((chapter) => (
                            <option key={chapter._id} value={chapter._id}>
                              {chapter.chapterName}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>No chapters available</option>
                        )}
                      </select>
                      {question_formik.touched.chapterId && question_formik.errors.chapterId && (
                        <div className="invalid-feedback-error">
                          {question_formik.errors.chapterId}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="w-100 text-center mt-4">
                    <button
                      type="button"
                      className="btn btn-custom mt-3"
                      data-bs-toggle="modal"
                      data-bs-target="#addQuestionAnswerModal"
                      onClick={() => {
                        setEditingIndex(null);
                        question_list_formik.resetForm();
                        setQuestionImageFiles([]);
                        setAnswerImageFiles([]);
                        setQuestionImagePreviews([]);
                        setAnswerImagePreviews([]);
                        setShowModal(true)
                      }}
                    >
                      Add Question & Answer
                    </button>
                    {question_formik.touched.questions && question_formik.errors.questions && (
                      <div className="invalid-feedback-error">
                        {question_formik.errors.questions}
                      </div>
                    )}
                    <div className="help-tip">
                      <p>
                        Click this button to create multiple questions and answers.
                      </p>
                    </div>
                  </div>
                  <div className="w-100 text-center mt-4">
                    <button type="submit" className="btn btn-custom-1" disabled={questionLoading}>
                    {questionLoading ? "Submitting..." : "Submit"}  
                    </button>
                  </div>
                </form>
              </div>

              <div className="col-5">
                <div className="card p-0 mt-3">
                  <div
                    className="card-header text-white d-flex justify-content-between align-items-center"
                    style={{ backgroundColor: "#170645" }}
                  >
                    <p className="mb-0">Question & Answer</p>
                    <div className="d-flex">
                      <button className="btn btn-light me-2">
                        <i className="fas fa-search"></i>
                      </button>
                      <button className="btn btn-light">
                        <i
                          className="fa-solid fa-filter"
                          style={{ color: "#170645" }}
                        ></i>
                      </button>
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-striped mb-0">
                      <thead className="table-dark">
                        <tr className="bg-light text-dark">
                          <th className="p-2 text-dark small">S.No</th>
                          <th className="p-2 text-dark small">Question</th>
                          <th className="p-2 text-dark small">Type</th>
                          <th className="p-2 text-dark small">Mark</th>
                          <th className="p-2 text-dark small">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {questions.map((q, index) => (
                          <tr key={q._id}>
                            <td>{index + 1}</td>
                            <td>{q.question.substring(0, 30)}...</td>
                            <td>
                              <span className={`badge ${q.questionType === 'MCQ' ? 'bg-primary' :
                                  q.questionType === 'Short Answer' ? 'bg-success' :
                                    'bg-warning'
                                }`}>
                                {q.questionType}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${q.mark === '1' ? 'bg-info' :
                                  q.mark === '2' ? 'bg-secondary' :
                                    q.mark === '5' ? 'bg-danger' :
                                      'bg-dark'
                                }`}>
                                {q.mark} Mark{q.mark !== '1' ? 's' : ''}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-warning btn-sm me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#addQuestionAnswerModal"
                                onClick={() => handleEdit(index)}
                              >
                                <i className="fas fa-edit"></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDelete(index)}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop fade show"></div>
      )}

      {showModal && (
        <div
          className="modal fade show"
          style={{ display: 'block' }}
          id="addQuestionAnswerModal"
          tabIndex="-1"
          aria-labelledby="addQuestionAnswerLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5">
                  {editingIndex !== null ? "Edit Question & Answer" : "Add Question & Answer"}
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <form onSubmit={question_list_formik.handleSubmit}>
                <div className="modal-body">
                  {/* Question Field */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label">Question</label>
                    <div className="col-sm-9">
                      <textarea
                        className={`form-control ${question_list_formik.touched.question && question_list_formik.errors.question ? 'is-invalid' : ''}`}
                        {...question_list_formik.getFieldProps("question")}
                        rows="3"
                      />
                      {question_list_formik.touched.question && question_list_formik.errors.question && (
                        <div className="invalid-feedback">{question_list_formik.errors.question}</div>
                      )}
                    </div>
                  </div>

                  {/* Question Image Upload */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label">Question Images</label>
                    <div className="col-sm-9">
                      <input
                        type="file"
                        name="questionImage"
                        accept="image/*"
                        className="form-control"
                        multiple
                        onChange={handleQuestionImageChange}
                      />
                    </div>
                  </div>

                  {/* Question Image Preview */}
                  {questionImagePreviews.length > 0 && (
                    <div className="mb-3 row">
                      <label className="col-sm-3 col-form-label">Question Image Preview</label>
                      <div className="col-sm-9">
                        <div className="d-flex gap-2 flex-wrap">
                          {questionImagePreviews.map((src, idx) => (
                            <div key={idx} style={{ position: "relative", display: "inline-block" }}>
                              <img
                                src={src}
                                alt={`question-${idx}`}
                                style={{
                                  width: "80px",
                                  height: "80px",
                                  objectFit: "cover",
                                  borderRadius: "8px",
                                  border: "1px solid #ddd"
                                }}
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveQuestionImage(idx)}
                                style={{
                                  position: "absolute",
                                  top: "-5px",
                                  right: "-5px",
                                  background: "red",
                                  color: "white",
                                  borderRadius: "50%",
                                  border: "none",
                                  width: "20px",
                                  height: "20px",
                                  cursor: "pointer",
                                  fontSize: "12px"
                                }}
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Question Type Field */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label">Question Type</label>
                    <div className="col-sm-9">
                      <select
                        className={`form-select ${question_list_formik.touched.questionType && question_list_formik.errors.questionType ? 'is-invalid' : ''}`}
                        {...question_list_formik.getFieldProps("questionType")}
                      >
                        <option value="">Select Question Type</option>
                        <option value="MCQ">MCQ</option>
                        <option value="Short Answer">Short Answer</option>
                        <option value="State Precisely">State Precisely</option>
                        <option value="Answer in Brief">Answer in Brief</option>
                        <option value="Long Answer">Long Answer</option>

                      </select>
                      {question_list_formik.touched.questionType && question_list_formik.errors.questionType && (
                        <div className="invalid-feedback">{question_list_formik.errors.questionType}</div>
                      )}
                    </div>
                  </div>

                  {/* MCQ Options */}
                  {question_list_formik.values.questionType === "MCQ" && (
                    <div className="mb-3 row">
                      <label className="col-sm-3 col-form-label">Options</label>
                      <div className="col-sm-9">
                        {question_list_formik.values.options.map((option, index) => (
                          <div key={index} className="mb-2 d-flex">
                            <input
                              type="text"
                              className="form-control"
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...question_list_formik.values.options];
                                newOptions[index] = e.target.value;
                                question_list_formik.setFieldValue("options", newOptions);
                              }}
                              placeholder={`Option ${index + 1}`}
                            />
                            {question_list_formik.values.options.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => {
                                  const newOptions = question_list_formik.values.options.filter((_, i) => i !== index);
                                  question_list_formik.setFieldValue("options", newOptions);
                                  if (question_list_formik.values.correctOptionIndex >= newOptions.length) {
                                    question_list_formik.setFieldValue("correctOptionIndex", null);
                                  }
                                }}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            question_list_formik.setFieldValue("options", [
                              ...question_list_formik.values.options,
                              "",
                            ]);
                          }}
                        >
                          <i className="fas fa-plus me-1"></i>Add Option
                        </button>
                        {question_list_formik.touched.options && question_list_formik.errors.options && (
                          <div className="invalid-feedback d-block">{question_list_formik.errors.options}</div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Correct Option Index for MCQ */}
                  {question_list_formik.values.questionType === "MCQ" && (
                    <div className="mb-3 row">
                      <label className="col-sm-3 col-form-label">Correct Answer</label>
                      <div className="col-sm-9">
                        <select
                          className={`form-select ${question_list_formik.touched.correctOptionIndex && question_list_formik.errors.correctOptionIndex ? 'is-invalid' : ''}`}
                          {...question_list_formik.getFieldProps("correctOptionIndex")}
                        >
                          <option value="">Select Correct Option</option>
                          {question_list_formik.values.options.map((option, index) => (
                            <option key={index} value={index}>
                              Option {index + 1}: {option}
                            </option>
                          ))}
                        </select>
                        {question_list_formik.touched.correctOptionIndex &&
                          question_list_formik.errors.correctOptionIndex && (
                            <div className="invalid-feedback">
                              {question_list_formik.errors.correctOptionIndex}
                            </div>
                          )}
                      </div>
                    </div>
                  )}

                  {/* Answer for Short/Long Answer */}
                  {['Short Answer', 'Long Answer', 'State Precisely', 'Answer in Brief'].includes(question_list_formik.values.questionType) && (
                    <div className="mb-3 row">
                      <label className="col-sm-3 col-form-label">Answer</label>
                      <div className="col-sm-9">
                        <textarea
                          className={`form-control ${question_list_formik.touched.answer && question_list_formik.errors.answer ? 'is-invalid' : ''}`}
                          {...question_list_formik.getFieldProps('answer')}
                          rows="4"
                        />
                        {question_list_formik.touched.answer && question_list_formik.errors.answer && (
                          <div className="invalid-feedback">
                            {question_list_formik.errors.answer}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Key Points for Short/Long Answer */}
                  {['Short Answer', 'Long Answer', 'State Precisely', 'Answer in Brief'].includes(question_list_formik.values.questionType) && (
                    <>
                      <div className="mb-3 row">
                        <label className="col-sm-3 col-form-label">Key Words</label>
                        <div className="col-sm-9">
                          {question_list_formik.values.keywords.map((keyword, index) => (
                            <div key={index} className="mb-2 d-flex gap-2">
                              <input
                                type="text"
                                className="form-control"
                                value={keyword}
                                onChange={(e) => {
                                  const newKeywords = [...question_list_formik.values.keywords];
                                  newKeywords[index] = e.target.value;
                                  question_list_formik.setFieldValue("keywords", newKeywords);
                                }}
                                placeholder={`Keyword ${index + 1}`}
                              />
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => {
                                  const updated = question_list_formik.values.keywords.filter((_, i) => i !== index);
                                  question_list_formik.setFieldValue("keywords", updated);
                                }}
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            className="btn btn-secondary btn-sm mt-2"
                            onClick={() => {
                              question_list_formik.setFieldValue("keywords", [
                                ...question_list_formik.values.keywords,
                                "",
                              ]);
                            }}
                          >
                            <i className="fas fa-plus me-1"></i>Add Keyword
                          </button>

                          {question_list_formik.touched.keywords && question_list_formik.errors.keywords && (
                            <div className="invalid-feedback d-block">
                              {question_list_formik.errors.keywords}
                            </div>
                          )}
                        </div>
                      </div>


                      {/* Answer Image Upload */}
                      <div className="mb-3 row">
                        <label className="col-sm-3 col-form-label">Answer Images</label>
                        <div className="col-sm-9">
                          <input
                            type="file"
                            name="answerImage"
                            accept="image/*"
                            className="form-control"
                            multiple
                            onChange={handleAnswerImageChange}
                          />
                        </div>
                      </div>

                      {/* Answer Image Preview */}
                      {answerImagePreviews.length > 0 && (
                        <div className="mb-3 row">
                          <label className="col-sm-3 col-form-label">Answer Image Preview</label>
                          <div className="col-sm-9">
                            <div className="d-flex gap-2 flex-wrap">
                              {answerImagePreviews.map((src, idx) => (
                                <div key={idx} style={{ position: "relative", display: "inline-block" }}>
                                  <img
                                    src={src}
                                    alt={`answer-${idx}`}
                                    style={{
                                      width: "80px",
                                      height: "80px",
                                      objectFit: "cover",
                                      borderRadius: "8px",
                                      border: "1px solid #ddd"
                                    }}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveAnswerImage(idx)}
                                    style={{
                                      position: "absolute",
                                      top: "-5px",
                                      right: "-5px",
                                      background: "red",
                                      color: "white",
                                      borderRadius: "50%",
                                      border: "none",
                                      width: "20px",
                                      height: "20px",
                                      cursor: "pointer",
                                      fontSize: "12px"
                                    }}
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Mark Field with improved UI */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label">Mark</label>
                    <div className="col-sm-9">
                      <div className="row">
                        <div className="col-md-6">
                          <select
                            className={`form-select ${question_list_formik.touched.mark && question_list_formik.errors.mark ? 'is-invalid' : ''}`}
                            {...question_list_formik.getFieldProps("mark")}
                          >
                            <option value="">Select Mark</option>
                            <option value="1">1 Mark</option>
                            <option value="2">2 Marks</option>
                            <option value="3">3 Marks</option>
                            <option value="4">4 Marks</option>
                            <option value="5">5 Marks</option>
                            
                          </select>
                          {question_list_formik.touched.mark && question_list_formik.errors.mark && (
                            <div className="invalid-feedback">{question_list_formik.errors.mark}</div>
                          )}
                        </div>
                        <div className="col-md-6">
                          <div className="d-flex align-items-center h-100">
                            {question_list_formik.values.mark && (
                              <span className={`badge ${question_list_formik.values.mark === '1' ? 'bg-info' :
                                  question_list_formik.values.mark === '2' ? 'bg-secondary' :
                                    question_list_formik.values.mark === '5' ? 'bg-danger' :
                                      'bg-dark'
                                } fs-6`}>
                                {question_list_formik.values.mark} Mark{question_list_formik.values.mark !== '1' ? 's' : ''}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <small className="text-muted">
                        Select appropriate marks based on question complexity and type
                      </small>
                    </div>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleModalClose}
                  >
                    <i className="fas fa-times me-1"></i>Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    <i className={`fas ${editingIndex !== null ? 'fa-save' : 'fa-plus'} me-1`}></i>
                    {editingIndex !== null ? "Update Question" : "Add Question"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          /* Tooltip icon */
          .help-tip {
            position: relative;
            display: inline-block;
            text-align: center;
            border: 1px solid #444;
            border-radius: 50%;
            width: 13px;
            height: 13px;
            font-size: 7px;
            cursor: pointer;
            margin-left: 6px;
            bottom: 2px;
          }

          .help-tip:before {
            content: "i";
            font-family: sans-serif;
            font-weight: bold;
            color: #000;
            display: block;
            text-align: center;
            padding-top: 1px;
          }

          /* Tooltip popup */
          .help-tip p {
            display: none;
            position: absolute;
            left: 350%;
            transform: translateX(-50%);
            background: #fff;
            padding: 10px;
            border-radius: 5px;
            box-shadow: 0 0px 20px 0 rgba(0, 0, 0, 0.1);
            font-size: 12px;
            width: 200px;
            text-align: center;
            z-index: 99;
          }

          .help-tip:hover p {
            display: block;
            animation: fadeIn 0.3s ease;
          }

          .help-tip p:before {
            content: "";
            position: absolute;
            width: 0;
            height: 0;
            border: 10px solid transparent;
            border-bottom-color: #fff;
            left: 50%;
            transform: translateX(-50%);
            top: -9px;
          }

          /* Animation */
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          
          .btn-custom {
            background-color: #170645;
            color: #fff;
            border-radius: 8px !important;
            padding: 10px 30px !important;
            font-size: 14px;
            transition: all 0.3s ease;
          }
          
          .btn-custom-1 {
            border: 1px solid #170645;
            color: #170645;
            border-radius: 8px !important;
            padding: 7px 20px !important;
            font-size: 14px;
            transition: all 0.3s ease;
          }
          
          .btn-custom-1:hover {
            background-color: #170645;
            color: #fff;
            border-radius: 8px !important;
            font-size: 14px;
          }
          
          .btn-custom:hover {
            background-color: #1d143a;
            color: #fff;
            transform: translateY(-1px);
          }

          .table th {
            background-color: #f8f9fa;
            font-weight: 600;
            border-bottom: 2px solid #dee2e6;
          }

          .table td {
            vertical-align: middle;
          }

          .badge {
            font-size: 0.75rem;
            padding: 0.25rem 0.5rem;
          }

          .modal-header {
            background-color: #170645;
            color: white;
            border-bottom: none;
          }

          .modal-header .btn-close {
            filter: invert(1);
          }

          .modal-body {
            max-height: 70vh;
            overflow-y: auto;
          }

          .form-control:focus,
          .form-select:focus {
            border-color: #170645;
            box-shadow: 0 0 0 0.2rem rgba(23, 6, 69, 0.25);
          }

          .invalid-feedback-error {
            color: #dc3545;
            font-size: 0.875em;
            margin-top: 0.25rem;
          }

          .card {
            box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
            border: 1px solid rgba(0, 0, 0, 0.125);
          }

          .table-responsive {
            max-height: 400px;
            overflow-y: auto;
          }
        `}
      </style>
    </div>
  );
};

export default Add_Question_Answer;