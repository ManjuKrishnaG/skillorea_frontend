
import React, { useState, useEffect } from "react";
import { Form, Button, Table, Modal, Spinner } from "react-bootstrap";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar";
import "../../../styles/dashboard.css";
import { FaEye, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { yoga_get_all_test_result_details, deleteYogaTestResultDetailsThunk,getYogaTestDetailsCount } from "../../../redux/super_admin/skill_developmentSlice";
import Pagination from "../../../components/pagination";
import { useDebounce } from "../../../hooks/useDebounce.js";
import { toastSuccess, toastError } from "../../../utils/toastUtils";

const Yoga_history = () => {
  const dispatch = useDispatch();
  const [showView, setShowView] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isToggled, setIsToggled] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 500);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const handleViewClose = () => setShowView(false);
  const handleViewShow = (row) => {
    setSelectedRow(row);
    setShowView(true);
  };

  const handleDeleteClose = () => setShowDelete(false);
  const handleDeleteShow = (row) => {
    setSelectedRow(row);
    setShowDelete(true);
  };

  const {
    yogaTestResultCountData,
    yogaTestResultData,
    totalPages,
    loading,
    error,
    deleteLoading,
  } = useSelector((state) => state.skills);

  useEffect(() => {
    dispatch(yoga_get_all_test_result_details({ page: currentPage, limit, search: debouncedSearch }));
  }, [dispatch, currentPage, limit, debouncedSearch]);

  const fetch_yoga_test_count_list = async () => {
      try {
        await dispatch(getYogaTestDetailsCount());
      } catch (err) {
        console.error("Error fetching wellness", err);
      }
    };
  
    useEffect(() => {
      fetch_yoga_test_count_list();
    }, []);
// console.log(yogaTestResultCountData,"yogaTestResultCountData>>>>>>>");

  // Calculate statistics from the data
  const calculateStats = () => {
    if (!yogaTestResultData || yogaTestResultData.length === 0) {
      return {
        totalCount: 0,
        todayCount: 0,
        monthlyCount: 0,
        yearlyCount: 0
      };
    }

    const today = new Date().toLocaleDateString('en-GB');
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    let todayCount = 0;
    let monthlyCount = 0;
    let yearlyCount = 0;

    yogaTestResultData.forEach(test => {
      const testDate = test.testTakenDate;

      // Count tests taken today
      if (testDate === today) {
        todayCount++;
      }

      // Parse date to check month and year
      const [day, month, year] = testDate.split('/').map(Number);

      // Count tests taken this month
      if (month === currentMonth + 1 && year === currentYear) {
        monthlyCount++;
      }

      // Count tests taken this year
      if (year === currentYear) {
        yearlyCount++;
      }
    });

    return {
      totalCount: yogaTestResultData.length,
      todayCount,
      monthlyCount,
      yearlyCount
    };
  };

  const stats = calculateStats();

  // Format date to a more readable format
  const formatDate = (dateString) => {
    const [day, month, year] = dateString.split('/');
    return `${day}/${month}/${year}`;
  };


  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
  };
  const confirmDelete = async () => {
    if (!selectedRow) return;

    try {
      const result = await dispatch(deleteYogaTestResultDetailsThunk(selectedRow.yogaTestId)).unwrap();

      if (result.statusCode === 201) {
        toastSuccess(result.message || "Yoga test result detail deleted successfully");

        // Close the modal
        setShowDelete(false);

        // Refresh the list
        dispatch(yoga_get_all_test_result_details({
          page: currentPage,
          limit: 10,
          search: debouncedSearch
        }));
      } else {
        toastError(result.message || "Failed to delete oga test result detail");
      }
    } catch (error) {
      toastError(error.message || "Something went wrong while deleting");
    } finally {
      setShowDelete(null);
    }
  };
