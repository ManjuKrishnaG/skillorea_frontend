import React, { useState, useEffect } from "react";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import {
  get_student_test_performance_details,
  get_student_test_response_details,
  setChapterId,
  setSubjectId,
  setTestId,
} from "../redux/student/testSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { FaFilter, FaSearch, FaSortAmountDown } from "react-icons/fa";
import { useAuth } from "../hooks/AuthContext.jsx";
import BoxLoader from "../components/Loader/BoxLoader.jsx";

// =====================
// Component
// =====================
const Recent_Activity = () => {
  // ---------------------
  // State
  // ---------------------
  const{user}=useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [testData, setTestData] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [translate, setTranslate] = useState(false);

  // ---------------------
  // Hooks
  // ---------------------
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext();
  const { langCode, langName, translations } = useSelector((state) => state.language);

  // ---------------------
  // Translation Setup
  // ---------------------
  useEffect(() => {
    document.querySelectorAll('[data-translate]').forEach(el => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const textArray = Array.from(document.querySelectorAll("[data-translate]")).map(el => ({
    original: el.getAttribute("data-original"),
    translated: el.getAttribute("data-original"),
  }));

  useEffect(() => {
    if (translations) {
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
  }, [translations]);

  

  // ---------------------
  // Fetch Test Data
  // ---------------------
  useEffect(() => {
    const fetchTestData = async () => {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("page", currentPage);
        formData.append("search", searchQuery);
        const response = await dispatch(get_student_test_response_details(formData));
        if (response?.payload?.statusCode === 201) {
          setTotalPages(response.payload.totalPages);
          setTestData(response.payload.data || []);
        } else {
          setTestData([]);
        }
      } catch (error) {
        setTestData([]);
      }
      setLoading(false);
    };
    fetchTestData();
  }, [dispatch, searchQuery, currentPage,user]);

  // ---------------------
  // Handlers
  // ---------------------
  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  // ---------------------
  // Render
  // ---------------------
  return (
    <>
      {/* Inactivity Modal */}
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

      <div className="dashboard">
        <Navbar toggleSidebar={() => setIsToggled(!isToggled)} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              {/* Header & Search/Filter/Sort */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-semibold mb-0">
                  <span data-translate data-original="Recent Activity">Recent Activity</span>
                  </h5>
                <div className="d-flex gap-2 align-items-center mt-3">
                  {/* Search Box */}
                  <div className="d-flex align-items-center px-2 rounded-4" style={{ backgroundColor: "#f1efff", height: "38px" }}>
                    <FaSearch className="me-2 text-muted" />
                    <input
                      type="search"
                      placeholder="Search"
                      className="form-control p-0 search-input-custom"
                      style={{ backgroundColor: "#f1efff", border: "none" }}
                      onChange={handleSearchChange}
                    />
                  </div>
                  {/* Filter Icon */}
                  {/* <div className="d-flex justify-content-center align-items-center rounded-4" style={{ backgroundColor: "#f1efff", width: "38px", height: "38px" }}>
                    <FaFilter className="text-primary" />
                  </div> */}
                  {/* Sort Icon */}
                  {/* <div className="d-flex justify-content-center align-items-center rounded-4" style={{ backgroundColor: "#f1efff", width: "38px", height: "38px" }}>
                    <FaSortAmountDown className="text-primary" />
                  </div> */}
                </div>
              </div>

              {/* Table */}
              <div className="card border-0 my-4">
                <div className=" mt-4">
                  <div className="table-responsive rounded-3" style={{ border: "1px solid rgb(70, 12, 169)" }}>
                    <table className="table mb-0 align-middle custom-table table-bordered">
                      <thead>
                        <tr>
                          <th className="text-center small fw-semibold"><span data-translate>S.no</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Date and Time</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Syllabus</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Chapter</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Total Assessments</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Completed</span></th>
                          <th className="text-center small fw-semibold"><span data-translate>Action</span></th>
                        </tr>
                      </thead>
                      <tbody>
                        {loading ? (
                          <tr>
                            <td colSpan="7" className="text-center">
                              <BoxLoader title={"Activities loading..."} />
                            </td>
                          </tr>
                        ) : testData.length > 0 ? (
                          testData.map((test, index) => {
                            const formattedUTC = new Date(test.submissionTime).toLocaleString("en-GB", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            });
                            return (
                              <tr key={test._id}>
                                <td className="text-center">{(currentPage - 1) * 10 + (index + 1)}</td>
                                <td className="text-center">{formattedUTC}</td>
                                <td className="text-start" style={{ fontSize: '13px' }}>
                                  <div className="d-flex align-items-center">
                                    {test.subjectId?.fileUploadImg && (
                                      <img
                                        src={test.subjectId.fileUploadImg}
                                        alt={test.subjectId?.title || "Subject"}
                                        className="rounded-circle me-2"
                                        width="30"
                                        height="30"
                                      />
                                    )}
                                    <span data-translate>{test.subjectId?.title || "N/A"}</span>
                                  </div>
                                </td>
                                <td className="text-center">{test.chapterId.chapterName}</td>
                                <td className="text-center">{test.results.length} Questions</td>
                                <td className="text-center text-success">{Math.floor(test.obtainedMarks)}/{Math.floor(test.totalMarks)}</td>
                                <td className="text-center d-flex justify-content-around">
                                  <button
                                    className="btn btn-custom"
                                    // style={{ background: "#170645" }}
                                    data-bs-toggle="modal"
                                    data-bs-target="#testModal"
                                    onClick={() => setSelectedTest(test)}
                                  >
                                    Preview
                                  </button>
                                  <button
                                    className="btn btn-custom-approve"
                                    onClick={() => {
                                      dispatch(setTestId(test.testId));
                                      dispatch(setChapterId(test.chapterId._id));
                                      dispatch(setSubjectId(test.subjectId._id));
                                      navigate("/academy/assessment-subject/assessment_detail", {
                                        state: {
                                          chapterId: test.chapterId._id,
                                          testId: test.testId,
                                          subjectId: test.subjectId._id,
                                        },
                                      });
                                    }}
                                  >
                                    Resume
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan="7" className="text-center"><span data-translate data-original="No Data Found">No Data Found</span></td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination - Only show if there's data */}
                  {!loading && testData.length > 0 && (
                    <div className="pagination mt-3 d-flex justify-content-end">
                      <button
                        className="btn btn-secondary btn-sm mx-1"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        <span data-translate data-original="Prev">
                        Prev
                        </span>
                      </button>
                      {/* First page */}
                      {currentPage > 1 && (
                        <>
                          <button
                            className="btn btn-sm mx-1"
                            style={{
                              background: "#FFFFFF",
                              color: "#000000",
                              fontSize: "14px",
                              border: "1px solid #170645",
                              padding: "6px 12px",
                              borderRadius: "6px",
                            }}
                            onClick={() => setCurrentPage(1)}
                          >
                            1
                          </button>
                          <span className="btn btn-sm mx-1" style={{ border: "none", cursor: "default" }}>...</span>
                        </>
                      )}
                      {/* Pages around current */}
                      {[...Array(totalPages)].map((_, i) => {
                        const page = i + 1;
                        if (page >= currentPage - 2 && page <= currentPage + 2) {
                          return (
                            <button
                              key={i}
                              className="btn btn-sm mx-1"
                              style={{
                                background: currentPage === page ? "#170645" : "#FFFFFF",
                                color: currentPage === page ? "#FFFFFF" : "#000000",
                                fontSize: "14px",
                                border: "1px solid #170645",
                                padding: "6px 12px",
                                borderRadius: "6px",
                                transition: "all 0.3s ease-in-out",
                                transform: currentPage === page ? "scale(1.1)" : "scale(1)",
                                boxShadow: currentPage === page ? "0px 4px 8px rgba(0, 0, 0, 0.2)" : "none",
                              }}
                              onClick={() => setCurrentPage(page)}
                            >
                              {page}
                            </button>
                          );
                        }
                        return null;
                      })}
                      {/* Last page */}
                      {currentPage < totalPages - 2 && (
                        <>
                          <span className="btn btn-sm mx-1" style={{ border: "none", cursor: "default" }}>...</span>
                          <button
                            className="btn btn-sm mx-1"
                            style={{
                              background: "#FFFFFF",
                              color: "#000000",
                              fontSize: "14px",
                              border: "1px solid #170645",
                              padding: "6px 12px",
                              borderRadius: "6px",
                            }}
                            onClick={() => setCurrentPage(totalPages)}
                          >
                            {totalPages}
                          </button>
                        </>
                      )}
                      <button
                        className="btn btn-secondary btn-sm mx-1"
                        disabled={currentPage === totalPages || totalPages <= 1}
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        <span data-translate data-original="Next">
                        Next
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Test Preview Modal */}
                  <div className="modal fade" id="testModal" tabIndex="-1" aria-hidden="true">
                    <div className="modal-dialog modal-xl">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title">Test Questions</h5>
                          {selectedTest?.rewardedTest && (
                            <>
                              <span className="badge bg-success ms-2">Rewarded</span>
                              <span className="badge bg-danger ms-2">{selectedTest?.obtainedRewardPoints} Points</span>
                            </>
                          )}
                          <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            onClick={() => setSelectedTest(null)}
                            style={{ marginRight: '0.5rem' }}
                          ></button>
                        </div>
                        <div className="modal-body">
                          {selectedTest && (
                            <table className="table table-bordered" style={{ tableLayout: "fixed", width: "100%" }}>
                              <thead>
                                <tr>
                                  <th className="text-center" style={{ width: "10%" }}>S. No</th>
                                  <th className="text-center" style={{ width: "20%" }}>Questions</th>
                                  <th className="text-center" style={{ width: "30%" }}>Correct Answers</th>
                                  <th className="text-center" style={{ width: "20%" }}>User Answers</th>
                                  <th className="text-center" style={{ width: "10%" }}>Obtained Marks</th>
                                  <th className="text-center" style={{ width: "10%" }}>Total Marks</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedTest.results.map((question, idx) => (
                                  <tr key={question._id}>
                                    <td className="text-center">{idx + 1}</td>
                                    <td className="text-break">{question.question}</td>
                                    <td className="text-center text-break">{question.correctAnswer}</td>
                                    <td className="text-center text-break">{question.userAnswer || "No Answer"}</td>
                                    <td className="text-center" style={{ color: question.obtainedMarks === question.mark ? "green" : "red" }}>
                                      {question.obtainedMarks.toString().length === 1 ? `0${question.obtainedMarks}` : question.obtainedMarks}
                                    </td>
                                    <td className="text-center">
                                      {question.mark.toString().length === 1 ? `0${question.mark}` : question.mark}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                        </div>
                        <div className="modal-footer d-flex justify-content-between">
                          <button
                            className="btn border border-danger text-danger"
                            style={{ padding: '10px 10px !important', fontSize: '14px' }}
                            data-bs-dismiss="modal"
                            onClick={() => setSelectedTest(null)}
                          >
                            Close
                          </button>
                          <button
                            className="btn text-dark"
                            style={{ padding: '10px 10px !important', fontSize: '14px', border: "1px solid #170645" }}
                          >
                            Total Marks : {Math.floor(selectedTest?.obtainedMarks)}/{Math.floor(selectedTest?.totalMarks)}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* End Modal */}
                </div>
              </div>
              {/* End Table Card */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Recent_Activity;