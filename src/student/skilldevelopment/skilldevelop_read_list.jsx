import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  get_pdf_data_list,
  mark_read_pdf_data,
} from "../../redux/super_admin/skill_developmentSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useTranslation } from "react-i18next";

const Self_Develop_Read_List = () => {
  const { translations } = useSelector((state) => state.language);
  const { t } = useTranslation();

  const { id } = useParams();
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [skillTitle, setSkillTitle] = useState("");
  const [error, setError] = useState(false);
  const [skill_pdf_detail_list, set_skill_pdf_detail_list] = useState([]);
  const [assessment_status, set_assessment_status] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [viewMode, setViewMode] = useState("accordion"); // 'accordion' or 'pdf'
  const [selectedPdfTitle, setSelectedPdfTitle] = useState("");
  const [currentPdfData, setCurrentPdfData] = useState(null);
  const [readingProgress, setReadingProgress] = useState(0);
  const [autoMarkTimer, setAutoMarkTimer] = useState(null);
  const [hasManuallyMarked, setHasManuallyMarked] = useState(false);
  const navigate = useNavigate();

  const [viewCertificate, setViewCertificate] = useState(false);

  // Function to fetch PDF data
  const fetchPdfData = async () => {
    if (!user) return;
    setLoading(true);
    setError(false);
    try {
      const requestData = {
        student_id: user._id,
        skill_id: id,
      };

      const response = await dispatch(get_pdf_data_list(requestData));

      console.log("PDF Data Response:", response.payload);
      if (response.payload && response.payload.data) {
        set_skill_pdf_detail_list(response.payload.data?.pdfs);
        set_assessment_status(response.payload.data?.showAssessment);
        setLoading(false);
        setViewCertificate(response.payload.data?.isAssessmentCompleted);
        setSkillTitle(response.payload.data?.skillTitle);
      } else {
        setError(true);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchPdfData();
    }
  }, [dispatch, id, user]);

  const handlePdfSelect = (pdf, skillId, weekIndex, pdf_id) => {
    setSelectedPdf(pdf.pdf_url);
    setSelectedPdfTitle(pdf.pdf_name);
    setViewMode("pdf");
    setCurrentPdfData({ pdf, skillId, weekNumber: weekIndex, pdf_id });
    setReadingProgress(0);
    setHasManuallyMarked(false);

    // Only start timer if PDF is not already read
    if (pdf.read_status === 0) {
      startReadingTimer();
    }
  };

  const startReadingTimer = () => {
    const totalReadingTime = 3 * 60 * 1000; // 3 minutes in milliseconds
    const progressInterval = 1000; // Update every second

    let elapsed = 0;
    const progressTimer = setInterval(() => {
      elapsed += progressInterval;
      const progress = Math.min((elapsed / totalReadingTime) * 100, 100);
      setReadingProgress(progress);

      // Auto-mark as complete when timer reaches 100%
      if (progress >= 100) {
        markPdfAsRead();
        clearInterval(progressTimer);
      }
    }, progressInterval);

    setAutoMarkTimer(progressTimer);
  };

  const handleManualMarkComplete = () => {
    setHasManuallyMarked(true);
    setReadingProgress(100);
    markPdfAsRead();

    // Clear the auto-timer
    if (autoMarkTimer) {
      clearInterval(autoMarkTimer);
      setAutoMarkTimer(null);
    }
  };

  const markPdfAsRead = () => {
    if (currentPdfData && currentPdfData.pdf.read_status === 0) {
      console.log("Marking PDF as read:", currentPdfData);
      const requestData = {
        weekNumber: currentPdfData.weekNumber,
        pdf_item_id: currentPdfData.pdf._id,
        pdf_id: currentPdfData.pdf_id,
        skill_id: currentPdfData.skillId,
      };

      dispatch(mark_read_pdf_data(requestData))
        .then((response) => {
          if (response.payload) {
            fetchPdfData();
            setCurrentPdfData((prev) => ({
              ...prev,
              pdf: { ...prev.pdf, read_status: 1 },
            }));
          } else {
            setError(true);
            setLoading(false);
          }
        })
        .catch((error) => {
          console.error("Error marking PDF as read:", error);
          setError(true);
          setLoading(false);
        });
    }
  };

  const handleBackToAccordion = () => {
    setViewMode("accordion");
    setSelectedPdf(null);
    setSelectedPdfTitle("");
    setCurrentPdfData(null);
    setReadingProgress(0);
    setHasManuallyMarked(false);

    // Clear any running timer
    if (autoMarkTimer) {
      clearInterval(autoMarkTimer);
      setAutoMarkTimer(null);
    }
  };

  const handleAssessmentClick = () => {
    const url = `/skills/test_screen/${id}?title=${skillTitle || ""}`;

    const win = window.open(
      url,
      "_blank",
      `toolbar=0,location=0,menubar=0,status=0,scrollbars=0,resizable=1,width=${screen.availWidth},height=${screen.availHeight},left=0,top=0`
    );

    const checkClosed = setInterval(() => {
      if (win.closed) {
        clearInterval(checkClosed);
        window.location.href = `/skills/preview/${id}`;
      }
    }, 1000);
  };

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

  const [showVideoModal, setShowVideoModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");

  const handleVideoOpen = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setShowVideoModal(true);
  };

  return (
    <>
      <div className="dashboard">
        <Navbar />
        <div id="wrapper">
          <Sidebar />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-3">
              <div className="mb-4">
                {viewMode === "accordion" && (
                  <a
                    href={`/skills/preview/${id}`}
                    className="text-decoration-none text-black"
                    style={{ color: "#170645", fontSize: "14px" }}
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    <span data-translate data-original="Back">
                      Back
                    </span>
                  </a>
                )}

                {viewMode === "pdf" && selectedPdf && (
                  <span
                    className="text-decoration-none text-black"
                    style={{
                      color: "#170645",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                    onClick={handleBackToAccordion}
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    <span data-translate data-original="Back to Topics">
                      Back to Topics
                    </span>
                  </span>
                )}
              </div>

              {/* Loading State */}
              {loading && (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="alert alert-danger" role="alert">
                  <span
                    data-translate
                    data-original="Error loading content. Please try again."
                  >
                    Error loading content. Please try again.
                  </span>
                </div>
              )}

              {/* Accordion View */}
              {!loading &&
                !error &&
                viewMode === "accordion" &&
                skill_pdf_detail_list.length > 0 && (
                  <div
                    className="accordion scrollable-section-1"
                    id="accordionExample"
                  >
                    {skill_pdf_detail_list.map((skillData, skillIndex) =>
                      skillData.courseContent.map((week, weekIndex) => (
                        <div
                          key={`${skillIndex}-${weekIndex}`}
                          className="accordion-item mb-3"
                        >
                          <h2
                            className="accordion-header"
                            id={`heading-${skillIndex}-${weekIndex}`}
                          >
                            <button
                              className="accordion-button"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target={`#collapse-${skillIndex}-${weekIndex}`}
                              aria-expanded="true"
                              aria-controls={`collapse-${skillIndex}-${weekIndex}`}
                            >
                              <span
                                data-translate
                                data-original={week.weekTitle_original}
                              >
                                {week.weekTitle}
                              </span>
                              <span className="ms-2 badge bg-secondary">
                                Week {week.weekNumber}
                              </span>
                            </button>
                          </h2>
                          <div
                            id={`collapse-${skillIndex}-${weekIndex}`}
                            className="accordion-collapse collapse show"
                            aria-labelledby={`heading-${skillIndex}-${weekIndex}`}
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              {week.pdf && week.pdf.length > 0 ? (
                                week.pdf.map((pdf, pdfIndex) => (
                                  <div
                                    key={`${skillIndex}-${weekIndex}-${pdfIndex}`}
                                    className="bg-light p-3 mb-2 rounded-3 d-flex align-items-center justify-content-between"
                                    style={{
                                      cursor: pdf.is_locked
                                        ? "not-allowed"
                                        : "pointer",
                                    }}
                                  >
                                    <div
                                      className="d-flex align-items-center flex-grow-1"
                                      onClick={() =>
                                        !pdf.is_locked &&
                                        handlePdfSelect(
                                          pdf,
                                          skillData.skill_id,
                                          week.weekNumber,
                                          skillData._id
                                        )
                                      }
                                    >
                                      <a className="text-decoration-none small text-dark d-flex align-items-center">
                                        <i
                                          className={`far fa-check-circle me-2 ${
                                            pdf.read_status === 0
                                              ? "text-muted"
                                              : ""
                                          }`}
                                          style={{
                                            color:
                                              pdf.read_status === 0
                                                ? ""
                                                : "#01D001",
                                          }}
                                        ></i>

                                        <span
                                          data-translate
                                          data-original={pdf.pdf_name_original}
                                          className="me-2"
                                        >
                                          {pdf.pdf_name}
                                        </span>

                                        {pdf.is_locked && (
                                          <i className="fas fa-lock text-muted ms-auto"></i>
                                        )}
                                      </a>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="d-flex align-items-center">
                                      <button
                                        className="btn btn-custom me-2"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handlePdfSelect(
                                            pdf,
                                            skillData.skill_id,
                                            week.weekNumber,
                                            skillData._id
                                          );
                                        }}
                                        disabled={pdf.is_locked}
                                      >
                                        {/* <i className="fas fa-file-pdf me-1"></i>{" "} */}
                                        View PDF
                                      </button>

                                      <button
                                        className="btn btn-custom"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          if (!pdf.is_locked)
                                            handleVideoOpen(pdf.video_url);
                                        }}
                                        disabled={pdf.is_locked}
                                      >
                                        {/* <i className="fas fa-play me-1"></i>{" "} */}
                                        Play Video
                                      </button>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="text-center text-muted p-3">
                                  <span
                                    data-translate
                                    data-original="No PDFs available for this week"
                                  >
                                    No PDFs available for this week
                                  </span>
                                </div>
                              )}

                              {/* Video Modal */}
                              {showVideoModal && (
                                <div
                                  className="modal fade show"
                                  style={{
                                    display: "block",
                                    backgroundColor: "rgba(88, 88, 88, 0.5)",
                                  }}
                                  onClick={() => setShowVideoModal(false)}
                                >
                                  <div
                                    className="modal-dialog modal-dialog-centered modal-lg"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <div className="modal-content rounded-3">
                                      <div className="modal-header">
                                        <h5 className="modal-title">
                                          Play Video
                                        </h5>
                                        <button
                                          type="button"
                                          className="btn-close"
                                          onClick={() =>
                                            setShowVideoModal(false)
                                          }
                                        ></button>
                                      </div>
                                      <div className="modal-body">
                                        <video
                                         className="w-100"
                                         style={{height: "400px"}}
                                          controls
                                        >
                                          <source
                                            src="movie.mp4"
                                            type="video/mp4"
                                          />
                                          <source
                                            src="movie.ogg"
                                            type="video/ogg"
                                          />
                                       
                                        </video>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

              {/* PDF View */}
              {viewMode === "pdf" && selectedPdf && (
                <div className="pdf-view">
                  <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="text-dark mb-0">{selectedPdfTitle}</h5>

                      {/* Show completion status or manual complete button */}
                      {currentPdfData &&
                        currentPdfData.pdf.read_status === 0 &&
                        !hasManuallyMarked && (
                          <button
                            className="btn btn-success btn-sm"
                            onClick={handleManualMarkComplete}
                          >
                            <i className="fas fa-check me-2"></i>
                            <span
                              data-translate
                              data-original="Mark as Complete"
                            >
                              Mark as Complete
                            </span>
                          </button>
                        )}

                      {((currentPdfData &&
                        currentPdfData.pdf.read_status === 1) ||
                        hasManuallyMarked) && (
                        <span className="badge bg-success">
                          <i className="fas fa-check me-2"></i>
                          <span data-translate data-original="Completed">
                            Completed
                          </span>
                        </span>
                      )}
                    </div>

                    {/* Progress Bar - only show if not already read and not manually marked */}
                    {currentPdfData &&
                      currentPdfData.pdf.read_status === 0 &&
                      !hasManuallyMarked && (
                        <div className="mb-3">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <small className="text-muted">
                              <span
                                data-translate
                                data-original="Reading Progress"
                              >
                                Reading Progress
                              </span>
                            </small>
                            <small className="text-muted">
                              {Math.round(readingProgress)}% •
                              <span
                                data-translate
                                data-original="Auto-complete in"
                              >
                                Auto-complete in
                              </span>{" "}
                              {Math.max(
                                0,
                                Math.ceil(
                                  ((100 - readingProgress) * 3 * 60) / 100
                                )
                              )}
                              s
                            </small>
                          </div>
                          <div
                            className="progress"
                            style={{
                              height: "6px",
                              backgroundColor: "#f0f0f0",
                            }}
                          >
                            <div
                              className="progress-bar bg-success"
                              style={{
                                width: `${readingProgress}%`,
                                transition: "width 1s ease-in-out",
                              }}
                            />
                          </div>
                        </div>
                      )}
                  </div>

                  <div className="mt-3">
                    <iframe
                      src={`${selectedPdf}#toolbar=0&navpanes=0`}
                      width="100%"
                      height="600px"
                      style={{ border: "1px solid #ddd", borderRadius: "8px" }}
                      title={selectedPdfTitle}
                    ></iframe>
                  </div>
                </div>
              )}

              {/* Assessment Section */}
              {!viewCertificate &&
                viewMode === "accordion" &&
                skill_pdf_detail_list.length > 0 && (
                  <div className="mt-3">
                    <div
                      className={`bg-light p-3 mb-2 rounded-3 ${
                        assessment_status === true
                          ? "cursor-pointer"
                          : "disabled"
                      }`}
                      onClick={
                        assessment_status === true
                          ? handleAssessmentClick
                          : null
                      }
                      style={{
                        color: assessment_status === false ? "gray" : "#01D001",
                        cursor:
                          assessment_status === true
                            ? "pointer"
                            : "not-allowed",
                        opacity: assessment_status === false ? 0.6 : 1,
                      }}
                    >
                      <i
                        className={`far fa-check-circle me-2 ${
                          assessment_status === 0 ? "text-muted" : ""
                        }`}
                      ></i>
                      <span>
                        {t("skilldevelopment.finalassessmentcertificate")}
                      </span>
                    </div>
                  </div>
                )}

              {/* Certificate Section */}
              {viewCertificate && (
                <div
                  className="mt-3"
                  onClick={() =>
                    navigate(`/skills/preview/read/test/certificate/${id}`)
                  }
                  style={{ cursor: "pointer" }}
                >
                  <div className="bg-light p-3 mb-2 rounded-3">
                    <i
                      style={{ color: "rgb(1, 208, 1)" }}
                      className="far fa-check-circle me-2"
                    ></i>
                    <span style={{ color: "rgb(1, 208, 1)" }}>
                      <span data-translate data-original="Claim Certificate">
                        Claim Certificate
                      </span>
                    </span>
                  </div>
                </div>
              )}

              {/* No Content Message */}
              {!loading && !error && skill_pdf_detail_list.length === 0 && (
                <div className="text-center text-muted p-5">
                  <i className="fas fa-file-pdf fa-3x mb-3"></i>
                  <h5>
                    <span data-translate data-original="No Content Available">
                      No Content Available
                    </span>
                  </h5>
                  <p>
                    <span
                      data-translate
                      data-original="There are no PDFs available for this skill at the moment."
                    >
                      There are no PDFs available for this skill at the moment.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Self_Develop_Read_List;