const closeDeleteModal = () => {
    setShowDelete(false);
    setSelectedRow(null);
  };

  
  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-semibold">Student Yoga History</h5>
            </div>

            {/* Top Cards */}
            <div className="row g-4 py-3 mb-4">
              {/* Total Count */}
              <div className="col-md-3">
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#f7e2e7",
                      }}
                    >
                      <img
                        src="/icon/time.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="text-capitalize fw-bold small ms-3 mb-0">
                      Total count
                    </h5>
                  </div>
                  <h3 className="fw-bold">{yogaTestResultCountData.totalCount}</h3>
                  
                </div>
              </div>

              {/* Today's Count */}
              <div className="col-md-3">
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#e6eafd",
                      }}
                    >
                      <img
                        src="/icon/progress.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="text-capitalize fw-bold small ms-3 mb-0">
                      Today's count
                    </h5>
                  </div>
                  <h3 className="fw-bold">{yogaTestResultCountData.todayCount}</h3>
                  
                </div>
              </div>

              {/* Monthly Count */}
              <div className="col-md-3">
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#f9f3e6",
                      }}
                    >
                      <img
                        src="/icon/assessment.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="text-capitalize fw-bold small ms-3 mb-0">
                      monthly count
                    </h5>
                  </div>
                  <h3 className="fw-bold">{yogaTestResultCountData.currentMonthCount}</h3>
                  
                </div>
              </div>

              {/* Yearly Count */}
              <div className="col-md-3">
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#e1f0ed",
                      }}
                    >
                      <img
                        src="/icon/point.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="text-capitalize fw-bold small ms-3 mb-0">
                      yearly count
                    </h5>
                  </div>
                  <h3 className="fw-bold">{yogaTestResultCountData.currentYearCount}</h3>
                </div>
              </div>
            </div>

            <div>
              {/* Header Row */}
              <div
                className="d-flex justify-content-between align-items-center rounded-top px-3 py-2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(23, 6, 69, 1) 0%, rgba(9, 9, 121, 1) 71%)",
                }}
              >
                <h6 className="text-white mb-0">Student Yoga Test Details</h6>
                <div className="d-flex">
                  <Form.Control
                    value={searchTerm}
                    onChange={handleSearchInputChange}
                    type="text"
                    placeholder="Search"
                    className="search-input me-0"
                  />
                </div>
              </div>

              {/* Table */}
              <div
                className="table-responsive overflow-hidden rounded-bottom-4"
                style={{ background: "#f7f7fb" }}
              >
                {loading ? (
                  <div className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="mt-2">Loading yoga test data...</p>
                  </div>
                ) : error ? (
                  <div className="text-center py-5 text-danger">
                    Error loading data: {error}
                  </div>
                ) : (
                  <>
                    <Table
                      responsive
                      className="custom-table mb-0 rounded-bottom table table-striped"
                    >
                      <thead
                        className="small rounded-0"
                        style={{
                          background: "linear-gradient(90deg, #e7e8f9, #f1f2fb)",
                          color: "#333",
                        }}
                      >
                        <tr>
                          <th className="px-4">S.No</th>
                          <th className="px-4">Student Name</th>
                          <th className="px-4">Test Date</th>
                          <th className="px-4">Video Title</th>
                          <th className="px-4">Marks</th>
                          <th className="px-4">Completion</th>
                          <th className="px-4">Reward</th>
                          <th className="px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {yogaTestResultData && yogaTestResultData.length > 0 ? (
                          yogaTestResultData.map((row, index) => (
                            <tr key={row.yogaTestId}>
                              <td className="px-4">{(currentPage - 1) * limit + index + 1}</td>
                              <td className="px-4">
                                {row.student_data.student_first_name || "N/A"} {row.student_data.student_last_name || ""}
                              </td>
                              <td className="px-4">{formatDate(row.testTakenDate)}</td>
                              <td className="px-4">{row.yoga_video_data.videoTitle || "N/A"}</td>
                              <td className="px-4">{row.obtainedMarks}/{row.totalMarks}</td>
                              <td className="px-4">
                                <span className={`badge ${row.isCompleted ? 'bg-success' : 'bg-warning'}`}>
                                  {row.isCompleted ? 'Completed' : 'Incomplete'}
                                </span>
                              </td>
                              <td className="px-4">{row.yogaReward} points</td>
                              <td className="action-buttons">
                                {/* View Button */}
                                <Button
                                  className="btn btn-primary btn-sm me-1"
                                  onClick={() => handleViewShow(row)}
                                >
                                  <FaEye />
                                </Button>

                                {/* Delete Button */}
                                <Button
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteShow(row)}
                                >
                                  <FaTrash />
                                </Button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="8" className="text-center py-4">
                              No yoga test results found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </Table>

                  </>
                )}

                <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />


              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ CSS Styles */}
      <style>{`
        .custom-table {
          border: 1px solid #e6e6e6 !important;
          border-radius: 0px !important;
          overflow: hidden !important;
        }
        .search-input {
          max-width: 250px;
        }
        .custom-table th, 
        .custom-table td {
          vertical-align: middle;
        }
        .action-buttons button {
          margin-right: 5px;
        }
        .pagination-section {
          text-align: right;
          margin-top: 10px;
        }
        .badge-status {
          display: inline-block;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 600;
          border-radius: 12px;
          text-align: center;
          min-width: 80px;
        }
        .badge-status.accepted {
          background-color: #d1fae5;
          color: #065f46;
          border: 1px solid #10b981;
        }
        .badge-status.pending {
          background-color: #fef3c7;
          color: #92400e;
          border: 1px solid #f59e0b;
        }
        .action-buttons .action-btn {
          font-size: 13px;
          border-radius: 6px;
          border: 1px solid transparent;
          transition: all 0.2s ease-in-out;
        }
        .action-buttons .view-btn {
          background-color: #ffecb3;
          border-color: #cc8400;
          color: #b36b00;
        }
        .action-buttons .view-btn:hover {
          background-color: #F4A100;
          color: #fff;
        }
        .action-buttons .delete-btn {
          background-color: #ffd6d6;
          border-color: #cc0000;
          color: #b30000;
        }
        .action-buttons .delete-btn:hover {
          background-color: #E51414;
          color: #fff;
        }
      `}</style>

      {/* View Modal */}
      <Modal show={showView} onHide={handleViewClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Yoga Test Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRow ? (
            <div className="row">
              <div className="col-md-6">
                <h6 className="fw-bold">Test Information</h6>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Test ID</div>
                  <div className="col-7 small">{selectedRow.yogaTestId}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Test Date</div>
                  <div className="col-7 small">{formatDate(selectedRow.testTakenDate)}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Marks</div>
                  <div className="col-7 small">{selectedRow.obtainedMarks}/{selectedRow.totalMarks}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Completion</div>
                  <div className="col-7 small">
                    <span className={`badge ${selectedRow.isCompleted ? 'bg-success' : 'bg-warning'}`}>
                      {selectedRow.isCompleted ? 'Completed' : 'Incomplete'} ({selectedRow.completedPercentage}%)
                    </span>
                  </div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Reward Points</div>
                  <div className="col-7 small">{selectedRow.yogaReward}</div>
                </div>

                <h6 className="fw-bold mt-3">Video Information</h6>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Video Title</div>
                  <div className="col-7 small">{selectedRow.yoga_video_data.videoTitle || "N/A"}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Duration</div>
                  <div className="col-7 small">{selectedRow.yoga_video_data.videoDuration || "N/A"}</div>
                </div>
              </div>

              <div className="col-md-6">
                <h6 className="fw-bold">Student Information</h6>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Name</div>
                  <div className="col-7 small">
                    {selectedRow.student_data.student_first_name || "N/A"} {selectedRow.student_data.student_last_name || ""}
                  </div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Roll No</div>
                  <div className="col-7 small">{selectedRow.student_data.skillorea_rollno || "N/A"}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Grade</div>
                  <div className="col-7 small">{selectedRow.student_data.student_grade_name || "N/A"}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Board</div>
                  <div className="col-7 small">{selectedRow.student_data.student_board_name || "N/A"}</div>
                </div>
                <div className="row mb-2">
                  <div className="col-5 small fw-semibold">Mobile</div>
                  <div className="col-7 small">{selectedRow.student_data.student_mobile_number || "N/A"}</div>
                </div>

                {selectedRow.yoga_video_data.thumbnail && (
                  <>
                    <h6 className="fw-bold mt-3">Video Thumbnail</h6>
                    <div className="text-center">
                      <img
                        src={selectedRow.yoga_video_data.thumbnail}
                        alt="Video thumbnail"
                        className="img-fluid rounded"
                        style={{ maxHeight: '150px' }}
                      />
                    </div>
                  </>
                )}
              </div>

              {selectedRow.yoga_video_data.description && (
                <div className="col-12 mt-3">
                  <h6 className="fw-bold">Video Description</h6>
                  <p className="small">{selectedRow.yoga_video_data.description}</p>
                </div>
              )}
            </div>
          ) : (
            <p>No data available</p>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button onClick={handleViewClose} className="btn-custom-cancel">
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      {showDelete && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Delete Yoga Test Result Details</h5>
              </div>
              <div className="modal-body">
                <p className="text-center">Are you sure you want to delete?</p>
                <p className="text-center fw-bold">{selectedRow?.yoga_video_data?.videoTitle}</p>
                <div className="w-100 d-flex justify-content-center">
                  <div className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75" role="alert">
                    <p className="text-center text-muted mb-0 small">
                      <i className="fas fa-exclamation-triangle text-danger"
                        style={{ backgroundColor: "transparent" }}></i>{" "}
                      You cannot recover the data after deleting.
                    </p>
                  </div>
                </div>
              </div>

              <div className="modal-footer d-flex justify-content-center">

                <button
                  onClick={confirmDelete}
                  type="button"
                  className="btn btn-custom"
                  disabled={deleteLoading}
                >
                  {deleteLoading ? "Deleting..." : "Delete"}
                </button>
                <button
                  type="button"
                  className="btn border border-2"
                  data-bs-dismiss="modal"
                  onClick={closeDeleteModal}
                  disabled={deleteLoading}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Yoga_history;
