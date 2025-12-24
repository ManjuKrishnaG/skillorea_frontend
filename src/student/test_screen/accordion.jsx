import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaSpinner } from "react-icons/fa";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getSubjectChapters } from "../../redux/student/studentSlice.js";
import {
  setChapterId,
  setSubjectId,
  setTestId,
  student_test_details,
} from "../../redux/student/testSlice.js";
import { toastError } from "../../utils/toastUtils.js";
import { useTranslation } from 'react-i18next';
import CryptoJS from "crypto-js";
import { setPersistChapterId, setPersistTestId } from "../../redux/student/persistChapterTestSlice.js";
import { selectSubjectId } from "../../redux/student/encryptedSubjectSlice.js";



const TermContent = () => {

    const { t } = useTranslation();
 const { translations } = useSelector((state) => state.language);
  const [activeChapter, setActiveChapter] = useState(0);
  const [testStarted, setTestStarted] = useState(true);
  const [testLoading, setTestLoading] = useState(false);
  const location = useLocation();
  
  const originalUrl = location?.state?.url || ""
  const { user } = useAuth();
  const dispatch = useDispatch();
  const toggleChapter = (chapterIndex) => {
    setActiveChapter(chapterIndex === activeChapter ? null : chapterIndex);
  };

  const { chaptersLoading, chaptersError, chapters } = useSelector(
    (state) => state.student
  );

      const subject_id = location.state?.subjectId

const reduxSubjectId = useSelector(selectSubjectId);

// Priority: location → redux → localStorage
const subjectId =
  location.state?.subjectId ||
  reduxSubjectId



  // console.log("original", originalUrl)

  // const path = location.pathname

  // console.log("path", path)

  // useEffect(() => {
  //   if (path != originalUrl) {
  //     navigate(
  //       "/academy/syllabus/assessment/term-content",
  //       { state: { subjectId: subjectId, url: "/academy/syllabus/assessment/term-content" } }
  //     );

  //   }
  // }, [path])

 
  const navigate = useNavigate();


  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };


  const fetchTestDetails = async (chapterId, testId) => {
    setTestLoading(true);
    try {
      const formData = new FormData();
      formData.append("subjectId", subjectId);
      formData.append("chapterId", chapterId);
      formData.append("testId", testId);

      const response = await dispatch(student_test_details(formData));
      if (student_test_details.fulfilled.match(response)) {
        dispatch(setPersistChapterId(chapterId));
  dispatch(setPersistTestId(testId));
  dispatch(setSubjectId(subjectId));
          navigate("/academy/assessment-subject/assessment_detail", {
    state: {
      subjectId: subjectId,
      chapterId: chapterId,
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
    formData.append("subjectId", subjectId);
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

    console.log(chapters)


  

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />``
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <h5 className="fw-bold mb-3">{t('syllabus.subject')} : {chapters?.subjectName || <FaSpinner className="animate-spin mx-2" />}</h5>
            <div className="d-flex gap-3 text-secondary small mb-4">
              <span>{chapters?.data?.length ||  <FaSpinner className="animate-spin mx-2" />} {t('syllabus.chapters')}</span>
              <span>●</span>
              <span>
                {t('syllabus.attemptsRemaining')} :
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
                    {chapter.chapterName}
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
                            <small className="text-muted">📄 {chapter?.qa_page_count} {t('syllabus.pages')}</small>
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
                        >
                         {t('syllabus.viewqa')}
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
                              `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                chapter.book_back
                              )}`
                            )
                          }
                        >
                          
                           {t('syllabus.bookback')}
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
                              `/academy/syllabus/term-2/qa?fileUrl=${encodeURIComponent(
                                chapter.mind_2_matter
                              )}`
                            )
                          }
                        >
                          {t('syllabus.mind2matter')}
                        </button>

                        {/* <button className="btn btn-dark btn-sm">Listen</button> */}

                        <button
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
                            <> {t('syllabus.starttest')} 📝</>
                          )}
                        </button>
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
