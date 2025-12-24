import React, { useState, useEffect } from "react";
import { parse, format } from "date-fns";
import Navbar from "../layouts/navbar.jsx";
import Sidebar from "../layouts/sidebar.jsx";
import { useNavigate } from "react-router-dom";
import { FaFilter, FaCalendarAlt } from "react-icons/fa";
import "../styles/dashboard.css";
import {
  get_student_test_performance_details,
  get_student_reward_point_details,
} from "../redux/student/testSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { changeLanguageAsync } from "../redux/student/languageSlice.js";
import { Button, Modal } from "react-bootstrap";
import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import { toastWarning } from "../utils/toastUtils.js";
import { get_rewardpoints } from "../redux/student/studentSlice.js";
import { Row, Col } from "react-bootstrap";
import { FaClipboardCheck, FaRunning, FaSpa, FaClock } from "react-icons/fa";
import Coin from "../assets/images/icons/coin.gif";
import People from "../assets/images/icons/people.gif";
import Rank from "../assets/images/icons/rank.gif";
import Report from "../assets/images/icons/report.gif";
import Run from "../assets/images/icons/run.gif";
import Time from "../assets/images/icons/time.gif";
import Yoga from "../assets/images/icons/yoga.gif";
import { useTranslation } from "react-i18next";
import { CiFilter } from "react-icons/ci";
import { IoSearch } from "react-icons/io5";

