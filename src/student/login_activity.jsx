import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import "../styles/dashboard.css";

import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../hooks/AuthContext.jsx";
import { listLoginActivity } from "../redux/student/loginActivitySlice.js";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserActivity } from "../redux/student/userActivity.js";
import Pagination from "../super_admin_dashboard/student/Pagination.jsx";
import { t } from "i18next";
import { FiFilter } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { BiTime } from "react-icons/bi";
import { BsCalendar3 } from "react-icons/bs";

const Login_Activity = () => {
  const { translations } = useSelector((state) => state.language);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [monthwise, setMonthwise] = useState([]);
  const [timeframe, setTimeframe] = useState("all");
  const total_reward_point = "total_reward_point";
  const [inputValue, setInputValue] = useState(
    localStorage.getItem(total_reward_point) || "0"
  );
  const { showActivityModal, countdown, closeActivityModal } =
    useUserActivityContext();

  const {
    sessions,
    totalPages,
    loading: activityLoading,
    error: activityError,
  } = useSelector((state) => state.userActivity);

  const {
    data: loginActivities,
    loading: loginLoading,
    error: loginError,
  } = useSelector((state) => state.loginActivities);

  // State for filters
  const [showModal, setShowModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  
  const filterOptions = [
    { value: "all", label: "All" },
    { value: "today", label: "Today" },
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "year", label: "This Year" },
    { value: "custom", label: "Custom Range" }
  ];

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // 🔁 Convert UTC time (e.g., "15:00:00") to IST time
  const convertToIST = (utcTime) => {
    if (!utcTime) return "--";
    const utcDate = new Date(`1970-01-01T${utcTime}Z`);
    return utcDate.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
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

  // Fixed: Fetch data with proper filter parameters
  const fetchLoginActivities = async () => {
    setLoading(true);
    setError(null);
    try {
      // Prepare filter parameters based on selected timeframe
      let filterParams = {
        page: currentPage,
        timeframe: timeframe,
        limit: itemsPerPage
      };

      // Add date parameters only for custom timeframe
      if (timeframe === "custom" && startDate && endDate) {
        filterParams.startDate = startDate;
        filterParams.endDate = endDate;
      }

      console.log("Fetching with params:", filterParams); // Debug log

      const response = await dispatch(fetchUserActivity(filterParams));

      if (fetchUserActivity.rejected.match(response)) {
        setError(response.payload?.message || "Failed to fetch login activities");
      }
    } catch (err) {
      setError(err.message || "Failed to fetch login activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchLoginActivities();
    }
  }, [currentPage, timeframe, startDate, endDate, user]); // Added startDate and endDate dependencies

  // Handle filter selection
  const handleFilterSelect = (option) => {
    console.log("Selected filter:", option); // Debug log
    
    if (option === "custom") {
      setShowModal(true);
      setSelectedFilter(option);
      setShowDropdown(false);
      // Don't set timeframe yet - wait for date selection
    } else {
      // Reset dates for non-custom filters
      setStartDate("");
      setEndDate("");
      setCurrentPage(1);
      setSelectedFilter(option);
      setShowDropdown(false);
      setTimeframe(option);
      // fetchLoginActivities will be triggered by useEffect
    }
  };

  // Handle custom date search
  const handleSearch = () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates");
      return;
    }

    // Validate date range
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) {
      alert("Start date cannot be after end date");
      return;
    }

    setCurrentPage(1);
    setSelectedFilter("custom");
    setTimeframe("custom");
    setShowModal(false);
    // fetchLoginActivities will be triggered by useEffect
  };

  // Handle cancel for custom date selection
  const handleCancelCustom = () => {
    setStartDate("");
    setEndDate("");
    setSelectedFilter("all");
    setTimeframe("all");
    setShowModal(false);
    setShowDropdown(false);
    setCurrentPage(1);
  };

  // Get current filter display text
  const getFilterDisplayText = () => {
    const filter = filterOptions.find(f => f.value === selectedFilter);
    return filter ? filter.label : "Filter";
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  // Pagination functions (keep your existing pagination code)
  const handleNextPage = () => {
    if (currentPage < totalPages && !loading) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1 && !loading) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (
      pageNumber >= 1 &&
      pageNumber <= totalPages &&
      pageNumber !== currentPage &&
      !loading
    ) {
      setCurrentPage(pageNumber);
    }
  };

  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const renderPagination = () => {
    if (!totalPages || totalPages < 1) {
      return null;
    }

    return (
      <div className="pagination mt-3 d-flex justify-content-end align-items-center">
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage === 1 || loading}
          onClick={handlePreviousPage}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span>{t("loginactivity.prev")}</span>
        </button>

        {generatePageNumbers().map((num, index) => {
          if (num === "ellipsis") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="mx-1"
                style={{
                  fontSize: "14px",
                  padding: "6px 12px",
                  color: "#666",
                }}
              >
                ...
              </span>
            );
          }

          return (
            <button
              key={num}
              className="btn btn-sm mx-1"
              onClick={() => handlePageChange(num)}
              disabled={loading}
              style={{
                background: num === currentPage ? "#170645" : "#FFFFFF",
                color: num === currentPage ? "#FFFFFF" : "#000000",
                fontSize: "14px",
                border: "1px solid #170645",
                padding: "6px 12px",
                borderRadius: "6px",
                transition: "all 0.3s ease-in-out",
                transform: num === currentPage ? "scale(1.1)" : "scale(1)",
                boxShadow:
                  num === currentPage
                    ? "0px 4px 8px rgba(0, 0, 0, 0.2)"
                    : "none",
              }}
            >
              {num}
            </button>
          );
        })}

        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage >= totalPages || loading}
          onClick={handleNextPage}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span>{t("loginactivity.next")}</span>
        </button>
      </div>
    );
  };

  useEffect(() => {
    if (sessions?.aggregatedTotals?.monthWise) {
      const monthData = Object.entries(sessions.aggregatedTotals.monthWise).map(
        ([month, data]) => ({
          month,
          ...data
        })
      );
      setMonthwise(monthData[0]?.readableFormat || []);
    } else {
      setMonthwise([]);
    }
  }, [sessions]);

  return (
    <>
      <Modal
        show={showActivityModal}
        onHide={closeActivityModal}
        backdrop="static"
        centered
      >
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in{" "}
          <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>

      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <h6 className="my-3 fw-semibold">
                <span>
                  Login Activity{" "}
                  {/* <span
                    className="text-warning"
                    style={{ backgroundColor: "transparent" }}
                  >
                    (This Month : {monthwise ? monthwise : "0h 0m"})
                  </span> */}
                </span>
              </h6>
              
              <div className="d-flex justify-content-between align-items-center">
                {/* Reward Points Card */}
                <div className="row mb-4">
                  <div className="col-12">
                    <div
                      className="card shadow-sm"
                      style={{
                        border: "2px solid #070759",
                        borderRadius: "15px",
                        backgroundColor: "#f2f3ff",
                        width: "370px",
                      }}
                    >
                      <div className="card-body p-0">
                        <div className="row g-0">
                          <div className="col-6 border-end">
                            <div className="p-3 text-center">
                              <div className="d-flex align-items-center justify-content-center mb-2">
                                <BiTime
                                  size={24}
                                  className="text-secondary me-2"
                                />
                                <span
                                  className="text-secondary"
                                  style={{ fontSize: "14px" }}
                                >
                                  Total Login hours
                                </span>
                              </div>
                              <h5
                                className="fw-bold mb-0 mt-3"
                                style={{ fontSize: "24px", color: "#1a1a2e" }}
                              >
                                {sessions?.aggregatedTotals?.filteredTotal?.readableFormat ?? "0h 0m"}
                              </h5>
                            </div>
                          </div>

                          <div className="col-6">
                            <div className="p-3 text-center">
                              <div className="d-flex align-items-center justify-content-center mb-2">
                                <BsCalendar3
                                  size={20}
                                  className="text-secondary me-2"
                                />
                                <span
                                  className="text-secondary"
                                  style={{ fontSize: "14px" }}
                                >
                                  Total Days
                                </span>
                              </div>
                              <h5
                                className="fw-bold mb-0 mt-3"
                                style={{ fontSize: "24px", color: "#1a1a2e" }}
                              >
                                {sessions?.aggregatedTotals?.filteredTotal?.workingDays
                                  ? `${sessions.aggregatedTotals.filteredTotal.workingDays} ${sessions.aggregatedTotals.filteredTotal.workingDays === 1 ? "day" : "days"
                                  }`
                                  : "0 days"}
                              </h5>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Search and Filter Section */}
                <div className="row">
                  <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center">
                      <div
                        className="dropdown ms-3 z-0"
                        style={{ position: "relative" }}
                      >
                        <button
                          className="btn btn-custom"
                          onClick={() => setShowDropdown(!showDropdown)}
                          style={{ border: "1px solid #ddd" }}
                        >
                          <FiFilter /> {getFilterDisplayText()}
                        </button>

                        {showDropdown && (
                          <div
                            className="card position-absolute shadow"
                            style={{
                              right: 0,
                              top: "100%",
                              marginTop: "5px",
                              minWidth: "150px",
                              zIndex: 1000,
                            }}
                          >
                            <ul className="list-group list-group-flush p-0">
                              {filterOptions.map((option) => (
                                <li
                                  key={option.value}
                                  className="list-group-item list-group-item-action small fw-semibold"
                                  style={{
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedFilter === option.value
                                        ? "#f0f0f0"
                                        : "white",
                                  }}
                                  onClick={() => handleFilterSelect(option.value)}
                                >
                                  <div className="d-flex justify-content-between align-items-center">
                                    <span>{option.label}</span>
                                    {selectedFilter === option.value && (
                                      <span>✓</span>
                                    )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom Date Modal */}
                {showModal && (
                  <>
                    <div
                      className="modal-backdrop fade show"
                      onClick={() => setShowModal(false)}
                    />
                    <div
                      className="modal fade show d-block"
                      tabIndex="-1"
                      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    >
                      <div className="modal-dialog modal-dialog-centered">
                        <div
                          className="modal-content"
                          style={{ borderRadius: "15px" }}
                        >
                          <div className="modal-header">
                            <h5 className="modal-title">Select Date Range</h5>
                          </div>
                          <div className="modal-body p-4">
                            <p className="text-center text-muted mb-4">
                              Select a time period to view your Activity History
                            </p>

                            <div className="mb-3">
                              <label className="form-label">Start Date</label>
                              <input
                                type="date"
                                name="startDate"
                                className="form-control"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                style={{
                                  border: "1px solid #ccc",
                                  borderRadius: "8px",
                                  fontSize: "14px",
                                  padding: "8px 10px",
                                  width: "100%",
                                  cursor: "pointer",
                                }}
                              />
                            </div>

                            <div className="mb-4">
                              <label className="form-label">End Date</label>
                              <input
                                type="date"
                                name="endDate"
                                className="form-control"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                style={{
                                  border: "1px solid #ccc",
                                  borderRadius: "8px",
                                  fontSize: "14px",
                                  padding: "8px 10px",
                                  width: "100%",
                                  cursor: "pointer",
                                }}
                              />
                            </div>
                            
                            {startDate && endDate && (
                              <div className="mb-3 p-2 bg-light rounded">
                                <small className="text-muted">
                                  Selected Range: {formatDateForDisplay(startDate)} to {formatDateForDisplay(endDate)}
                                </small>
                              </div>
                            )}
                            
                            <div className="d-flex justify-content-between">
                              <button
                                className="btn btn-custom text-white"
                                onClick={handleSearch}
                                disabled={!startDate || !endDate}
                                style={{
                                  backgroundColor: '#070759',
                                  border: '1px solid #070759'
                                }}
                              >
                                Search
                              </button>
                              <button
                                style={{
                                  border: '1px solid #070759',
                                  backgroundColor: 'white',
                                  color: '#070759',
                                  fontWeight: '500',
                                  fontSize: '14px',
                                  padding: '8px 16px',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                }}
                                onClick={handleCancelCustom}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Display current filter info */}
              {/* {(selectedFilter !== "all" || startDate || endDate) && (
                <div className="alert alert-info mt-3" role="alert">
                  <small>
                    <strong>Current Filter:</strong> 
                    {selectedFilter !== "all" && ` ${getFilterDisplayText()}`}
                    {startDate && endDate && ` (${formatDateForDisplay(startDate)} to ${formatDateForDisplay(endDate)})`}
                    <button 
                      className="btn btn-sm btn-outline-secondary ms-2"
                      onClick={() => {
                        setSelectedFilter("all");
                        setTimeframe("all");
                        setStartDate("");
                        setEndDate("");
                        setCurrentPage(1);
                      }}
                    >
                      Clear Filter
                    </button>
                  </small>
                </div>
              )} */}

              <div
                className="card border-0 mb-4 rounded-3"
                style={{ zIndex: "-5" }}
              >
                <div
                  className="tab-pane fade active show rounded-2"
                  id="nav-home"
                  role="tabpanel"
                >
                  <div
                    className="table-responsive rounded-3"
                    style={{ border: "1px solid rgb(70, 12, 169)" }}
                  >
                    <table className="table mb-0 align-middle custom-table table-bordered">
                      <thead>
                        <tr>
                          <th className="text-center">S.No</th>
                          <th className="text-center">Date</th>
                          <th className="text-center">Starting Time</th>
                          <th className="text-center">Ending Time</th>
                          <th className="text-center">Total Hours</th>
                        </tr>
                      </thead>
                      <tbody>
                        {loading || activityLoading ? (
                          <tr>
                            <td className="text-center" colSpan="5">
                              Loading activities...
                            </td>
                          </tr>
                        ) : error || activityError ? (
                          <tr>
                            <td className="text-center" colSpan="5">
                              {error || activityError}
                            </td>
                          </tr>
                        ) : sessions?.result?.length > 0 ? (
                          sessions?.result?.map((activity, index) => (
                            <tr
                              key={`${activity.date}-${activity.startTime}-${index}`}
                            >
                              <td className="text-center">
                                {(currentPage - 1) * itemsPerPage + index + 1}
                              </td>
                              <td className="text-center">{activity?.date}</td>
                              <td className="text-center">
                                {activity?.startTime
                                  ? convertToIST(activity.startTime)
                                  : "--"}
                              </td>
                              <td className="text-center">
                                {activity?.endTime
                                  ? convertToIST(activity.endTime)
                                  : "--"}
                              </td>
                              <td className="text-center">
                                {activity?.duration || "--"}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td className="text-center" colSpan="5">
                              No activities found for the selected filter.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-end mt-4">
                {renderPagination()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login_Activity;