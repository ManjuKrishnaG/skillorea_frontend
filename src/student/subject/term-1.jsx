import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { get_Student_subject_syllabus_list_api } from "../../api_services/apiService.js";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useUserActivityContext } from "../../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useDispatch } from "react-redux";
import { setChapterId, setSubjectId, setTestId, student_test_details } from "../../redux/student/testSlice.js";
import { useSelector } from "react-redux";
import { toastError } from "../../utils/toastUtils.js";
import { FaSpinner } from "react-icons/fa";
const Student_Term = () => {

  const [isToggled, setIsToggled] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const [syllabusData, setSyllabusData] = useState(null);
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate()
  // const { id } = useParams();
  // const subject_id = id;
  const location = useLocation()
  const subject_id = location.state?.subjectId
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subject, setSubject] = useState("")
  const [videoUrl, setVideoUrl] = useState("");
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
  const { user } = useAuth()
  const [ testLoading, setTestLoading ] = useState(null)
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );
  const openModal = (videoLink) => {
    setVideoUrl(
      `https://www.youtube.com/embed/${videoLink.split("/").pop().split("?")[0]
      }`
    );
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setVideoUrl("");
  };

  useEffect(() => {
    document.querySelectorAll('[data-translate]').forEach(el => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);
  useEffect(() => {
    if (!subject_id && !user) return;

    const fetchSyllabus = async () => {
      setLoading(true);
      try {
        const student_board_id = user.student_board_id
        const student_grade_id = user.student_grade_id

        const studentData = {
          boardId: student_board_id,
          gradeId: student_grade_id,
          subject_id: subject_id,
        };

        const response = await get_Student_subject_syllabus_list_api(
          studentData
        );
        if (response.statusCode === 201) {
          setSyllabusData(response.data); 
          setAttempts(response.remainingAttempts);
          setSubject(response.subjectName)

        } else {
          console.error("Error fetching syllabus:", response.status);
        }
      } catch (error) {
        console.error("Error fetching syllabus:", error);
      }
      setLoading(false);
    };

    fetchSyllabus();
  }, [subject_id, user]);

  // test details screen

          const fetchTestDetails = async (chapterId, testId) => {
            setTestLoading(true)
              try {
                  const formData = new FormData();
                  formData.append("subjectId", subject_id);
                  formData.append("chapterId", chapterId);
                  formData.append("testId", testId);
  
                  const response = await dispatch(student_test_details(formData));
                  if (student_test_details.fulfilled.match(response)) {
                      navigate('/academy/assessment-subject/assessment_detail', { state: { chapterId: chapterId, subjectId: subject_id, testId: testId } })
                  } 

                  if(student_test_details.rejected.match(response)){
                    toastError("No questions available for this test")
                  }
              } catch (error) {
                  console.error("Error fetching test details:", error);
              }finally{
            setTestLoading(false)

              }
          };
  
  
  

  // get test attempts

  // useEffect(() => {
  //   const fetchAttempts = async () => {
  //     try {
  //       const response = await get_number_of_attempts();
  //       if (response.statusCode === 201) {
  //         setAttempts(response.remainingAttempts);
  //       } else if (response.statusCode === 400) {
  //         setAttempts(0);
  //       }
  //     } catch (err) {
  //       console.error("Error fetching attempts:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchAttempts();
  // }, []);



  const [textArray, setTextArray] = useState([]);

  useEffect(() => {
    if (syllabusData && syllabusData.length > 0) {
      // Delay a bit to ensure the DOM has updated with the subject content
      setTimeout(() => {
        const elements = document.querySelectorAll("[data-translate]");
        const arr = Array.from(elements).map((el) => ({
          original: el.getAttribute("data-original") || el.textContent.trim(),
          translated: el.getAttribute("data-original") || el.textContent.trim(),
        }));
        setTextArray(arr);
      }, 50);
    }
  }, [syllabusData, user?.langCode]);



  useEffect(() => {
    if (translations) {
      // Delay execution slightly to let React finish rendering
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText = element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations,]);


  return (
    <>


      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-4">
              <a
                href="/academy/syllabus"
                className="small text-dark text-decoration-none"
              >
                <i className="fa-solid fa-arrow-left me-2 small"></i>
                <span data-translate data-original="Back">
                Back
                </span>
              </a>

              <div className="mt-4">
                {loading ? (
                    <FaSpinner className="animate-spin mx-2" />
                   
                ) : error ? (
                  <p>{error}</p>
                ) : (
                  <div className="mt-4">

                    <div className="accordion" id="accordionExample">
                      {Array.isArray(syllabusData) ? <>
                       <div className="d-flex justify-content-between">
                        <div className="">
                          {/* <strong style={{ color: "#170645", fontSize: "18px" }}> */}
                          <span data-original="Subject"
                           data-translate
                          >Subject</span>  : {subject}
                          {/* </strong> */}
                        </div>
                        <div>
                          <span
                            className="small rounded-3 text-dark text-decoration-none px-3 py-2 text-white"
                            style={{ backgroundColor: '#170645' }}
                          >
                            <span data-translate data-original="Test Attempts">
                            Remaining Attempts 
                            </span>
                            : {attempts}
                          </span>
                        </div>

                      </div>
                      </> : <>
                      
                      </>}
                     

                      {Array.isArray(syllabusData) && syllabusData.length > 0 ? (
                        <div className="accordion" id="accordionExample">
                          {syllabusData.map((chapter, index) => (
                            <div
                              key={index}
                              className="accordion-item border-0 shadow-sm mb-1 mt-3"
                            >
                              <h2
                                className="accordion-header"
                                id={`heading${index}`}
                              >
                                <button
                                  className={`accordion-button fw-semibold fs-7 ${index === 0 ? "" : "collapsed"
                                    }`}
                                  type="button"
                                  data-bs-toggle="collapse"
                                  data-bs-target={`#collapse${index}`}
                                  aria-expanded={index === 0 ? "true" : "false"}
                                  aria-controls={`collapse${index}`}
                                  style={{
                                    backgroundColor: "#170645",
                                    color: "#fff",
                                    padding: "16px 20px",
                                    fontSize: "16px",
                                    zIndex: "0",
                                  }}

                                // data-original={chapter.chapterName} data-translate
                                >
                                  {/* {` ${chapter.chapterName} `} */}
                                  {chapter.chapterName}
                                </button>
                              </h2>
                              <div
                                id={`collapse${index}`}
                                className={`accordion-collapse collapse ${index === 0 ? "show" : ""
                                  }`}
                                aria-labelledby={`heading${index}`}
                                data-bs-parent="#accordionExample"
                              >
                                <div className="accordion-body p-4">
                                  {chapter.subtitles &&
                                    chapter.subtitles.length > 0 ? (
                                    chapter.subtitles.map((sub, subIndex) => (
                                      <div
                                        key={subIndex}
                                        className="d-flex align-items-center mb-3 p-3"
                                        style={{
                                          backgroundColor: "#f8f9fa",
                                          borderLeft: "5px solid #170645",
                                          borderRadius: "5px",
                                          padding: "10px",
                                        }}
                                      >
                                        <span
                                          className="fw-bold text-dark me-3"
                                          style={{ fontSize: "15px" }}
                                        >
                                          {sub.sub_heading}
                                        </span>
                                        {/* <div
                                          onClick={() =>
                                            navigate(
                                              `/academy/syllabus/term-2/lesson?fileUrl=${encodeURIComponent(sub.fileUrl)}`,
                                              {
                                                state: {
                                                  chapterId: chapter._id,
                                                  subjectId: subject_id,
                                                  testId: chapter.testId,
                                                },
                                              }
                                            )
                                          }
                                          className="text-decoration-none"
                                          style={{
                                            fontSize: "15px",
                                            color: "#2E1E57",
                                            fontWeight: "600",
                                          }}
                                        >
                                          {sub.sub_title} 
                                          📄
                                        </div> */}

                                        {/* {sub.videoLink && (
                                        <button
                                          onClick={() =>
                                            openModal(sub.videoLink)
                                          }
                                          className="btn btn-link"
                                          style={{
                                            color: "#2E1E57",
                                            fontWeight: "600",
                                          }}
                                        >
                                          <i
                                            className="fas fa-play-circle"
                                            style={{ fontSize: "20px" }}
                                          ></i>
                                        </button>
                                      )} */}
                                      </div>
                                    ))
                                  ) : (
                                    <p className="text-muted">
                                      No subtitles available
                                    </p>
                                  )}

                                  {/* Q/A Button Section */}
                                  <div className="d-flex justify-content-between">
                                    {chapter.question_answerFiles &&
                                      chapter.question_answerFiles.length > 0 && (
                                        <div className="text-start mt-3">
                                          <div

                                            onClick={() =>
                                              navigate(
                                                `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                                  chapter.question_answerFiles
                                                )}`,
                                                {
                                                  state: {
                                                    chapterId: chapter._id,
                                                    subjectId: subject_id,
                                                    testId: chapter.testId,
                                                  },
                                                }
                                              )
                                            }
                                            rel="noopener noreferrer"
                                            className="btn px-4 py-2"
                                            style={{
                                              cursor: "pointer",
                                              background: "#170645",
                                              borderRadius: "6px",
                                              fontSize: "15px",
                                              fontWeight: "semibold",
                                              color: "#fff",
                                            }}
                                          // data-translate data-original="View Q/A 📑"
                                          >
                                            <span data-translate data-original="View Q/A">
                                            View Q/A 📑
                                            </span>
                                          </div>
                                          <Link  to={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                              chapter?.book_back
                                            )}`}
                                            className="btn px-4 py-2 mx-1" style={{
                                              cursor: "pointer",
                                              background: "#170645",
                                              borderRadius: "6px",
                                              fontSize: "15px",
                                              fontWeight: "semibold",
                                              color: "#fff",
                                            }}>
                                              <span data-translate data-original="Book Back">
                                            Book Back
                                            </span>
                                          </Link>
                                          <Link
                                            to={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                              chapter.mind_2_matter
                                            )}`}
                                            rel="noopener noreferrer"
                                            className="btn px-4 py-2 mx-1"
                                            style={{
                                              background: "linear-gradient(180deg, rgba(216, 81, 1, 1) 3%, rgba(255, 154, 30, 1) 62%)", borderRadius: "6px",
                                              fontSize: "15px",
                                              fontWeight: "600",
                                              color: "#fff",
                                              textDecoration: "none",
                                              border: "none"
                                            }}
                                          // data-translate data-original="View Q/A 📑"
                                          >
                                            <span data-translate data-original="Mind2Matter">
                                            Mind2Matter
                                            </span>
                                          </Link>
                                          {/* <Link
                                            to={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                              chapter.question_answerFiles
                                            )}`}
                                            rel="noopener noreferrer"
                                            className="btn px-4 py-2"
                                            style={{
                                              background: "#170645",
                                              borderRadius: "6px",
                                              fontSize: "15px",
                                              fontWeight: "semibold",
                                              color: "#fff",
                                            }}
                                          // data-translate data-original="View Q/A 📑"
                                          >
                                            <span data-translate data-original="Listen  ">
                                            Listen
                                            </span>
                                          </Link> */}
                                        </div>
                                      )}

                                    <div className="text-end">
                                      <button
                                        onClick={() => {
                                          dispatch(setChapterId(chapter._id));
                                          dispatch(setSubjectId(subject_id));
                                          dispatch(setTestId(chapter.testId));
                                          fetchTestDetails(chapter._id, chapter.testId);
                                        }}
                                        disabled={testLoading}
                                        className="btn px-4 py-2 mt-3"
                                        style={{
                                          background: "#170645",
                                          borderRadius: "6px",
                                          fontSize: "15px",
                                          fontWeight: "semibold",
                                          color: "#fff",
                                        }}
                                      // onClick={() => {
                                      //   set_chapter_id(chapter._id,chapter.testId);
                                      // }}
                                      // data-translate 
                                      //  data-original="Start Test 📝"
                                      >
                                        {
                                          testLoading ? <FaSpinner className="animate-spin mx-2" /> :  
                                          <span data-translate data-original="Start Test">
                                          Start Test 📝
                                          </span>
                                        }
                                       
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted">
                          {error && "No syllabus data available"}
                          {loading && "Loading"}
                        </p>
                      )}
                    </div>
                  </div>
                )}  
              </div>
            </div>
          </div>
        </div>

        {/* Modal for video */}
        {isModalOpen && (
          <div
            className="modal fade show"
            style={{ display: "block" }}
            id="videoModal"
            tabIndex="-1"
            aria-labelledby="videoModalLabel"
            aria-hidden="true"
          >
            <div
              className="modal-dialog modal-dialog-centered"
              style={{ maxWidth: "80%", maxHeight: "90vh" }} // Increased max width and height
            >
              <div
                className="modal-content"
                style={{ height: "100%", overflow: "auto" }}
              >
                <div className="modal-header">
                  <h5 className="modal-title" id="videoModalLabel">
                    Video Tutorial
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={closeModal}
                  ></button>
                </div>
                <div className="modal-body" style={{ height: "80vh" }}>
                  <iframe
                    width="100%"
                    height="100%" // Adjusted to fill the modal height
                    src={videoUrl}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        )}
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

export default Student_Term;