const Reward_Points = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [translate, setTranslate] = useState(false);
  const { langCode, langName, translations } = useSelector(
    (state) => state.language
  );

  const { rewardPointsData, rewardPointsLoading, rewardPointsError } =
    useSelector((state) => state.student);

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const [isToggled, setIsToggled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const [rewardPoint, setRewardPoint] = useState("000");
  const [totalRewardPoint, setTotalRewardPoints] = useState("000");
  const [timeframe, setTimeframe] = useState("all");

  const { showActivityModal, countdown, closeActivityModal } =
    useUserActivityContext();

  const now = new Date();
  const currentMonth = now.toLocaleString("default", { month: "long" });

  // Pagination state from API
  const [paginationInfo, setPaginationInfo] = useState({
    totalPages: 1,
    currentPage: 1,
    limit: 10,
    totalActivities: 0,
  });

  // Handle page change
  const handlePageChange = (pageNumber) => {
    if (
      pageNumber >= 1 &&
      pageNumber <= paginationInfo.totalPages &&
      pageNumber !== currentPage &&
      !loading
    ) {
      setCurrentPage(pageNumber);
    }
  };

  // Generate page numbers with smart pagination (show ellipsis for large page counts)
  const generatePageNumbers = () => {
    const { totalPages } = paginationInfo;
    const pages = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Smart pagination with ellipsis
      if (currentPage <= 4) {
        // Show first pages
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        // Show last pages
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show middle pages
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

  // Fetch reward points data
  const fetchRewardPointsData = async (page = 1) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("currentPage", page);
      formData.append("search", searchQuery);

      const response = await dispatch(
        get_student_reward_point_details(formData)
      );

      if (response?.payload?.statusCode === 201) {
        const data = response.payload.data;

        // Update pagination info from API response
        setPaginationInfo({
          totalPages: data.totalPages,
          currentPage: data.currentPage,
          limit: data.limit,
          totalActivities: data.totalActivities,
        });

        setTotalRewardPoints(data.totalRewardPoints || 0);

        // Set reward point if available
        if (data.currentMonthPoints) {
          setRewardPoint(data.currentMonthPoints);
          setInputValue(Math.floor(data.currentMonthPoints));
        }
      } else {
        console.error("Failed to fetch reward points:", response);
      }
    } catch (error) {
      console.error("Error fetching reward points:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch for general reward points
  useEffect(() => {
    dispatch(get_rewardpoints());
  }, [dispatch]);

  // Manual call function
  const handle_filter_reward_point = (option, clear) => {
    const data = {
      currentPage: currentPage,
      search: clear ? "" : searchQuery,
      timeframe: option,
      startDate: startDate,
      endDate: endDate
    };
    dispatch(get_rewardpoints(data));
  };

  const total_reward_point = "total_reward_point";
  const [inputValue, setInputValue] = useState(
    localStorage.getItem(total_reward_point)
  );

  const handleValueChange = (e) => {
    let value = e.target.value;
    if (!/^\d{0,9}$/.test(value)) {
      return;
    }
    let numValue = parseInt(value, 10);
    if (isNaN(numValue)) {
      setInputValue("");
      return;
    }
    if (numValue < 1) {
      numValue = 1;
    } else if (numValue > rewardPoint) {
      numValue = Math.floor(rewardPoint);
    }
    setInputValue(numValue);
  };

  const handleWithdraw = () => {
    if (inputValue < 1000) {
      toastWarning("Minimum value is 1000 for withdraw");
    }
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
              t.original.trim().toLowerCase() === originalText.toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations]);

  // Conditional rendering - only show pagination if totalPages > 1
  const renderPagination = () => {
    if (paginationInfo.totalPages < 1) {
      return null;
    }

    return (
      <div className="pagination mt-3 d-flex justify-content-end align-items-center">
        {/* Previous Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage === 1 || loading}
          onClick={() => handlePageChange(currentPage - 1)}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span data-translate>Prev</span>
        </button>

        {/* Page Numbers */}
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

        {/* Next Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage >= paginationInfo.totalPages || loading}
          onClick={() => handlePageChange(currentPage + 1)}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span data-translate>Next</span>
        </button>
      </div>
    );
  };

  const data = [
    {
      icon: Report,
      title: t("rewards.categories.testPerformance.title"),
      description: (
        <>
          {t("rewards.categories.testPerformance.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.testPerformance.highlightText")}
          </span>{" "}
          {t("rewards.categories.testPerformance.endText")}
        </>
      ),
    },
    {
      icon: Run,
      title: t("rewards.categories.wellnessSports.title"),
      description: (
        <>
          {t("rewards.categories.wellnessSports.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.wellnessSports.highlightText")}
          </span>
        </>
      ),
    },
    {
      icon: Yoga,
      title: t("rewards.categories.yoga.title"),
      description: (
        <>
          {t("rewards.categories.yoga.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.yoga.highlightText1")}
          </span>
          {t("rewards.categories.yoga.middleText")}{" "}
          <span className="highlight">
            {t("rewards.categories.yoga.highlightText2")}
          </span>
        </>
      ),
    },
    {
      icon: Time,
      title: t("rewards.categories.onTimeLogins.title"),
      description: (
        <>
          {t("rewards.categories.onTimeLogins.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.onTimeLogins.highlightText")}
          </span>
        </>
      ),
    },
    {
      icon: People,
      title: t("rewards.categories.skillDevelopment.title"),
      description: (
        <>
          {t("rewards.categories.skillDevelopment.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.skillDevelopment.highlightText")}
          </span>
        </>
      ),
    },
    {
      icon: Rank,
      title: t("rewards.categories.contentSharing.title"),
      description: (
        <>
          {t("rewards.categories.contentSharing.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.contentSharing.highlightText1")}
          </span>
          {t("rewards.categories.contentSharing.middleText")}{" "}
          <span className="highlight">
            {t("rewards.categories.contentSharing.highlightText2")}
          </span>
        </>
      ),
    },
    {
      icon: Coin,
      title: t("rewards.categories.revisionBonus.title"),
      description: (
        <>
          {t("rewards.categories.revisionBonus.baseText")}{" "}
          <span className="highlight">
            {t("rewards.categories.revisionBonus.highlightText")}
          </span>
          {t("rewards.categories.revisionBonus.endText")}
        </>
      ),
    },
  ];

  const [modalShow, setModalShow] = useState(false);
  
  function MyVerticallyCenteredModal(props) {
    return (
      <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Body>
          <div className="rewards-container my-2">
            <img
              src="../assets/images/logos/new_logo.png"
              alt=""
              className="logo mb-4"
            />
            <div className="custom-scroll-section">
              <p className="fw-bold fs-5 mb-1">{t("rewards.title")}</p>
              <p className="text-dark-50 small lh-lg mb-3">
                {t("rewards.subtitle")}
              </p>

              {data.map((item, idx) => (
                <Row key={idx} className="mb-4 align-items-start">
                  <Col xs={2} className="text-center">
                    <img
                      src={item.icon}
                      alt={item.title}
                      width={80}
                      height={80}
                    />
                  </Col>
                  <Col xs={10}>
                    <h6 className="title">{item.title}</h6>
                    <p className="desc lh-lg">{item.description}</p>
                  </Col>
                </Row>
              ))}

              <div className="d-flex justify-content-center">
                <Button
                  style={{
                    padding: "10px 0",
                    width: "250px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                  onClick={props.onHide}
                >
                  {t("rewards.closeButton")}
                </Button>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    );
  }

  const [active, setActive] = useState("Month");

  const handleClick = (view) => {
    setActive(view);
  };

  const [showModal, setShowModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const filterOptions = ["all", "today", "week", "month", "year", "custom"];

  const handleFilterSelect = (option) => {   
    if(option === "custom") {     
      setShowModal(true);
      setTimeframe(option);
      setSelectedFilter(option);        
      setShowDropdown(false);
    } else {        
      setTimeframe(option);
      setSelectedFilter(option);
      setStartDate("");
      setEndDate("");
      setCurrentPage(1);   
      setShowDropdown(false);    
      handle_filter_reward_point(option);       
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    handle_filter_reward_point("custom");
    setSelectedFilter("custom"); 
    setShowModal(false);
  };

  // Calculate display points based on filter
  const getDisplayPoints = () => {
    if (!rewardPointsData) return inputValue ? inputValue : "0";
    
    switch (selectedFilter) {
      case "today":
        return rewardPointsData.currentDayPoints || 0;
      case "week":
        // Calculate week points from activities if not available in API
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        if (rewardPointsData.activities) {
          const weekPoints = rewardPointsData.activities
            .filter(activity => {
              const activityDate = new Date(activity.date);
              return activityDate >= oneWeekAgo;
            })
            .reduce((sum, activity) => sum + (activity.points || 0), 0);
          return weekPoints;
        }
        return "Calculate from activities";
      case "month":
        return rewardPointsData.currentMonthPoints || 0;
      case "year":
        return rewardPointsData.currentYearPoints || 0;
      case "custom":
        return rewardPointsData.totalPointsFromActivities || 0;
      case "all":
      default:
        return rewardPointsData.totalRewardPoints || (inputValue ? inputValue : "0");
    }
  };

  // Get filter label
  const getFilterLabel = () => {
    switch (selectedFilter) {
      case "today": return "Today's Points:";
      case "week": return "This Week's Points:";
      case "month": return "This Month's Points:";
      case "year": return "This Year's Points:";
      case "custom": return "Selected Range Points:";
      // case "all": return `Your Highest reward point ${currentMonth}:`;
      default: return "Your reward point is:";
    }
  };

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
        <Navbar toggleSidebar={() => setIsToggled(!isToggled)} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
              <div className="d-flex justify-content-between mb-3">
                <span>
                  <h6 className="fw-semibold">
                    <span data-translate>Reward Points </span>
                  </h6>
                </span>
                <div className="d-flex">
                  <Button
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    className="me-3"
                    onClick={() => setModalShow(true)}
                  >
                    <span data-translate>Points Calculation</span>
                  </Button>

                  <MyVerticallyCenteredModal
                    show={modalShow}
                    onHide={() => setModalShow(false)}
                  />
                  <a
                    href="#"
                    className="btn px-4"
                    data-bs-toggle="modal"
                    data-bs-target="#rewardModal"
                    style={{
                      padding: "10px 20px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    <span data-translate>Enhance Cash</span>
                  </a>
                </div>
              </div>

              {/* Reward Points and Filter Section */}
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
                        maxWidth: "300px",
                      }}
                    >
                      <div className="card-body px-2 py-1">
                        <div className="d-flex align-items-center">
                          <span>
                            <img
                              src="../images/points_reward.png"
                              alt=""
                              style={{ width: "30px" }}
                            />
                          </span>
                          <span
                            className="ms-2 fw-semibold"
                            style={{ fontSize: "14px", color: "#666" }}
                          >
                            Your reward point is:
                          </span>
                        </div>
                        <h2
                          className="text-center m-0"
                          style={{
                            color: "#FFA500",
                            fontSize: "2.5rem",
                            fontWeight: "bold",
                          }}
                        >
                          {inputValue ? inputValue : "0"}
                        </h2>
                      </div>
                   
                    </div>
                    {/* {selectedFilter === "all" && (
                      <p
                        className="mt-3"
                        style={{ fontSize: "14px", color: "#666" }}
                      >
                        Your Highest reward point is:{" "}
                        <span style={{ color: "#FFA500", fontWeight: "bold" }}>
                          {inputValue ? inputValue : "0"}
                        </span>
                      </p>
                    )} */}
                  </div>
                </div>

                {/* Search and Filter Section */}
                <div className="row">
                  <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center">
                      <div
                        className="input-group"
                        style={{ maxWidth: "400px" }}
                      >
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search"
                          style={{
                            backgroundColor: "#fff",
                            border: "1px solid #ddd",
                          }}
                          value={searchQuery}
                          onChange={(e) => {
                            const value = e.target.value;
                            setSearchQuery(value);
                            if (value.trim() === "") {
                              handle_filter_reward_point("all", "clear");
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handle_filter_reward_point(timeframe);
                            }
                          }}
                        />
                        {searchQuery && (
                          <span
                            style={{
                              position: "absolute",
                              right: "46px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              cursor: "pointer",
                              color: "#888",
                            }}
                            onClick={() => {
                              setSearchQuery("");
                              handle_filter_reward_point("all", "clear");
                            }}
                          >
                            ✖
                          </span>
                        )}
                        <button
                          className="btn"
                          style={{ border: "1px solid #ddd", zIndex: "1" }}
                          type="button"
                          onClick={() => {
                            setCurrentPage(1);
                            handle_filter_reward_point(timeframe);
                          }}
                        >
                          <IoSearch style={{ fontSize: "18px" }} />
                        </button>
                      </div>

                      {/* Filter Dropdown */}
                      <div
                        className="dropdown ms-3 z-0"
                        style={{ position: "relative" }}
                      >
                        <button
                          className="btn btn-light"
                          onClick={() => setShowDropdown(!showDropdown)}
                          style={{ border: "1px solid #ddd" }}
                        >
                          <CiFilter />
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
                                  key={option}
                                  className="list-group-item list-group-item-action small fw-semibold"
                                  style={{
                                    cursor: "pointer",
                                    backgroundColor:
                                      selectedFilter === option
                                        ? "#f0f0f0"
                                        : "white",
                                  }}
                                  onClick={() => handleFilterSelect(option)}
                                >
                                  <div className="d-flex justify-content-between align-items-center">
                                    <span>
                                      {option ? option.charAt(0).toUpperCase() + option.slice(1) : ""}
                                    </span>
                                    {selectedFilter === option && (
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
                          <div className="modal-body p-4">
                            <p className="text-center text-muted mb-4">
                              Define a custom period for your search.
                            </p>

                            <div className="mb-3">
                              <div className="input-group">
                                <input
                                  type="date"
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
                            </div>

                            <div className="mb-4">
                              <div className="input-group">
                                <input
                                  type="date"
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
                            </div>
                            <div className="d-flex justify-content-between">
                              <button
                                className="btn btn-custom text-white"
                                onClick={handleSearch}
                                disabled={!startDate || !endDate}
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
                                onClick={() => {
                                  setCurrentPage(1);
                                  setStartDate("");
                                  setEndDate("");
                                  setTimeframe("all");
                                  setSelectedFilter("all");                          
                                  setShowDropdown(false);
                                  setShowModal(false)
                                  handle_filter_reward_point("all");
                                }}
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

              {/* Modal for Cash Enhancement */}
              <div
                className="modal fade"
                id="rewardModal"
                tabIndex="-1"
                aria-labelledby="rewardModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content rounded-4 border-0">
                    <div className="modal-body px-5 py-4">
                      <div className="text-end">
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        ></button>
                      </div>

                      <h5 className="text-center fw-bold mb-3 text-dark">
                        {t("withdraw.title")}
                      </h5>

                      <div className="text-center">
                        <p className="mb-1 text-dark fw-semibold small">
                          {t("withdraw.totalRewardPoints")}
                        </p>
                        <div
                          className="fs-3 fw-semibold text-warning d-flex justify-content-center align-items-center gap-2"
                          style={{ backgroundColor: "transparent" }}
                        >
                          <img
                            src="/images/coin-gif.gif"
                            alt="coin"
                            style={{ width: "30px" }}
                          />
                          {totalRewardPoint || 0}
                        </div>
                      </div>

                      <div
                        className="py-3 px-4 my-3 rounded-4"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(242, 243, 255, 1) 23%, rgba(255, 253, 243, 1) 62%)",
                          borderRadius: "12px",
                          border: "1px solid #f1efef",
                        }}
                      >
                        <div className="row align-items-center">
                          <div className="col-5">
                            <label
                              className="form-label fw-semibold mb-0"
                              style={{ fontSize: "14px", color: "#333" }}
                            >
                              {t("withdraw.enterRewardPoints")}
                            </label>
                          </div>
                          <div className="col-7 text-end">
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              style={{
                                borderRadius: "8px",
                                fontWeight: "500",
                                fontSize: "14px",
                                marginLeft: "auto",
                              }}
                              placeholder={t("withdraw.placeholder")}
                              value="1000"
                            />
                          </div>
                        </div>
                      </div>

                      <p className="text-muted small">
                        {t("withdraw.description")}
                      </p>

                      <div
                        className="badge py-2 px-3 mb-2 small fw-medium px-2 py-1 rounded-pill"
                        style={{
                          border: "2px solid #FFBF00",
                          backgroundColor: "#fff8ea",
                        }}
                      >
                        <span style={{ color: "#C19100" }}>
                          {t("withdraw.conversionRate")}
                        </span>
                      </div>

                      <p className="my-3 small">
                        {t("withdraw.youWillGet")}{" "}
                        <span className="fw-bold fs-6">
                          {t("withdraw.currency")}1000
                        </span>
                      </p>

                      <hr />

                      <p className="fw-semibold small">
                        {t("withdraw.savedAccount")}
                      </p>
                      <div className="form-check mb-3">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="savedAccount"
                          id="savedAccount1"
                          defaultChecked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="savedAccount1"
                        >
                          xxxx xxxx xxxx 1239
                        </label>
                      </div>

                      <p
                        className="small fw-semibold"
                        style={{ cursor: "pointer", color: "#170645" }}
                      >
                        {t("withdraw.addPaymentMethod")}
                      </p>

                      <div className="text-center mt-3">
                        <button
                          className="btn px-4 py-2 fw-semibold"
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
                        >
                          {t("withdraw.withdrawButton")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between">
                <span>
                  <p className="mt-3">
                    <span style={{ fontWeight: 600 }}>
                      <span data-translate>
                        {getFilterLabel()}
                      </span>
                    </span>{" "}
                    <span style={{ color: "#EE9C00" }} className="fw-semibold">
                      {getDisplayPoints()}
                    </span>
                  </p>
                </span>
              </div>

              {/* Table */}
              <div
                className="table-responsive rounded-3"
                style={{ border: "2px solid rgb(70, 12, 169)", zIndex: "-5" }}
              >
                <table
                  className="table align-middle text-center"
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                    borderCollapse: "separate",
                    borderSpacing: 0,
                    border: "1px solid #eee",
                  }}
                >
                  <thead style={{ background: "#f7f7ff" }}>
                    <tr>
                      <th className="text-secondary small" data-translate>
                        S.No
                      </th>
                      <th className="text-secondary small" data-translate>
                        Category
                      </th>
                      <th className="text-secondary small" data-translate>
                        Title
                      </th>
                      <th className="text-warning small" data-translate>
                        Reward Earns
                      </th>
                      <th className="text-secondary small" data-translate>
                        Date and Time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rewardPointsLoading ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4">
                          <div
                            className="spinner-border text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <div className="mt-2">
                            <span data-translate>Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : rewardPointsData?.activities?.length > 0 ? (
                      rewardPointsData.activities.map((data, index) => {
                        let parsedDate;
                        const knownFormats = [
                          "yyyy-MM-dd",
                          "dd-MM-yyyy",
                          "MM/dd/yyyy",
                          "dd/MM/yyyy",
                        ];

                        for (let formatString of knownFormats) {
                          try {
                            parsedDate = parse(
                              data.date,
                              formatString,
                              new Date()
                            );
                            if (!isNaN(parsedDate)) break;
                          } catch (error) {
                            // Continue to next format
                          }
                        }

                        if (!parsedDate || isNaN(parsedDate)) {
                          parsedDate = new Date(data.date);
                        }

                        const formattedDate = format(parsedDate, "dd-MM-yyyy");

                        // Calculate the actual row number considering pagination
                        const rowNumber =
                          (paginationInfo.currentPage - 1) *
                            paginationInfo.limit +
                          index +
                          1;

                        return (
                          <tr key={data._id}>
                            <td className="text-center">{rowNumber}</td>
                            <td>{data.activityName}</td>
                            <td className="text-center">{data.title}</td>
                            <td className="text-warning fw-semibold">
                              {data.points} points
                            </td>
                            <td className="small">{formattedDate}</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center py-4">
                          <span data-translate>No Data Found</span>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-end mt-4">
                {renderPagination()}
              </div>

              {/* Modal for Cash Enhancement */}
              <div
                className="modal fade"
                id="exampleModal"
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content px-3 py-2">
                    <div className="modal-header">
                      <p className="mb-0 fw-semibold">
                        <span data-translate>Your Total Reward Points:</span>{" "}
                        <span className="total-point fw-semibold fs-5">
                          {inputValue}
                        </span>
                      </p>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <div className="mb-3">
                        <div className="row">
                          <div className="col">
                            <label
                              htmlFor="rewardPointsInput"
                              className="form-label small"
                            >
                              <span data-translate>Enter Reward Points</span>
                            </label>
                          </div>
                          <div className="col">
                            <input
                              type="number"
                              className="form-control"
                              id="rewardPointsInput"
                              value={inputValue}
                              onChange={handleValueChange}
                              onKeyDown={(e) => {
                                if ([".", "-", "e"].includes(e.key)) {
                                  e.preventDefault();
                                }
                              }}
                              min="1"
                              max={Math.floor(rewardPoint)}
                              placeholder="Reward Points"
                            />
                          </div>
                        </div>
                        <small className="info-text small">
                          <span data-translate>
                            Enter the number of reward points you want to
                            convert into cash.
                          </span>
                        </small>
                      </div>
                      <div className="mb-3">
                        <p
                          className="text-success small"
                          style={{ background: "transparent" }}
                        >
                          <span data-translate>
                            1 Reward point = 1 Indian Rupee
                          </span>
                        </p>
                        <p className="small">
                          <span data-translate>You will get:</span>{" "}
                          <span className="fw-semibold">
                            Rs.{inputValue || 0}
                          </span>
                        </p>
                      </div>
                      <div className="mt-4">
                        <p className="small">
                          <span data-translate>Saved Account</span>
                        </p>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="savedAccount"
                            id="savedAccount1"
                          />
                          <label
                            className="form-check-label small"
                            htmlFor="savedAccount1"
                          >
                            xxxx xxxx xxxx 1239
                          </label>
                        </div>
                      </div>
                      <div className="mt-3">
                        <a
                          href="#"
                          className="text-decoration-none mt-4 small"
                          style={{ color: "#170645" }}
                        >
                          +<span data-translate>Add New Account</span>
                        </a>
                      </div>
                    </div>
                    <div className="modal-footer justify-content-center">
                      <button
                        onClick={handleWithdraw}
                        className="btn px-5"
                        style={{
                          background: "#170645",
                          color: "#fff",
                          fontSize: "14px",
                        }}
                      >
                        <span data-translate>Withdraw</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .rewards-container {
          max-width: 650px;
          margin: auto;
        }

        .title {
          font-weight: 600;
          color: #0d0d5e;
          margin-bottom: 4px;
        }

        .desc {
          margin: 0;
          font-size: 14px;
          color: #1f1f1fff;
        }

        .highlight {
          color: #f9a825;
          font-weight: 600;
        }

        .custom-scroll-section {
          max-height: 80vh;
          overflow-y: auto;
          padding-right: 10px;
          scrollbar-width: none; 
        }

        .custom-scroll-section::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }

        .active-btn {
          border: 1px solid #6c757d !important;
          z-index: 1;
          font-size: 13px;
        }

        .btn-custom {
          background-color: #06103B;
          border-color: #06103B;
        }

        .btn-custom:hover {
          background-color: #070759;
          border-color: #070759;
        }
      `}</style>
    </>
  );
};

export default Reward_Points;