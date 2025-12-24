import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { skill_development_test_Res } from "../../redux/super_admin/skill_developmentSlice.js";
import {
  listAllSkills,
  skills_detailed_list_data,
} from "../../redux/super_admin/skill_developmentSlice.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { Link } from "react-router-dom";
import EnrollConfirmModal from "./enrollmentModal.jsx";
import BoxLoader from "../../components/Loader/BoxLoader.jsx";

const Self_Develop_Preview = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const { translations } = useSelector((state) => state.language);
  const dispatch = useDispatch();
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const [viewCertificate, setViewCertificate] = useState(false);

  const { id } = useParams();
  const [skillDetailList, setSkillDetailList] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showPdfSection, setShowPdfSection] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    setLoading(true);
    setError(false);

    dispatch(skills_detailed_list_data(id))
      .then((response) => {
        if (response.payload && response.payload.skill) {
          setSkillDetailList(response.payload);
          console.log("response.payload", response.payload);
          setLoading(false);
        } else {
          setError(true);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setError(true);
        setLoading(false);
      });
  }, [dispatch, id]);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleReadClick = (e) => {
    e.preventDefault();
    setShowPdfSection(true);
  };

  const pdf_list_view = (id) => {
    alert("You are already enrolled in this course");
    return (e) => {
      e.preventDefault();
      navigate(`/skills/preview/read/modal/${id}`);
    };
  };

  // const handleBackToSkills = () => {
  //   setShowPdfSection(false);
  // };
  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const formData = new FormData();
      formData.append("studentId", user?._id);
      formData.append("skillId", id);
      try {
        const data = await dispatch(
          skill_development_test_Res(formData)
        ).unwrap();
        console.log("data", data);
        if (data.statusCode === 201) {
          setViewCertificate(true);
        } else {
          console.error("Failed to fetch certificate:", data);
        }
      } catch (error) {
        console.error("Error in handleCertificateClick:", error);
      }
    };
    fetchData();
  }, [dispatch, id, user]);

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

  const handleCertificateClick = async (e) => {
    ;
  };
  // Check if PDFs are available
  const hasPdfs =
    skillDetailList?.pdfFiles && skillDetailList.pdfFiles.length > 0;

  // Error state
  if (error || (!loading && !skillDetailList)) {
    return (
      <>



        {/* <button
  className="btn btn-custom"
  onClick={() => setViewCourseContent(true)}
>
  <i className="fas fa-book-open"></i>{" "}
  <span data-translate data-original="Course Content">
    Course Content
  </span>
</button> */}

        <div className="dashboard">
          <Navbar toggleSidebar={toggleSidebar} />
          <div id="wrapper" className={isToggled ? "toggled" : ""}>
            <Sidebar isToggled={isToggled} />
            <div id="page-content-wrapper">
              <div className="container mt-5">
                <div className="mb-4">
                  <Link
                    to="/skills/self_learn"
                    className="text-decoration-none text-black"
                    style={{ color: "#170645", fontSize: "14px" }}
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    <span data-translate data-original="Back">Back</span>
                  </Link>
                </div>
                <div className="text-center py-5">
                  <div className="alert alert-warning" role="alert">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    No skills found. Please check back later or try another skill.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  const { skill, audioFiles, pdfFiles, audioCount, pdfCount, videoCount } = skillDetailList || {};

  // PDF Viewer Component - Moved inside the main component to access state
  const PdfViewerSection = () => {
    const [currentPdf, setCurrentPdf] = useState(
      pdfFiles && pdfFiles.length > 0 ? pdfFiles[0] : null
    );
    const [pdfLoading, setPdfLoading] = useState(true);
    const [pdfError, setPdfError] = useState(false);

    const handlePdfSelect = (pdf) => {
      setPdfLoading(true);
      setPdfError(false);
      setCurrentPdf(pdf);
    };

    const handlePdfLoad = () => {
      setPdfLoading(false);
      setPdfError(false);
    };

    const handlePdfError = () => {
      setPdfLoading(false);
      setPdfError(true);
    };

    return (
      <div className="container-fluid py-4">
        <div className="mb-4">
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/skills/self_learn")}
          >
            <i className="fas fa-arrow-left me-2"></i>Back to Skill
          </button>
        </div>

        <div className="row">
          {/* PDF Navigation Sidebar */}
          <div className="col-md-3">
            <div className="card shadow-sm">
              <div className="card-header bg-light">
                <h5 className="mb-0 fs-6 fw-bold">Learning Materials</h5>
              </div>
              <div className="list-group list-group-flush">
                {pdfFiles && pdfFiles.length > 0 ? (
                  pdfFiles.map((pdf, index) => (
                    <button
                      key={index}
                      className={`list-group-item list-group-item-action d-flex align-items-center ${currentPdf && currentPdf._id === pdf._id ? "active" : ""
                        }`}
                      onClick={() => handlePdfSelect(pdf)}
                    >
                      <i className="fas fa-file-pdf me-2"></i>
                      <span className="text-truncate">{pdf.pdf_title}</span>
                    </button>
                  ))
                ) : (
                  <div className="list-group-item text-center py-4">
                    <i className="fas fa-exclamation-circle text-warning mb-2"></i>
                    <p>No PDF materials available.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="col-md-9">
            <div className="card shadow-sm">
              <div className="card-header bg-light d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fs-6 fw-bold">
                  {currentPdf ? currentPdf.pdf_title : "No PDF Selected"}
                </h5>
                {currentPdf && !pdfError && (
                  <a
                    href={currentPdf.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline-primary"
                  >
                    <i className="fas fa-external-link-alt me-1"></i> Open in
                    New Tab
                  </a>
                )}
              </div>
              <div className="card-body p-0">
                {currentPdf ? (
                  <>
                    {pdfLoading && (
                      <div className="text-center p-5">
                        <div
                          className="spinner-border text-primary"
                          role="status"
                        >
                          <span className="visually-hidden">
                            Loading PDF...
                          </span>
                        </div>
                        <p className="mt-3">Loading PDF, please wait...</p>
                      </div>
                    )}

                    {pdfError ? (
                      <div className="text-center p-5">
                        <i className="fas fa-exclamation-triangle fa-4x text-warning mb-3"></i>
                        <p className="fw-bold">PDF Not Found</p>
                        <p>
                          The requested PDF could not be loaded. Please try
                          another document or contact support.
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`ratio ratio-16x9 ${pdfLoading ? "d-none" : ""
                          }`}
                        style={{ height: "75vh" }}
                      >
                        <iframe
                          src={`${currentPdf.pdf_url}#toolbar=1&navpanes=1`}
                          title={currentPdf.pdf_title}
                          allowFullScreen
                          className="rounded-bottom"
                          onLoad={handlePdfLoad}
                          onError={handlePdfError}
                        ></iframe>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center p-5">
                    <i className="fas fa-file-pdf fa-4x text-muted mb-3"></i>
                    <p>No PDF content available to display.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container mt-5">
              <div className="mb-4">
                <a
                  href="/skills/self_learn"
                  className="text-decoration-none text-black"
                  style={{ color: "#170645", fontSize: "14px" }}
                >
                  <i className="fa-solid fa-arrow-left me-2"></i>
                  <span data-translate data-original="Back">
                    Back
                  </span>
                </a>
              </div>

              {!showPdfSection ? (
                // Main skill content view
                <>
                  {loading ? (
                    // Small content loader instead of full page loader
                    <BoxLoader title={"Loading skill details..."} />
                  ) : (
                    <>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="course-banner">
                            <div className="position-relative">
                              {!imageError ? (
                                <img
                                  src={skill.inner_image}
                                  className="w-100 rounded img-fluid"
                                  alt={skill.description_title}
                                  onError={handleImageError}
                                />
                              ) : (
                                <div className="text-center p-5 bg-light rounded">
                                  <i className="fas fa-image fa-4x text-muted mb-3"></i>
                                  <p>No image found for this skill.</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <p className="fs-5 fw-semibold mb-1">
                            <span
                              data-translate
                              data-original={skill.description_titleOriginal}
                            >
                              {skill.description_title}
                            </span>
                            {viewCertificate && (
                              <span>
                                <img
                                  src="\images\check_icon.png"
                                  className="img-fluid ms-2"
                                  alt=""
                                />{" "}
                                <span
                                  style={{ color: "#01D001", fontSize: "16px" }}
                                >
                                  Course Completed
                                </span>
                              </span>
                            )}
                          </p>
                          <p className="small mt-3">
                            <span
                              data-translate
                              data-original={skill?.descriptionOriginal}
                            >
                              {skill.description}
                            </span>
                          </p>
                          <div className="d-flex gap-3 mt-4">

                            {/* Listen */}

                            {/* <Link
                              to={audioCount > 0 ? `/skills/preview/listen/${id}` : "#"}
                              className={`btn btn-custom ${audioCount <= 0 ? "disabled" : ""}`}
                              onClick={(e) => {
                                if (audioCount <= 0) e.preventDefault();
                              }}
                              style={{
                                pointerEvents: audioCount <= 0 ? "none" : "auto",
                                opacity: audioCount <= 0 ? 0.5 : 1,
                                cursor: audioCount <= 0 ? "not-allowed" : "pointer"
                              }}
                              aria-disabled={audioCount <= 0}
                              title={audioCount <= 0 ? "Audio not available" : ""}
                            >
                              <i className="fas fa-headphones me-1"></i>
                              <span data-translate data-original="Listen">Listen</span>
                            </Link> */}

                            {/* Recorded Video */}

                            {/* <a href={`/skills/preview/listen/${id}`} className="btn btn-custom">
                                <i className="fas fa-headphones"></i> Listen
                              </a> */}
                            {/* <button
                              onClick={() => {
                                if (videoCount > 0) {
                                  navigate('/skills/video/read/list', { state: { id } });
                                }
                              }}
                              disabled={videoCount <= 0}
                              className="btn btn-custom"
                            >
                              <i className="fas fa-play me-1"></i>
                              <span data-translate data-original="Recorded video">Recorded video</span>
                            </button> */}


                            {pdfCount > 0 ? (
                                <button
                                  className="btn btn-custom"
                                  onClick={() => {
                                    const { isStudentEnrolled, isCourseCompleted, activeEnrollment, enrolledCourseDetails } = skillDetailList?.skill || {};

                                    // Scenario 1: Not enrolled - show enroll modal
                                    if (!isStudentEnrolled && !activeEnrollment) {
                                      setShowEnrollModal(true);
                                    }
                                    // Scenario 3: Currently enrolled in THIS course and not completed - continue learning
                                    else if (isStudentEnrolled && !isCourseCompleted && enrolledCourseDetails?.skillId?._id?.toString() === id) {
                                      navigate(`/skills/preview/read/modal/${id}`);
                                    }
                                    // Scenario 4: Completed this course - allow access to review content
                                    else if (isStudentEnrolled && isCourseCompleted && enrolledCourseDetails?.skillId?._id?.toString() === id) {
                                      navigate(`/skills/preview/read/modal/${id}`);
                                    }
                                    // Scenario 2 & 5: Has different active course - do nothing or show message
                                    else if (activeEnrollment && activeEnrollment.skillId._id.toString() !== id) {
                                      // Optional: Show toast/alert about active course
                                      console.log(`Please complete "${activeEnrollment.skillId.topic_title}" first`);
                                    }
                                  }}
                                  // Disable button only when has different active course AND this course is not completed
                                  disabled={(() => {
                                    const { isStudentEnrolled, isCourseCompleted, activeEnrollment } = skillDetailList?.skill || {};

                                    // Only disable if has different active course AND this course is not completed
                                    return activeEnrollment &&
                                      activeEnrollment.skillId._id.toString() !== id &&
                                      !(isStudentEnrolled && isCourseCompleted);
                                  })()}
                                >
                                  <i className="fas fa-book-open"></i>{" "}
                                  {(() => {
                                    const { isStudentEnrolled, isCourseCompleted, activeEnrollment, enrolledCourseDetails } = skillDetailList?.skill || {};

                                    // Scenario 4: This course is completed - always allow access
                                    if (isStudentEnrolled && isCourseCompleted && enrolledCourseDetails?.skillId?._id?.toString() === id) {
                                      return <span>Review Course</span>;
                                    }

                                    // Scenario 3: Currently enrolled and active in THIS course
                                    if (isStudentEnrolled && !isCourseCompleted && enrolledCourseDetails?.skillId?._id?.toString() === id) {
                                      return <span>Continue Learning</span>;
                                    }

                                    // Scenario 2: Has different active course
                                    if (activeEnrollment && activeEnrollment.skillId._id.toString() !== id) {
                                      return <span>Active: {activeEnrollment.skillId.topic_title}</span>;
                                    }

                                    // Scenario 1: Not enrolled in any course
                                    if (!isStudentEnrolled && !activeEnrollment) {
                                      return <span>Enroll Course</span>;
                                    }

                                    // Default fallback
                                    return <span>Enroll Course</span>;
                                  })()}
                                </button>



                            ) : (
                              <button
                                className="btn btn-custom"
                                disabled
                                title="No PDF materials available"
                              >
                                <i className="fas fa-book-open"></i> Read
                              </button>
                            )}

                            <button
                              className="btn btn-custom"
                              onClick={() => {
                                if (skillDetailList?.skill?.courseDetails_pdfurl) {
                                  window.open(skillDetailList?.skill?.courseDetails_pdfurl, "_blank")

                                }
                                return
                              }}
                            >
                              <i className="fas fa-book-open"></i>{" "}
                              <span data-translate data-original="Course Content">
                                {skillDetailList?.skill?.courseDetails_pdfurl ? "Course Content" : "No course content available"}
                              </span>
                            </button>



                          </div>


                          <div className="mt-3 col-md-12">
                            {viewCertificate && (
                              <button
                                className="btn btn-custom col-7"
                                onClick={() => navigate(`/skills/preview/read/test/certificate/${id}`)}
                              >
                                📝View Your Certificate
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="row mt-5">
                        <div className="col-md-6">
                          <div className="course-card bg-light rounded-3 p-3">
                            <p className="fw-bold fs-5">
                              <span data-translate data-original="Objectives">
                                Objectives
                              </span>
                            </p>
                            <ul className="list-unstyled mt-2">
                              {skill.objectives &&
                                skill.objectives.map((objective, index) => {
                                  const originalObjective =
                                    skill.objectives_original?.[index]?.replace(
                                      /\[\s*|\s*\]/g,
                                      ""
                                    ) || "";

                                  // Clean up the objective text by removing brackets
                                  const cleanObjective = objective.replace(
                                    /\[\s*|\s*\]/g,
                                    ""
                                  );
                                  return (
                                    <li
                                      key={index}
                                      className="my-3"
                                      style={{ fontSize: "14px" }}
                                      data-translate
                                      data-original={originalObjective}
                                    >
                                      {cleanObjective}
                                    </li>
                                  );
                                })}
                            </ul>
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="p-3">
                            <p className="fw-bold fs-5">
                              <span
                                data-translate
                                data-original="Skills You Will Gain"
                              >
                                Skills You Will Gain
                              </span>
                            </p>
                            <div className="d-flex flex-wrap gap-3">
                              {skill.skills_gain &&
                                skill.skills_gain.map((skillItem, index) => {
                                  const originalItem =
                                    skill.skills_gain_original?.[index] || "";

                                  // Clean up the skill text by removing brackets
                                  const cleanSkill = skillItem.replace(
                                    /\[\s*|\s*\]/g,
                                    ""
                                  );
                                  console.log(skillItem);
                                  return (
                                    <span
                                      key={index}
                                      className="badge bg-light text-dark px-4 py-3"
                                      data-translate
                                      data-original={originalItem}
                                    >
                                      {cleanSkill}
                                    </span>
                                  );
                                })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                // PDF Viewer section
                <PdfViewerSection />
              )}
            </div>
          </div>
        </div>
      </div>


      {/* Enrollment Modal */}

      {showEnrollModal && (
        <EnrollConfirmModal
          showEnrollModal={showEnrollModal}
          setShowEnrollModal={setShowEnrollModal}
          courseId={id}
        />
      )}


      {/* End of enrollment Modal */}
      <style>
        {`
                .btn-custom {
                    background-color: #2c1f53;
                    color: #fff;
                    border-radius: 8px !important;
                    padding: 10px 52px !important;
                    font-size: 14px;
                }
                .btn-custom:hover {
                    background-color: #1d143a;
                    color: #fff;
                }
                .btn-custom:disabled {
                    background-color: #6c757d;
                    opacity: 0.65;
                    cursor: not-allowed;
                }
                `}
      </style>
    </>
  );
};

export default Self_Develop_Preview;