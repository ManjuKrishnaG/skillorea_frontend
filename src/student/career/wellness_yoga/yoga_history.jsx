import React, { useEffect, useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { yoga_videos_history } from "../../../redux/student/yogaSlice.js";
import { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../../../components/pagination.jsx";
import { useTranslation } from "react-i18next";


const Yoga_History_Screen = () => {
  const {t}=useTranslation();
    const { translations } = useSelector((state) => state.language);
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [activeTab, setActiveTab] = useState("Week"); // new tab state
  const { loading, videos_history } = useSelector((state) => state.yogaVideos);
  const [current_Page, setCurrent_Page] = useState(1); // Fixed: Always start with 1

  const toggleSidebar = () => setIsToggled((prev) => !prev);

  // Example: filteredData based on tab
  const filteredData = () => {
    if (activeTab === "Today") return data.slice(0, 3);
    if (activeTab === "Month") return data.slice(0, 8);
    return data;
  };

  const data = [
    {
      sno: 1,
      date: "03-04-2025",
      points: "5/10",
      duration: "02 hour 20 minutes",
      totalMark: 30,
      reward: "50 Points",
      status: "Completed",
    },
    {
      sno: 2,
      date: "03-04-2025",
      points: "6/10",
      duration: "02 hour 20 minutes",
      totalMark: 60,
      reward: "90 Points",
      status: "Completed",
    },
    {
      sno: 3,
      date: "03-04-2025",
      points: "8/10",
      duration: "02 hour 20 minutes",
      totalMark: 80,
      reward: "40 Points",
      status: "Completed",
    },
    {
      sno: 4,
      date: "03-04-2025",
      points: "5/10",
      duration: "02 hour 20 minutes",
      totalMark: 50,
      reward: "50 Points",
      status: "Completed",
    },
    {
      sno: 5,
      date: "03-04-2025",
      points: "4/10",
      duration: "02 hour 20 minutes",
      totalMark: 40,
      reward: "30 Points",
      status: "Completed",
    },
    {
      sno: 6,
      date: "03-04-2025",
      points: "0/10",
      duration: "02 hour 20 minutes",
      totalMark: 0,
      reward: "90 Points",
      status: "Completed",
    },
    {
      sno: 7,
      date: "03-04-2025",
      points: "1/10",
      duration: "02 hour 20 minutes",
      totalMark: 10,
      reward: "10 Points",
      status: "Completed",
    },
    {
      sno: 8,
      date: "03-04-2025",
      points: "5/10",
      duration: "02 hour 20 minutes",
      totalMark: 50,
      reward: "80 Points",
      status: "Completed",
    },
    {
      sno: 9,
      date: "03-04-2025",
      points: "5/10",
      duration: "02 hour 20 minutes",
      totalMark: 50,
      reward: "40 Points",
      status: "Completed",
    },
    {
      sno: 10,
      date: "03-04-2025",
      points: "0/10",
      duration: "--:--",
      totalMark: 0,
      reward: "0 Points",
      status: "Pending",
    },
    {
      sno: 11,
      date: "03-04-2025",
      points: "5/10",
      duration: "02 hour 20 minutes",
      totalMark: 50,
      reward: "30 Points",
      status: "Completed",
    },
    {
      sno: 12,
      date: "03-04-2025",
      points: "0/10",
      duration: "--:--",
      totalMark: 0,
      reward: "0 Points",
      status: "Pending",
    },
  ];

  // API call effect - removed duplicate useEffect
  useEffect(() => {
    dispatch(yoga_videos_history({ page: current_Page, limit: 10 }));
  }, [dispatch, current_Page]);

  // Handle next page
  const handleNextPage = () => {
    if (current_Page < videos_history?.pagination?.totalPages) {
      setCurrent_Page(current_Page + 1);
    }
  };

  // Handle previous page
  const handlePreviousPage = () => {
    if (current_Page > 1) {
      setCurrent_Page(current_Page - 1);
    }
  };

  // Handle page change (for pagination buttons)
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= videos_history?.pagination?.totalPages && pageNumber !== current_Page && !loading) {
      setCurrent_Page(pageNumber);
    }
  };

  // Generate page numbers with smart pagination
  const generatePageNumbers = () => {
    const totalPages = videos_history?.pagination?.totalPages || 1;
    const currentPage = current_Page;
    const pages = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Smart pagination with ellipsis
      if (currentPage <= 4) { // Fixed: changed from < 1 to <= 4
        // Show first pages
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        // Show last pages
        pages.push(1);
        pages.push('ellipsis');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show middle pages
        pages.push(1);
        pages.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  // Render pagination component - FIXED: Now shows pagination for single page too
  const renderPagination = () => {
    // Debug logging
    console.log('videos_history:', videos_history);
    console.log('pagination:', videos_history?.pagination);
    console.log('totalPages:', videos_history?.pagination?.totalPages);

    // Only hide if no pagination data exists
    if (!videos_history?.pagination) {
      return null;
    }

    const currentPage = current_Page;

    return (
      <div className="pagination mt-3 d-flex justify-content-end align-items-center">
        {/* Previous Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={current_Page === 1 || loading}
          onClick={handlePreviousPage}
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
          if (num === 'ellipsis') {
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
                boxShadow: num === currentPage ? "0px 4px 8px rgba(0, 0, 0, 0.2)" : "none",
              }}
            >
              {num}
            </button>
          );
        })}

        {/* Next Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={current_Page >= videos_history?.pagination?.totalPages || loading}
          onClick={handleNextPage}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span data-translate>Next</span>
        </button>

        {/* Page info */}
        {/* <div className="ms-3 small text-muted">
          Page {current_Page} of {videos_history?.pagination?.totalPages} 
          ({videos_history?.pagination?.totalRecords} total records)
        </div> */}
      </div>
    );
  };

  // Calculate row number for each item
  const getRowNumber = (index) => {
    return (current_Page - 1) * 10 + index + 1;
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
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            {/* Inline Styles */}
            <style>{`
              .table-striped tbody tr:nth-of-type(odd) {
                background-color: #e8e8fe !important;
              }

              .status-completed {
                color: #075C11;
                width: 90px;
                font-size: 12px;
                background-color: #E3FFDE;
                font-weight: 600;
                padding: 3px 10px;
                border-radius: 5px;
                display: inline-block;
                text-align: center;
              }

              .status-pending {
                color: #1A4079;
                width: 90px;
                background-color: #D9E9FF;
                font-size: 12px;
                font-weight: 600;
                padding: 3px 10px;
                border-radius: 5px;
                display: inline-block;
                text-align: center;
              }

              .deii-tabs {
                display: flex;
                justify-content: flex-end;
                gap: 10px;
                margin-bottom: 15px;
              }

              .deii-tabs button {
                background: #F9FAFB;
                border: 1px solid #D0D5DD;
                padding: 5px 12px;
                border-radius: 8px;
                font-size: 14px;
                min-width: 70px;
              }

              .deii-tabs .active {
                background: #EEF4FF;
                border-color: #2970FF;
                color: #2970FF;
              }

              .deii-pagination {
                display: flex;
                justify-content: end;
                align-items: center;
                gap: 8px;
                margin-top: 20px;
                font-size: 14px;
              }

              .deii-pagination .page {
                padding: 4px 10px;
                border-radius: 5px;
              }

              .deii-pagination .active {
                background: #EEF4FF;
                color: #2970FF;
              }
            `}</style>

            {/* Header + Tabs */}
            <div className="d-flex justify-content-between">
              <h5 className="fw-semibold" data-translate>History</h5>
            </div>

            {/* Table */}
            <div className="table-responsive border rounded-4">
              <table className="table table-striped mb-0">
                <thead style={{ backgroundColor: "#f2f3fe" }}>
                  <tr className="text-center">
                    <th data-translate>S.No</th>
                    <th data-translate>Date</th>
                    <th data-translate>Duration</th>
                    <th data-translate>Total Mark</th>
                    <th data-translate>Reward Points</th>
                    <th data-translate>Status</th>
                  </tr>
                </thead>
                <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <div className="mt-2">
                            <span data-translate>Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : videos_history?.data?.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No data available
                        </td>
                      </tr>
                    ) : (
                      videos_history?.data?.map((row, index) => (
                        <tr key={index} className="text-center">
                          <td>{(current_Page - 1) * videos_history?.pagination?.recordsPerPage + index + 1}</td>
                          <td>{row.testTakenDate}</td>
                          <td>{row.videoDuration}</td>
                          <td>{row.obtainedMarks} / {row.totalMarks}</td>
                          <td>{row.obtainedRewardPoints}</td>
                          <td>
                            <span
                              className={
                                row.isCompleted === true
                                  ? "status-completed"
                                  : "status-pending"
                              }
                            >
                            {row.isCompleted === true ? t('yoga.completed') : t('yoga.pending')}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}

                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="deii-pagination">
              <div className="d-flex justify-content-end">
                {renderPagination()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Yoga_History_Screen;