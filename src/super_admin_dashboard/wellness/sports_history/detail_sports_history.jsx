import React, { useState, useEffect, useRef } from "react";
import { Form, Button, Table, Modal } from "react-bootstrap";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar";
import "../../../styles/dashboard.css";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import { MdFormatListBulleted } from "react-icons/md";
import { CiFilter } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { bookings_history } from "../../../redux/super_admin/wellnessSlice.js";
import Pagination from "../../../components/pagination";
import { useDebounce } from "../../../hooks/useDebounce.js";

const Detail_Sports_History = () => {
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [limit] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isToggled, setIsToggled] = useState(false);
  const [stats, setStats] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 500);

  const dispatch = useDispatch();
  const savedPageRef = useRef(null);

  const { wellness, totalPages, loading, error } = useSelector(
    (state) => state.wellness
  );

  const handleEditShow = (row) => {
    setSelectedRow(row);
    fetchBookingDetails(row.booking_id); // fetch details when opening modal
    setShowEdit(true);
  };


  const handleEditClose = () => {
    setShowEdit(false);
    setSelectedRow(null);
  };




  // Reset page when search applied
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      if (savedPageRef.current === null) {
        savedPageRef.current = currentPage;
      }
      setCurrentPage(1);
    } else {
      if (savedPageRef.current !== null) {
        setCurrentPage(savedPageRef.current);
        savedPageRef.current = null;
      }
    }
  }, [searchQuery, currentPage]);

  const fetch_vendor_list = async () => {
    try {
      const response = await dispatch(booking_count());
      const { statusCode, data } = response.payload;

      if (statusCode === 201) {
        setStats(data); // <-- store stats data
      } else {
        console.error("Failed to fetch booking stats");
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  useEffect(() => {
    fetch_vendor_list();
  }, []);


  const [bookingDetails, setBookingDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Fetch single booking API
  const fetchBookingDetails = async (booking_id) => {
    try {
      setLoadingDetails(true);
      // Call API with booking_id
      const response = await dispatch(
        bookings_history({
          booking_id, // backend la booking_id filter support panna venum
        })
      );

      const { statusCode, data } = response.payload;
      if (statusCode === 200 || statusCode === 201) {
        setBookingDetails(data);
      } else {
        setBookingDetails(null);
      }
    } catch (err) {
      console.error("Error fetching booking details:", err);
      setBookingDetails(null);
    } finally {
      setLoadingDetails(false);
    }
  };



  useEffect(() => {
    dispatch(
      bookings_history({
        page: currentPage, limit, search: debouncedSearch
      })
    );
  }, [dispatch, currentPage, limit, debouncedSearch]);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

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

    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("ellipsis-start");
      }

      const start = Math.max(2, currentPage - 1);

      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }

      if (currentPage < totalPages - 2) {
        pages.push("ellipsis-end");
      }

      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };



  const renderPagination = () => {
    if (!totalPages || totalPages <= 1) {
      return null;
    }

    return (
      <div className="d-flex justify-content-between align-items-center mt-4">
        <div className="text-muted small">
          Showing page {currentPage} of {totalPages}
        </div>

        <div className="d-flex align-items-center gap-1">
          {/* Previous Button */}

          <button
            className={`btn btn-sm ${currentPage === 1 ? "btn-outline-secondary" : "btn-primary"
              }`}
            disabled={currentPage === 1 || loading}
            onClick={handlePreviousPage}
            style={{
              minWidth: "80px",

              borderRadius: "6px",

              padding: "6px 12px",

              backgroundColor: currentPage === 1 ? "" : "#170645",

              borderColor: "#170645",

              color: currentPage === 1 ? "#6c757d" : "white",
            }}
          >
            <i className="fas fa-chevron-left me-1"></i> Prev
          </button>

          {/* Page Numbers */}

          <div className="d-flex gap-1 mx-2">
            {generatePageNumbers().map((num, index) => {
              if (num === "ellipsis-start" || num === "ellipsis-end") {
                return (
                  <button
                    key={`${num}-${index}`}
                    className="btn btn-sm btn-outline-secondary"
                    disabled
                    style={{
                      minWidth: "40px",

                      borderRadius: "6px",

                      padding: "6px 12px",

                      borderColor: "#170645",

                      color: "#170645",
                    }}
                  >
                    ...
                  </button>
                );
              }

              return (
                <button
                  key={num}
                  className={`btn btn-sm ${num === currentPage ? "btn-primary" : "btn-outline-primary"
                    }`}
                  onClick={() => handlePageChange(num)}
                  disabled={loading}
                  style={{
                    minWidth: "40px",

                    borderRadius: "6px",

                    padding: "6px 12px",

                    fontWeight: num === currentPage ? "bold" : "normal",

                    backgroundColor: num === currentPage ? "#170645" : "white",

                    borderColor: "#170645",

                    color: num === currentPage ? "white" : "#170645",
                  }}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Next Button */}

          <button
            className={`btn btn-sm ${currentPage >= totalPages
              ? "btn-outline-secondary"
              : "btn-primary"
              }`}
            disabled={currentPage >= totalPages || loading}
            onClick={handleNextPage}
            style={{
              minWidth: "80px",

              borderRadius: "6px",

              padding: "6px 12px",

              backgroundColor: currentPage >= totalPages ? "" : "#170645",

              borderColor: "#170645",

              color: currentPage >= totalPages ? "#6c757d" : "white",
            }}
          >
            Next <i className="fas fa-chevron-right ms-1"></i>
          </button>
        </div>
      </div>
    );
  };

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
  };


  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="fw-semibold">Sports</h5>
            <Link
              to="/superadmin/sports-history"
              className="btn px-3 me-2 py-2"
              style={{
                background: "#170645",
                color: "#fff",
                fontSize: "14px",
              }}
            >
              <i className="fa-solid fa-arrow-left text-white"></i> Back
            </Link>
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
              <h6 className="text-white mb-0">Sports Details</h6>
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
                    <th className="px-4">Booking Id</th>
                    <th className="px-4">Date</th>
                    <th className="px-4">Slot</th>
                    <th className="px-4">Academy Name</th>
                    <th className="px-4">Location</th>
                    <th className="px-4">Status</th>
                    <th className="px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {wellness.map((row, index) => (
                    <tr key={row.id}>
                      <td className="px-4">{(currentPage - 1) * limit + index + 1}</td>
                      <td className="px-4">{row.booking_id}</td>
                      <td className="px-4">{row.booking_date}</td>
                      <td className="px-4">{row.slot_time}</td>
                      <td className="px-4">{row.academy_name}</td>
                      <td className="px-4">{row.locality_name}</td>
                      <td className="px-4">
                        {row.booking_status === 0 && (
                          <span className="badge-status pending">Pending</span>
                        )}
                        {row.booking_status === 1 && (
                          <span className="badge-status accepted">Accepted</span>
                        )}
                        {row.booking_status === 2 && (
                          <span className="badge-status reschedule">Rescheduled</span>
                        )}
                        {row.booking_status === 3 && (
                          <span className="badge-status declined">Declined</span>
                        )}
                      </td>

                      <td className="action-buttons">


                        <Button
                          className="btn btn-primary btn-sm me-1"
                          onClick={() => handleEditShow(row)}
                        >
                          <FaEye />
                        </Button>

                        {/* <Button
                          className="px-2 py-1 action-btn delete-btn"
                          onClick={handleDeleteShow}
                        >
                          <FaTrash />
                        </Button> */}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
            <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />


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
  background-color: #d1fae5; /* light green */
  color: #065f46; /* dark green */
  border: 1px solid #10b981;
}

.badge-status.pending {
  background-color: #fef3c7; /* light yellow */
  color: #92400e; /* dark orange/brown */
  border: 1px solid #f59e0b;
}


.action-buttons .action-btn {
  font-size: 13px;
  border-radius: 6px;
  border: 1px solid transparent;
  transition: all 0.2s ease-in-out;
}

/* ✏️ Edit (Blue theme) */
.action-buttons .edit-btn {
  background-color: #e0ebff;   /* light blue */
  border-color: #0253F2;       /* main blue */
  color: #0253F2;              /* dark blue text/icon */
}
.action-buttons .edit-btn:hover {
  background-color: #0253F2;
  color: #fff;
}

/* 👁 View (Amber theme - #F4A100 base) */
.action-buttons .view-btn {
  background-color: #ffecb3;   /* light amber */
  border-color: #cc8400;       /* darker amber border */
  color: #b36b00;              /* strong amber text/icon */
}
.action-buttons .view-btn:hover {
  background-color: #F4A100;
  color: #fff;
}

/* 🗑 Delete (Red theme) */
.action-buttons .delete-btn {
  background-color: #ffd6d6;   /* light red */
  border-color: #cc0000;       /* darker red border */
  color: #b30000;              /* strong red text/icon */
}
.action-buttons .delete-btn:hover {
  background-color: #E51414;
  color: #fff;
}


      `}</style>

      {/* Edit Modal */}
      <Modal show={showEdit} onHide={handleEditClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>View Branch Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRow ? (
            <div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Booking ID</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.booking_id}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Date</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.booking_date}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Slot:</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.slot_time}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Academy</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.academy_name}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Location</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.locality_name}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Status</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {selectedRow.booking_status === 0 ? (
                    <span className="badge-status pending">Pending</span>
                  ) : selectedRow.booking_status === 1 ? (
                    <span className="badge-status accepted">Accepted</span>
                  ) : selectedRow.booking_status === 2 ? (
                    <span className="badge-status rescheduled">Rescheduled</span>
                  ) : selectedRow.booking_status === 3 ? (
                    <span className="badge-status declined">Declined</span>
                  ) : (
                    <span className="badge-status">Unknown</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p>No data available</p>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button onClick={handleEditClose} className="btn-custom-cancel">
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Modal */}
      {/* <Modal show={showDelete} onHide={handleDeleteClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center fw-semibold">
          <small>
            {" "}
            Are you sure you want to delete this record? This action cannot be
            undone.
          </small>
        </Modal.Body>
        <Modal.Footer
          style={{ display: "flex", justifyContent: "center", gap: "12px" }}
        >
          <Button
            type="button"
            style={{
              fontSize: "14px",
              width: "120px",
              backgroundColor: "white",
              color: "#111",
              fontWeight: "600",
              border: "1px solid #d1d5db",
            }}
            onClick={handleDeleteClose}
          >
            Cancel
          </Button>
          <Button type="submit" className="btn-custom-cancel">
            Delete
          </Button>
        </Modal.Footer>
      </Modal> */}
    </div>
  );
};

export default Detail_Sports_History;
