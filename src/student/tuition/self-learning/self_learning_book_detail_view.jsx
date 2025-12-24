import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getSubjectChapters } from "../../../redux/student/studentSlice.js";
import { setChapterId, setSubjectId, setTestId, student_test_details } from "../../../redux/student/testSlice.js";
import { useTranslation } from "react-i18next";

const TermContent = () => {
  const {t}=useTranslation()
    const { translations } = useSelector((state) => state.language);
  const [activeChapter, setActiveChapter] = useState(0);
  const [testStarted, setTestStarted] = useState(true);
  const [testLoading, setTestLoading] = useState(false);
  const location = useLocation();
  const subject_id = location.state?.subjectId;
  const { user } = useAuth();
  const dispatch = useDispatch();
  const toggleChapter = (chapterIndex) => {
    setActiveChapter(chapterIndex === activeChapter ? null : chapterIndex);
  };
  const { chaptersLoading, chaptersError, chapters } = useSelector(
    (state) => state.student
  );
  const navigate = useNavigate();
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const fetchTestDetails = async (chapterId, testId) => {
    setTestLoading(true);
    try {
      const formData = new FormData();
      formData.append("subjectId", subject_id);
      formData.append("chapterId", chapterId);
      formData.append("testId", testId);

      const response = await dispatch(student_test_details(formData));
      if (student_test_details.fulfilled.match(response)) {
        navigate("/academy/assessment-subject/assessment_detail", {
          state: {
            chapterId: chapterId,
            subjectId: subject_id,
            testId: testId,
          },
        });
      }

      if (student_test_details.rejected.match(response)) {
        toastError("No questions available for this test");
      }
    } catch (error) {
      console.error("Error fetching test details:", error);
    } finally {
      setTestLoading(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    const formData = new FormData();
    formData.append("subjectId", subject_id);
    formData.append("gradeId", user?.student_grade_id);
    formData.append("boardId", user?.student_board_id);
    dispatch(getSubjectChapters(formData));
  }, [subject_id, user]);


    useEffect(() => {
      if (translations) {
        setTimeout(() => {
          document.querySelectorAll("[data-translate]").forEach((element) => {
            const originalText =
              element.getAttribute("data-original") || element.innerText.trim();
            const translationsArray = Array.isArray(translations)
              ? translations
              : Object.values(translations || {});
            const translationEntry = translationsArray.find(
              (t) =>
                t.original.trim().toLowerCase() ===
                originalText.trim().toLowerCase()
            );
            if (translationEntry) {
              element.innerText = translationEntry.translated;
            }
          });
        }, 50);
      }
    }, [translations]);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          
          <div className="container mt-5">    
              <div className="d-flex justify-content-end mb-3">
                  <button
                    onClick={() => navigate(-1)}
                    className="btn text-black"
                    style={{
                      fontSize: '14px',
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    <span data-translate data-original="Back">Back</span>
                  </button>
                </div>
         
            <h5 className="fw-bold mb-3">{t('tuition.subject')} : {chapters?.subjectName || <FaSpinner className="animate-spin mx-2" />}</h5>
            
            <div className="d-flex gap-3 text-secondary small mb-4">
              <span>{chapters?.data?.length ||  <FaSpinner className="animate-spin mx-2" />} {t('tuition.chapters')}</span>
              <span>●</span>
              <span>
  {t('tuition.attemptsRemaining')}: 
  {chapters?.remainingAttempts === 0 
    ? 0 
    : chapters?.remainingAttempts === undefined 
    ? <FaSpinner className="animate-spin mx-2" />
    : chapters?.remainingAttempts}
                </span>



            </div>
            
            

            {chaptersLoading ? (
              <FaSpinner className="animate-spin mx-2" />
            ) : chaptersError ? (
              <div>No data found</div>
            ) : chapters?.data?.length ? (
              chapters.data.map((chapter, index) => (
                <div key={index} className="mb-3">
                  <button
                    className={`w-100 text-start rounded-top px-3 py-3 fw-semibold d-flex justify-content-between align-items-center ${
                      index === activeChapter
                        ? "text-white"
                        : "bg-light text-dark"
                    }`}
                    onClick={() => toggleChapter(index)}
                    style={{
                      border: "none",
                      backgroundColor: index === activeChapter ? "#06103B" : "",
                    }}
                  >
                    {/* {`${t('tuition.unit')} ${index + 1}`} */}
                    {chapter?.chapterName || `${t('tuition.unit')} ${index + 1}` }
                    {index === activeChapter ? (
                      <FiChevronDown size={18} />
                    ) : (
                      <FiChevronRight size={18} />
                    )}
                  </button>

                  {index === activeChapter && (
                    <div className="bg-light shadow-sm p-4">
                      {chapter?.subtitles?.map((lesson, idx) => (
                        <div
                          className="d-flex align-items-center gap-2 mb-3"
                          key={idx}
                        >
                          <FaCheckCircle className="text-success" />
                          <div>
                            <div className="small fw-semibold">
                              {lesson.sub_heading}
                            </div>
                            <small className="text-muted">📄 {chapter?.qa_page_count} {t('tuition.pages')}</small>
                          </div>
                        </div>
                      ))}

                      <div className="d-flex flex-wrap gap-2 mt-3">
                        <button
                          className="btn btn-sm"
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
                            navigate(
                              `/tuition/self-learning/term-2/qa?fileUrl=${encodeURIComponent(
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
                        >
                          {t('tuition.viewqa')}
                        </button>

                        <button
                          className="btn btn-sm"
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
                            navigate(
                              `/tuition/self-learning/term-2/qa?fileUrl=${encodeURIComponent(
                                chapter.book_back
                              )}`
                            )
                          }
                        >
                          {t('tuition.bookback')}
                        </button>

                        <button
                          className="text-white px-3 py-2 fw-semibold"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(216, 81, 1, 1) 23%, rgba(255, 154, 30, 1) 62%)",
                            border: "none",
                            borderRadius: "4px",
                            color: "white",
                            border: "none",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                          }}
                          onClick={() =>
                            navigate(
                              `/tuition/self-learning/term-2/qa?fileUrl=${encodeURIComponent(
                                chapter.mind_2_matter
                              )}`
                            )
                          }
                        >
                          {t('tuition.mind2matter')}
                        </button>

                        {/* <button className="btn btn-dark btn-sm">Listen</button> */}

                        {/* <button
                          className="btn btn-sm ms-auto"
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
                            dispatch(setChapterId(chapter._id));
                            dispatch(setSubjectId(subject_id));
                            dispatch(setTestId(chapter.testId));
                            fetchTestDetails(chapter._id, chapter.testId);
                          }}
                          disabled={testLoading}
                        >
                          {testLoading ? (
                            <FaSpinner className="animate-spin mx-2" />
                          ) : (
                            <>Start Test 📝</>
                          )}
                        </button> */}
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div>
                <FaSpinner className="animate-spin mx-2" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermContent;

// const TermContent = () => {
//   const [activeChapter, setActiveChapter] = useState(0);
//   const [testStarted, setTestStarted] = useState(true);
//   const [testLoading, setTestLoading] = useState(false);
//   const location = useLocation()
//   const subject_id = location.state?.subjectId
//   const { user } = useAuth()
//   const dispatch = useDispatch()
//   const toggleChapter = (chapterIndex) => {
//     setActiveChapter(chapterIndex === activeChapter ? null : chapterIndex);
//   };
//   const { chaptersLoading, chaptersError, chapters } = useSelector((state) => state.student);
//   const navigate = useNavigate()
//   const [isToggled, setIsToggled] = useState(false);
//   const toggleSidebar = () => {
//     setIsToggled((prev) => !prev);
//   };

//   const fetchTestDetails = async (chapterId, testId) => {
//     setTestLoading(true)
//     try {
//       const formData = new FormData();
//       formData.append("subjectId", subject_id);
//       formData.append("chapterId", chapterId);
//       formData.append("testId", testId);

//       const response = await dispatch(student_test_details(formData));
//       if (student_test_details.fulfilled.match(response)) {
//         navigate('/academy/assessment-subject/assessment_detail', { state: { chapterId: chapterId, subjectId: subject_id, testId: testId } })
//       }

//       if (student_test_details.rejected.match(response)) {
//         toastError("No questions available for this test")
//       }
//     } catch (error) {
//       console.error("Error fetching test details:", error);
//     } finally {
//       setTestLoading(false)

//     }
//   };

//   useEffect(() => {
//     if (!user) return
//     const formData = new FormData();
//     formData.append("subjectId", subject_id);
//     formData.append("gradeId", user?.student_grade_id);
//     formData.append("boardId", user?.student_board_id)
//     dispatch(getSubjectChapters(formData))

//   }, [subject_id, user])

//   return (
//     <div className="dashboard">
//       <Navbar toggleSidebar={toggleSidebar} />

//       <div id="wrapper" className={isToggled ? "toggled" : ""}>
//         <Sidebar isToggled={isToggled} />
//         <div id="page-content-wrapper">
//           <div className="container mt-5">
//             <h5 className="fw-bold mb-3">{chapters?.subjectName}</h5>
//             <div className="d-flex gap-3 text-secondary small mb-4">
//               <span>{chapters?.data?.length} Chapters</span>
//               {/* <span>●</span><span>Attempts Remaining : {chapters?.remainingAttempts}</span> */}
//             </div>

//             {chaptersLoading ? (
//               <FaSpinner className="animate-spin mx-2" />
//             ) : chaptersError ? (
//               <div>No data found</div>
//             ) : chapters?.data?.length ? (
//               chapters.data.map((chapter, index) => (
//                 <div key={index} className="mb-3">
//                   <button
//                     className={`w-100 text-start rounded-top px-3 py-3 fw-semibold d-flex justify-content-between align-items-center ${index === activeChapter ? "bg-dark text-white" : "bg-light text-dark"
//                       }`}
//                     onClick={() => toggleChapter(index)}
//                     style={{ border: "none" }}
//                   >
//                     {`UNIT ${index + 1}`}
//                     {index === activeChapter ? (
//                       <FiChevronDown size={18} />
//                     ) : (
//                       <FiChevronRight size={18} />
//                     )}
//                   </button>

//                   {index === activeChapter && (
//                     <div className="bg-light shadow-sm p-4">
//                       {chapter?.subtitles?.map((lesson, idx) => (
//                         <div className="d-flex align-items-center gap-2 mb-3" key={idx}>
//                           <FaCheckCircle className="text-success" />
//                           <div>
//                             <div>{lesson.sub_heading}</div>
//                             <small className="text-muted">📄{chapter?.qa_page_count} Pages</small>
//                           </div>
//                         </div>
//                       ))}

//                       <div className="d-flex flex-wrap gap-2 mt-3">
//                         <button
//                           className="btn btn-outline-primary btn-sm"
//                           onClick={() =>
//                             navigate(
//                               `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                 chapter.question_answerFiles
//                               )}`,
//                               {
//                                 state: {
//                                   chapterId: chapter._id,
//                                   subjectId: subject_id,
//                                   testId: chapter.testId,
//                                 },
//                               }
//                             )
//                           }
//                         >
//                           View Q/A
//                         </button>

//                         <button
//                           className="btn btn-outline-secondary btn-sm"
//                           onClick={() =>
//                             navigate(
//                               `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                 chapter.book_back
//                               )}`
//                             )
//                           }
//                         >
//                           Book Back
//                         </button>

//                         <button
//                           className="btn btn-warning btn-sm text-white"
//                           style={{ backgroundColor: "#ff7f2a", border: "none" }}
//                           onClick={() =>
//                             navigate(
//                               `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                 chapter.mind_2_matter
//                               )}`
//                             )
//                           }
//                         >
//                           Mind2Matter
//                         </button>

//                         {/* <button className="btn btn-dark btn-sm">Listen</button> */}

//                         {/* <button
//                           className="btn btn-primary btn-sm ms-auto"
//                           onClick={() => {
//                             dispatch(setChapterId(chapter._id));
//                             dispatch(setSubjectId(subject_id));
//                             dispatch(setTestId(chapter.testId));
//                             fetchTestDetails(chapter._id, chapter.testId);
//                           }}
//                           disabled={testLoading}
//                         >
//                           {testLoading ? (
//                             <FaSpinner className="animate-spin mx-2" />
//                           ) : (
//                             <>Start Test 📝</>
//                           )}
//                         </button> */}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               ))
//             ) : (
//               <div><FaSpinner className="animate-spin mx-2" /></div>
//             )}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default TermContent;







// import React, { useEffect, useState } from "react";
// import Navbar from "../../../layouts/navbar.jsx";
// import Sidebar from "../../../layouts/sidebar.jsx";
// import "../../../styles/dashboard.css";
// import { get_Student_subject_syllabus_list_api } from "../../../api_services/apiService.js";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
// import { Button, Modal } from "react-bootstrap";
// import { useAuth } from "../../../hooks/AuthContext.jsx";
// import { useDispatch } from "react-redux";
// import { setChapterId, setSubjectId, setTestId } from "../../../redux/student/testSlice.js";
// import { useSelector } from "react-redux";

// const Self_learning_book_detail_view = () => {

//   const [isToggled, setIsToggled] = useState(false);
//   const [attempts, setAttempts] = useState(0);

//   const [syllabusData, setSyllabusData] = useState(null);
//   const dispatch = useDispatch()
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate()
//   // const { id } = useParams();
//   // const subject_id = id;
//   const location = useLocation()
//   const subject_id = location.state?.subjectId
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [subject, setSubject] = useState("")
//   const [videoUrl, setVideoUrl] = useState("");
//   const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
//   const { user } = useAuth()
//   const toggleSidebar = () => {
//     setIsToggled((prev) => !prev);
//   };
//   const { langCode, langName, translations } = useSelector(
//     (state) => state.language
//   );
//   const openModal = (videoLink) => {
//     setVideoUrl(
//       `https://www.youtube.com/embed/${videoLink.split("/").pop().split("?")[0]
//       }`
//     );
//     setIsModalOpen(true);
//   };

 

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setVideoUrl("");
//   };

//   useEffect(() => {
//     document.querySelectorAll('[data-translate]').forEach(el => {
//       if (!el.hasAttribute("data-original")) {
//         el.setAttribute("data-original", el.textContent.trim());
//       }
//     });
//   }, []);
  
//   useEffect(() => {
//     if (!subject_id && !user) return;

//     const fetchSyllabus = async () => {
//       try {
//         const student_board_id = user.student_board_id
//         const student_grade_id = user.student_grade_id

//         const studentData = {
//           boardId: student_board_id,
//           gradeId: student_grade_id,
//           subject_id: subject_id,
//         };

//         const response = await get_Student_subject_syllabus_list_api(
//           studentData
//         );

//         if (response.statusCode === 201) {
//           setSyllabusData(response.data);
//           setAttempts(response.remainingAttempts);
//           setSubject(response.subjectName)
//         } else {
//           console.error("Error fetching syllabus:", response.status);
//         }
//       } catch (error) {
//         console.error("Error fetching syllabus:", error);
//       } finally {
//         setLoading(false);

//       }
//     };

//     fetchSyllabus();
//   }, [subject_id, user]);








//   useEffect(() => {
//     if (translations) {
//       // Delay execution slightly to let React finish rendering
//       setTimeout(() => {
//         document.querySelectorAll("[data-translate]").forEach((element) => {
//           const originalText = element.getAttribute("data-original") || element.innerText.trim();
//           const translationsArray = Array.isArray(translations)
//             ? translations
//             : Object.values(translations || {});
//           const translationEntry = translationsArray.find(
//             (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
//           );
//           if (translationEntry) {
//             element.innerText = translationEntry.translated;
//           }
//         });
//       }, 50);
//     }
//   }, [translations,]);


//   return (
//     <>


//       <div className="dashboard">
//         <Navbar toggleSidebar={toggleSidebar} />
//         <div id="wrapper" className={isToggled ? "toggled" : ""}>
//           <Sidebar isToggled={isToggled} />
//           <div id="page-content-wrapper">
//             <div className="container-fluid mt-4">
//               <a
//                 href="/tuition/self-learning"
//                 className="small text-dark text-decoration-none"
//               >
//                 <i className="fa-solid fa-arrow-left me-2 small"></i><span data-translate data-original="Back">Back</span>
//               </a>

//               <div className="mt-4">
//                 {loading ? (
//                   <p>Loading syllabus...</p>
//                 ) : error ? (
//                   <p>No sllabus found</p>
//                 ) :

//                   (
//                     <div className="mt-4">

//                       <div className="accordion" id="accordionExample">
//                         <div className="d-flex justify-content-between">
//                           <div className="">
//                             {/* <strong style={{ color: "#170645", fontSize: "18px" }}> */}
//                             <span data-original="Subject"
//                             //  data-translate
//                             >Subject</span>  : {subject}
//                             {/* </strong> */}
//                           </div>
//                           {/* <div>
//                           <span
//                             className="small rounded-3 text-dark text-decoration-none px-3 py-2 text-white"
//                             style={{ backgroundColor: '#170645' }}
//                           >
//                             Test Attempts : {attempts}
//                           </span>
//                         </div> */}

//                         </div>

                        


//                         {syllabusData && Array.isArray(syllabusData) ? (
//                           <div className="accordion" id="accordionExample">
//                             {syllabusData.map((chapter, index) => (
//                               <div
//                                 key={index}
//                                 className="accordion-item border-0 shadow-sm mb-1 mt-3"
//                               >
//                                 <h2
//                                   className="accordion-header"
//                                   id={`heading${index}`}
//                                 >
//                                   <button
//                                     className={`accordion-button fw-semibold fs-7 ${index === 0 ? "" : "collapsed"
//                                       }`}
//                                     type="button"
//                                     data-bs-toggle="collapse"
//                                     data-bs-target={`#collapse${index}`}
//                                     aria-expanded={index === 0 ? "true" : "false"}
//                                     aria-controls={`collapse${index}`}
//                                     style={{
//                                       backgroundColor: "#170645",
//                                       color: "#fff",
//                                       padding: "16px 20px",
//                                       fontSize: "16px",
//                                       zIndex: "0",
//                                     }}

//                                   // data-original={chapter.chapterName} data-translate
//                                   >
//                                     {/* {` ${chapter.chapterName} `} */}
//                                     {chapter.chapterName}
//                                   </button>
//                                 </h2>
//                                 <div
//                                   id={`collapse${index}`}
//                                   className={`accordion-collapse collapse ${index === 0 ? "show" : ""
//                                     }`}
//                                   aria-labelledby={`heading${index}`}
//                                   data-bs-parent="#accordionExample"
//                                 >
//                                   <div className="accordion-body p-4">
//                                     {chapter.subtitles &&
//                                       chapter.subtitles.length > 0 ? (
//                                       chapter.subtitles.map((sub, subIndex) => (
//                                         <div
//                                           key={subIndex}
//                                           className="d-flex align-items-center mb-3 p-3"
//                                           style={{
//                                             backgroundColor: "#f8f9fa",
//                                             borderLeft: "5px solid #170645",
//                                             borderRadius: "5px",
//                                             padding: "10px",
//                                           }}
//                                         >
//                                           <span
//                                             className="fw-bold text-dark me-3"
//                                             style={{ fontSize: "15px" }}
//                                           // data-original=  {sub.sub_heading}  data-translate
//                                           >
//                                             {sub.sub_heading}
//                                           </span>
//                                           <div
//                                             // onClick={() =>
//                                             //   navigate(
//                                             //     `/academy/syllabus/term-2/lesson?fileUrl=${encodeURIComponent(sub.fileUrl)}`,
//                                             //     {
//                                             //       state: {
//                                             //         chapterId: chapter._id,
//                                             //         subjectId: subject_id,
//                                             //         testId: chapter.testId,
//                                             //       },
//                                             //     }
//                                             //   )
//                                             // }
//                                             className="text-decoration-none"
//                                             style={{
//                                               fontSize: "15px",
//                                               color: "#2E1E57",
//                                               fontWeight: "600",
//                                               cursor: "pointer",
//                                             }}
//                                           >
//                                             {sub.sub_title}
//                                           </div>

//                                           {/* {sub.videoLink && (
//                                         <button
//                                           onClick={() =>
//                                             openModal(sub.videoLink)
//                                           }
//                                           className="btn btn-link"
//                                           style={{
//                                             color: "#2E1E57",
//                                             fontWeight: "600",
//                                           }}
//                                         >
//                                           <i
//                                             className="fas fa-play-circle"
//                                             style={{ fontSize: "20px" }}
//                                           ></i>
//                                         </button>
//                                       )} */}
//                                         </div>
//                                       ))
//                                     ) : (
//                                       <p className="text-muted">
//                                         No subtitles available
//                                       </p>
//                                     )}

//                                     {/* Q/A Button Section */}
//                                     <div className="d-flex justify-content-between">
//                                       {chapter.question_answerFiles &&
//                                         chapter.question_answerFiles.length > 0 && (
//                                           <div className="text-start mt-3">
//                                             <div

//                                               onClick={() =>
//                                                 navigate(
//                                                   `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                                     chapter.question_answerFiles
//                                                   )}`,
//                                                   {
//                                                     state: {
//                                                       chapterId: chapter._id,
//                                                       subjectId: subject_id,
//                                                       testId: chapter.testId,
//                                                     },
//                                                   }
//                                                 )
//                                               }
//                                               rel="noopener noreferrer"
//                                               className="btn px-4 py-2"
//                                               style={{
//                                                 cursor: "pointer",
//                                                 background: "#170645",
//                                                 borderRadius: "6px",
//                                                 fontSize: "15px",
//                                                 fontWeight: "semibold",
//                                                 color: "#fff",
//                                               }}
//                                             // data-translate data-original="View Q/A 📑"
//                                             >
//                                               View Q/A 📑
//                                             </div>
//                                             <a href={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                               chapter?.book_back
//                                             )}`}
//                                               className="btn px-4 py-2 mx-1" style={{
//                                                 cursor: "pointer",
//                                                 background: "#170645",
//                                                 borderRadius: "6px",
//                                                 fontSize: "15px",
//                                                 fontWeight: "semibold",
//                                                 color: "#fff",
//                                               }}>
//                                               Book Back
//                                             </a>
//                                             <a
//                                               href={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                                 chapter.mind_2_matter
//                                               )}`}
//                                               rel="noopener noreferrer"
//                                               className="btn px-4 py-2 mx-1"
//                                               style={{
//                                                 background: "linear-gradient(180deg, rgba(216, 81, 1, 1) 3%, rgba(255, 154, 30, 1) 62%)", borderRadius: "6px",
//                                                 fontSize: "15px",
//                                                 fontWeight: "600",
//                                                 color: "#fff",
//                                                 textDecoration: "none",
//                                                 border: "none",
//                                                 cursor: "pointer",
//                                               }}
//                                             // data-translate data-original="View Q/A 📑"
//                                             >
//                                               Mind2Matter
//                                             </a>
//                                             {/* <a
//                                             href={`/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
//                                               chapter.question_answerFiles
//                                             )}`}
//                                             rel="noopener noreferrer"
//                                             className="btn px-4 py-2"
//                                             style={{
//                                               background: "#170645",
//                                               borderRadius: "6px",
//                                               fontSize: "15px",
//                                               fontWeight: "semibold",
//                                               color: "#fff",
//                                             }}
//                                           // data-translate data-original="View Q/A 📑"
//                                           >
//                                             Listen
//                                           </a> */}
//                                           </div>
//                                         )}

//                                       {/* <div className="text-end">
//                                       <div
//                                         onClick={() => {
//                                           dispatch(setChapterId(chapter._id));
//                                           dispatch(setSubjectId(subject_id));
//                                           dispatch(setTestId(chapter.testId));
//                                           navigate('/academy/assessment-subject/assessment_detail', { state: { chapterId: chapter._id, subjectId: subject_id, testId: chapter.testId } })
//                                         }}
//                                         className="btn px-4 py-2 mt-3"
//                                         style={{
//                                           background: "#170645",
//                                           borderRadius: "6px",
//                                           fontSize: "15px",
//                                           fontWeight: "semibold",
//                                           color: "#fff",
//                                         }}
//                                       // onClick={() => {
//                                       //   set_chapter_id(chapter._id,chapter.testId);
//                                       // }}
//                                       // data-translate 
//                                       //  data-original="Start Test 📝"
//                                       >
//                                         Start Test 📝
//                                       </div>
//                                     </div> */}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             ))}
//                           </div>
//                         ) : (
//                           <p className="text-center text-muted">
//                             No syllabus data available
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Modal for video */}
//         {isModalOpen && (
//           <div
//             className="modal fade show"
//             style={{ display: "block" }}
//             id="videoModal"
//             tabIndex="-1"
//             aria-labelledby="videoModalLabel"
//             aria-hidden="true"
//           >
//             <div
//               className="modal-dialog modal-dialog-centered"
//               style={{ maxWidth: "80%", maxHeight: "90vh" }} // Increased max width and height
//             >
//               <div
//                 className="modal-content"
//                 style={{ height: "100%", overflow: "auto" }}
//               >
//                 <div className="modal-header">
//                   <h5 className="modal-title" id="videoModalLabel">
//                     Video Tutorial
//                   </h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     data-bs-dismiss="modal"
//                     aria-label="Close"
//                     onClick={closeModal}
//                   ></button>
//                 </div>
//                 <div className="modal-body" style={{ height: "80vh" }}>
//                   <iframe
//                     width="100%"
//                     height="100%" // Adjusted to fill the modal height
//                     src={videoUrl}
//                     title="YouTube video player"
//                     frameBorder="0"
//                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                     allowFullScreen
//                   ></iframe>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>


//       <Modal show={showActivityModal} onHide={closeActivityModal} backdrop="static" centered>
//         <Modal.Header>
//           <Modal.Title>Inactive Warning</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           No actions detected. You will be logged out in <strong>{countdown} seconds</strong>.
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="primary" onClick={closeActivityModal}>
//             Stay Logged In
//           </Button>
//         </Modal.Footer>
//       </Modal>

//     </>

//   );
// };

// export default Self_learning_book_detail_view;
