import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { Modal, Button, Form } from "react-bootstrap";
import "../../styles/dashboard.css";
import { FaSearch, FaFilter, FaSortAmountDown, FaEye } from "react-icons/fa";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import {
  getHistoryWellness,
  getRescheduleSlots,
  historyWellnessCancelBooking
} from "../../redux/student/bookingSlice.js";
import {
  book_slot,
  decline_slot,
} from "../../redux/super_admin/wellnessSlice.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import {
  get_decline_reasons,
  show_credit_point,
} from "../../api_services/apiService.js";
import { Link } from "react-router-dom";

const History_Wellness = () => {
  const { translations } = useSelector((state) => state.language);

  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [isToggled, setIsToggled] = React.useState(false);
  const { bookings, historyLoading, historyError, totalPages } = useSelector(
    (state) => state.historyWellness
  );

  const [loading, setLoading] = useState(false);
  const [freeCredit, setFreeCredit] = useState(null);
  const [declineReasons, setDeclineReasons] = useState([]);

  const [availableSlots, setAvailableSlots] = useState(null);
  const [currentHistoryData, setCurrentHistoryData] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [newSlotTiming, setNewSlotTiming] = useState(null);
  const navigate = useNavigate();


  const handleBook = async () => {
    setLoading(true);
    try {
      if (!newSlotTiming) {
        return toastError("Please select slot time");
      }

      const formData = new FormData();
      formData.append("user_id", user._id);
      formData.append(
        "user_phone_number",
        currentHistoryData.user_phone_number
      );
      formData.append("academy_id", currentHistoryData.academy_id);
      formData.append("booking_date", currentHistoryData.booking_date);
      formData.append("slot_time", newSlotTiming);
      formData.append("vendor_id", currentHistoryData.vendor_id);
      formData.append("status", currentHistoryData.status);
      formData.append("payment_status", 1);
      formData.append("locality_id", currentHistoryData.locality);
      formData.append("category_id", currentHistoryData.category_id);
      formData.append("subcategory_id", currentHistoryData.subcategory_id);
      formData.append("booking_id", currentHistoryData.booking_id);

      const response = await dispatch(book_slot(formData)).unwrap();

      if (response.statusCode === 201) {
        toastSuccess(response.message);
        await dispatch(
          getHistoryWellness({
            user_id: user._id,
            search: searchTerm,
            page: currentPage,
            limit: 10,
          })
        );
        handleClose();
      }
    } catch (error) {
      console.error(error);
      toastError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getDeclineReaons = async () => {
    const formData = new FormData();
    formData.append("id", "681d9a5ee9410ea64731850d");
    const response = await get_decline_reasons(formData);
    setDeclineReasons(response.data[0]);
  };

  useEffect(() => {
    if (user?._id) {
      const fetchData = async () => {
        try {
          await dispatch(
            getHistoryWellness({
              user_id: user._id,
              search: searchTerm,
              page: currentPage,
              limit: 10,
            })
          );
        } catch (error) {
          console.error("Error fetching bookings:", error);
        }
      };
      fetchData();
    }
  }, [dispatch, user, searchTerm, currentPage]);

  const get_slot_timing_for_reschedule = (data) => {
    dispatch(getRescheduleSlots(data)).then((response) => {
      if (getRescheduleSlots.fulfilled.match(response)) {
        console.log("Available slots:", response.payload.data);
        setAvailableSlots(response.payload.data);
      }
    });
  };

  useEffect(() => {
    const fetchFreeCredit = async () => {
      const response = await show_credit_point();
      setFreeCredit(response.data?.creditPoints);
    };

    fetchFreeCredit();
  }, []);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const onPageChange = (newPage) => {
    // Ensure newPage is within valid range
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // modal
  const [show, setShow] = useState(false);

  // Auto-open modal on page load

  const handleClose = () => setShow(false);

  const [selectedSlotId, setSelectedSlotId] = useState(null);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);

  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");

  const openDeclineModal = () => setIsDeclineModalOpen(true);
  const closeDeclineModal = () => setIsDeclineModalOpen(false);

  const handleConfirm = async () => {
    try {
      const payload = {
        booking_status: 3,
        booking_id: currentHistoryData.booking_id,
        cancel_reason: selectedReason, // 👈 selected reason added here
      };

      const response = await dispatch(decline_slot(payload));

      if (decline_slot.fulfilled.match(response)) {
        toastSuccess("Slot declined successfully");
        closeDeclineModal();
        await dispatch(
          getHistoryWellness({
            user_id: user._id,
            search: searchTerm,
            page: currentPage,
            limit: 10,
          })
        );
        handleClose();
      }
    } catch (error) {
      console.error("Error fetching doctor details:", error);
      toastError(
        error.message || "Something went wrong. Please try again later."
      );
    }
  };


  //   const openCancelConfirmModal = () => {
  //   closeBookingModal(); // close first modal
  //   setTimeout(() => setIsCancelConfirmModalOpen(true), 300); // open confirm modal
  // };
  const closeCancelConfirmModal = () => setIsCancelConfirmModalOpen(false);

  // Cancel confirmation modal
  const [isCancelConfirmModalOpen, setIsCancelConfirmModalOpen] =
    useState(false);

    

  const openCancelConfirmModal = (bookingData) => {
  setSelectedSlotId(bookingData); // Store booking data
  setIsCancelConfirmModalOpen(true);
};

 const Decline = async () => {

  try {

    if (!selectedSlotId?.booking_id) {
      toastError("Booking ID not found!");
      return;
    }

    const payload = {
      booking_status: 3,
      booking_id: selectedSlotId.booking_id, // dynamically used
      cancel_reason: "No", // can later replace with selectedReason
    };

    const response = await dispatch(historyWellnessCancelBooking(payload));

    if (historyWellnessCancelBooking.fulfilled.match(response)) {
      toastSuccess("Slot cancelled successfully");
      closeCancelConfirmModal();
      closeBookingModal();
      await dispatch(
        getHistoryWellness({
          user_id: user._id,
          search: searchTerm,
          page: currentPage,
          limit: 10,
        })
      );
      handleClose?.(); // safe optional chaining
    }
  } catch (error) {
    console.error("Error cancelling booking:", error);
    toastError(
      error.message || "Something went wrong. Please try again later."
    );
  }
};


  const handleDetail = (item) => {
    setIsBookingModalOpen(true);
    setSelectedSlotId(item);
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

  // pagination logic
  // Pagination info from API response
  const [paginationInfo, setPaginationInfo] = useState({
    totalPages: 1,
    currentPage: 1,
    limit: 10,
    totalRecords: 0,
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

  // Generate page numbers with smart pagination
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

  // Render pagination component

  // Render pagination component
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

        {/* Page info */}
        {/* <div className="ms-3 small text-muted">
          Page {currentPage} of {paginationInfo.totalPages} 
          ({paginationInfo.totalRecords} total records)
        </div> */}
      </div>
    );
  };

  // Delete Modal SOW
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  // open modal only when clicking link
  const handleOpen = () => setShowCancelConfirm(true);
  // const handleClose = () => setShowCancelConfirm(false);

  const handleConfirmCancel = () => {
    setShowCancelConfirm(false);
  };
  // Booking Details modal
  // Booking modal open/close

  // Cancel confirmation modal open/close

console.log(selectedSlotId,"selectedSlotId")
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-4">
            {/* <a href="/tuition/self-learning" className="small text-dark text-decoration-none">
                            <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                        </a> */}
            <div className="d-flex justify-content-end align-items-center">
              <a
                href=""
                className="btn text-white border-0 px-3 py-2"
                style={{
                  fontSize: "14px",
                  background: "rgb(216,81,1)",
                  background:
                    "linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)",
                }}
              >
                <i class="fa-regular fa-clock me-1"></i>
                <span data-translate data-original="History">
                  History
                </span>
              </a>
              <a
                href=""
                className="btn text-white border-0 px-3 ms-2 py-2"
                style={{
                  fontSize: "14px",
                  background: " rgb(70,2,255)",
                  background:
                    " linear-gradient(180deg, rgba(70,2,255,1) 35%, rgba(117,66,255,1) 100%)",
                }}
              >
                <span className="bg-warning p-1 rounded-5 me-1">
                  <i
                    class="fa-solid fa-star"
                    style={{ color: "rgba(70,2,255,1)" }}
                  ></i>
                </span>
                <span data-translate data-original="Free Credits">
                  Free Credits
                </span>{" "}
                :<span className="fw-semibold">{freeCredit}</span>
              </a>
            </div>
            {/* <div className="mt-4">
                            <span style={{ color: '#170645', fontSize: '24px' }}>History</span>
                        </div> */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-semibold mb-0">
                <span data-translate data-original="History">
                  History
                </span>
              </h5>

              <div className="d-flex gap-2 align-items-center mt-3">
                {/* Search Box */}
                <div
                  className="d-flex align-items-center px-2 rounded-4"
                  style={{ backgroundColor: "#f1efff", height: "38px" }}
                >
                  <FaSearch className="me-2 text-muted" />
                  <input
                    type="search"
                    placeholder="Search"
                    className="form-control p-0 search-input-custom"
                    style={{ backgroundColor: "#f1efff", border: "none" }}
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </div>

                {/* Filter Icon */}
                {/* <div
                  className="d-flex justify-content-center align-items-center rounded-4"
                  style={{
                    backgroundColor: "#f1efff",
                    width: "38px",
                    height: "38px",
                  }}
                >
                  <FaFilter className="text-primary" />
                </div> */}

                {/* Sort Icon */}
                {/* <div
                  className="d-flex justify-content-center align-items-center rounded-4"
                  style={{
                    backgroundColor: "#f1efff",
                    width: "38px",
                    height: "38px",
                  }}
                >
                  <FaSortAmountDown className="text-primary" />
                </div> */}
              </div>
            </div>

            <div className="mt-4">
              <div
                className="table-responsive rounded-3 overflow-hidden"
                style={{ background: "#f7f7fb" }}
              >
                <table className="table mb-0 text-center align-middle">
                  <thead
                    className="text-dark small"
                    style={{
                      background: "#f1f1f9",
                      color: "#333",
                    }}
                  >
                    <tr>
                      <th>S.No</th>
                      <th>BookingId</th>
                      <th>Date</th>
                      <th>Slot</th>
                      <th>Academy name</th>
                      <th>Location</th>
                      <th>Status</th>

                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {historyLoading ? (
                      <tr>
                        <td colSpan="8" className="text-center py-3">
                          Loading...
                        </td>
                      </tr>
                    ) : historyError ? (
                      <tr>
                        <td colSpan="8" className="text-center py-3">
                          No bookings Found
                        </td>
                      </tr>
                    ) : bookings && bookings?.finalBookings?.length > 0 ? (
                      bookings?.finalBookings.map((item, idx) => (
                        <tr key={idx} style={{ background: "#f9f9ff" }}>
                          <td>{idx + 1}</td>
                          <td>{item.booking_id}</td>
                          <td>{item.booking_date}</td>
                          <td>{item.slot_time}</td>
                          <td>{item.academy_name}</td>
                          <td>
                            {item.locality_name}, {item.city_name}
                          </td>
                          <td>
                            <span
                              style={{
                                padding: "4px 8px",
                                borderRadius: "7px",
                                color: "white",
                                backgroundColor:
                                  item.booking_status === 0
                                    ? "#f0ad4e" // Pending
                                    : item.booking_status === 1
                                    ? "#5cb85c" // Accepted
                                    : item.booking_status === 3
                                    ? "#d9534f" // Rejected
                                    : "#5bc0de", // Rescheduled
                              }}
                            >
                              {item.booking_status === 0 ? (
                                "Pending"
                              ) : item.booking_status === 1 ? (
                                "Accepted"
                              ) : item.booking_status === 3 ? (
                                "Rejected"
                              ) : (
                                <button
                                  onClick={() => {
                                    setShow(true);
                                    setCurrentHistoryData(item);
                                    const formData = new FormData();
                                    formData.append(
                                      "vendor_id",
                                      item.vendor_id
                                    );
                                    formData.append(
                                      "subcategory_id",
                                      item.subcategory_id
                                    );
                                    formData.append("date", item.booking_date);
                                    formData.append(
                                      "academy_id",
                                      item.academy_id
                                    );
                                    get_slot_timing_for_reschedule(formData);
                                  }}
                                  style={{
                                    border: "none",
                                    backgroundColor: "transparent",
                                    color: "white",
                                    padding: 0,
                                  }}
                                >
                                  Rescheduled
                                </button>
                              )}
                            </span>
                          </td>
                          <td>
                            <div
                              className="d-flex justify-content-center align-items-center rounded-4"
                              style={{
                                backgroundColor: "#f1efff",
                                width: "38px",
                                height: "38px",
                                cursor: "pointer",
                              }}
                              onClick={() => handleDetail(item)}
                            >
                              <FaEye className="text-primary" />
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-3 text-muted">
                          No bookings found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="d-flex justify-content-end mt-4">
                <nav aria-label="Page navigation example">
                  {/* <ul className="pagination">
                    <li
                      className={`page-item ${currentPage === 1 ? "disabled" : ""
                        }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage - 1)}
                        aria-label="Previous"
                      >
                        <span aria-hidden="true">&laquo;</span>
                      </button>
                    </li>

                    {[...Array(totalPages).keys()].map((number) => (
                      <li
                        key={number + 1}
                        className={`page-item ${currentPage === number + 1 ? "active" : ""
                          }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => onPageChange(number + 1)}
                        >
                          {number + 1}
                        </button>
                      </li>
                    ))}

                    <li
                      className={`page-item ${currentPage === totalPages ? "disabled" : ""
                        }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage + 1)}
                        aria-label="Next"
                      >
                        <span aria-hidden="true">&raquo;</span>
                      </button>
                    </li>

                  </ul> */}
                  <div className="d-flex justify-content-end">
                    {renderPagination()}
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Body className="reschedule-modal p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Booking Details</h5>
            <span className="text-primary fw-semibold">
              Booking ID:{" "}
              <span className="booking-id">
                {currentHistoryData?.booking_id}
              </span>
            </span>
          </div>

          <div className="row mb-4 small gx-5 gy-2">
            <div className="col-6">
              <p>
                <span>Academy Name:</span>
                <br />
                {currentHistoryData?.academy_name}
              </p>
              <p>
                <span>Main category:</span>
                <br />
                {currentHistoryData?.category_name}
              </p>
              <p>
                <span>Sub category:</span>
                <br />
                {currentHistoryData?.subcategory_name}
              </p>
            </div>
            <div className="col-6">
              <p>
                <span>Date:</span>
                <br />
                {currentHistoryData?.booking_date}
              </p>
              <p>
                <span>Slot:</span>
                <br />
                {currentHistoryData?.slot_time}
              </p>
              <p>
                <span>Payment status:</span>
                <br />
                <span className="text-success fw-semibold">
                  {currentHistoryData?.payment_status}
                </span>
              </p>
            </div>
          </div>

          <div className="info-box mb-4 text-white text-center fw-semibold">
            Please Select the available slots to
            <br />
            reschedule your booking!
          </div>

          <div className="p-3 timing-wrapper">
            <h6 className="fw-bold mb-3">Available Timings</h6>

            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="date-pill d-flex align-items-center px-3 py-2 rounded-pill">
                <span>{currentHistoryData?.booking_date}</span>
                <i className="bi bi-calendar ms-2"></i>
              </div>
            </div>

            <div className="d-flex gap-3 mb-3 small legend-text">
              <span>
                <span className="legend-dot bg-primary"></span> Available
              </span>
              <span>
                <span className="legend-dot bg-secondary"></span> Unavailable
              </span>
              <span>
                <span className="legend-dot bg-success"></span> Selected
              </span>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {/* {availableSlots?.slots?.map((slot) => (
                <button
                  key={slot.slot_id}
                  className={`btn slot-btn ${slot.slot_status === "2"
                      ? "btn-success"
                      : slot.slot_status === "0" || slot.slot_status === "1"
                        ? "btn-primary"
                        : "btn-outline-secondary"
                    }`}
                >
                  {slot.slot}
                </button>
              ))} */}
              {availableSlots?.slots?.map((slot) => {
                const isSelected = selectedSlotId === slot.slot_id;
                return (
                  <button
                    key={slot.slot_id}
                    onClick={() => {
                      if (slot.slot_status === "1") {
                        setSelectedSlotId(slot.slot_id);
                        setNewSlotTiming(slot.slot);
                      }
                    }}
                    disabled={slot.slot_status !== "1"}
                    className={`btn slot-btn rounded-pill py-2 ${
                      isSelected
                        ? "btn-success"
                        : slot.slot_status === "1"
                        ? "btn-primary"
                        : "btn-outline-secondary"
                    }`}
                  >
                    {slot.slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="d-flex justify-content-between mt-4 gap-3">
            <Button
              onClick={handleBook}
              disabled={loading}
              variant="primary"
              className="w-50 rounded-pill btn-reschedule"
            >
              {loading ? "Loading..." : "Reschedule"}
            </Button>
            <Button
              variant="danger"
              className="w-50 rounded-pill btn-decline"
              onClick={() => {
                getDeclineReaons();
                openDeclineModal();
              }}
            >
              Decline
            </Button>
          </div>
        </Modal.Body>

        <style>
          {`
    .reschedule-modal {
        font-family: 'Poppins';

    }

    .modal-content {
      border-radius: 18px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    }

    .booking-id {
      font-weight: 700;
      color: #1b3fed;
    }

    .info-box {
      background-color: #1B3FED;
      padding: 12px;
      border-radius: 14px;
      font-size: 0.95rem;
    }

    .timing-wrapper {
      background-color: #f8f9fa;
      border-radius: 12px;
    }

    .date-pill {
      background-color: white;
      border: 1px solid #ddd;
      font-size: 0.875rem;
    }

    .legend-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
      margin-right: 4px;
    }

    .slot-btn {
      font-size: 0.85rem;
      border-radius: 12px;
      padding: 6px 12px;
      min-width: 150px;
      border: 1px solid #ccc;
    }
    .btn-reschedule {
      background-color: #1B3FED;
      font-weight: 500;
    }

    .btn-decline {
      background-color: #EB5757;
      font-weight: 500;
    }

    @media (max-width: 576px) {
      .slot-btn {
        min-width: 100%;
      }
    }
    `}
        </style>
      </Modal>
      <Modal show={isBookingModalOpen} onHide={closeBookingModal} centered>
        <Modal.Body style={{ padding: "24px" }}>
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-semibold mb-0">Booking Detail</h6>
            <span
              style={{ fontSize: "20px", cursor: "pointer" }}
              onClick={closeBookingModal}
            >
              &times;
            </span>
          </div>

          {/* Booking ID */}
          <p
            className="mb-4 small"
            style={{ color: "#3b3bbd", fontWeight: "600" }}
          >
            Booking ID: {selectedSlotId?.booking_id}
          </p>

          {/* Two-Column Layout */}
          <div className="row mb-3">
            <div className="col-6">
              <p className="mb-2">
                <span className="fw-semibold small">Academy Name</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.academy_name}
              </p>

              <p className="mb-2">
                <span className="fw-semibold small"> Main category</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.category_name}
              </p>

              <p className="mb-2">
                <span className="fw-semibold small">Sub category</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.subcategory_name}
              </p>

              {/* <p className="mb-2">
                <span className="fw-semibold small"> Method</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.method}
              </p> */}
            </div>

            <div className="col-6">
              <p className="mb-2">
                <span className="fw-semibold small">Date</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.booking_date}
              </p>

              <p className="mb-2">
                <span className="fw-semibold small"> Slot</span>
              </p>
              <p className="fw-medium small text-muted">
                {selectedSlotId?.slot_time}
              </p>

              {/* <p className="mb-2">
                <span className="fw-semibold small">Payment</span>
              </p> */}
              {/* <p className="text-success" style={{ backgroundColor: 'transparent' }}> {selectedSlotId?.payment_status === 1 ? "Paid" : "Unpaid"}</p> */}
              {/* <p
                style={{
                  display: "inline-block",
                  padding: "3px 10px",
                  borderRadius: "5px",
                  fontSize: "13px",
                  fontWeight: "600",
                  color:
                    selectedSlotId?.payment_status === 1
                      ? "#155724"
                      : "#721c24",
                  backgroundColor:
                    selectedSlotId?.payment_status === 1
                      ? "#d4edda"
                      : "#f8d7da",
                }}
              >
                {selectedSlotId?.payment_status === 1 ? "Paid" : "Unpaid"}
              </p> */}
            </div>
          </div>

        <div className="d-flex flex-column align-items-center justify-content-center">
  {/* Booking Code Box */}
  {selectedSlotId?.otp !== 1 && selectedSlotId?.otp !== "1" && (
    <div
      className="p-4 rounded-4 text-center"
      style={{
        backgroundColor: "#f2f3ff",
        maxWidth: "350px",
        width: "100%",
      }}
    >
      <h6 className="fw-semibold mb-3" style={{ color: "#070759" }}>
        Your Booking Code
      </h6>
      <div className="d-flex justify-content-center gap-3">
        {selectedSlotId?.otp
          ?.toString()
          .split("")
          .map((digit, index) => (
            <div
              key={index}
              className="border rounded-3 shadow-sm d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                fontSize: "16px",
                fontWeight: "600",
                backgroundColor: "#fff",
              }}
            >
              {digit}
            </div>
          ))}
      </div>
    </div>
  )}

  {/* Google Map + Academy Details */}
  <div
    className="d-flex align-items-center gap-4 mt-5 justify-content-center"
    style={{ maxWidth: "800px" }}
  >
    {/* Google Map */}
    <div
      className="rounded overflow-hidden shadow-sm"
      style={{ width: "200px", height: "150px" }}
    >
      <iframe
        title="Academy Location"
        src={`https://www.google.com/maps?q=${selectedSlotId?.latitude},${selectedSlotId?.longitude}&z=15&output=embed`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>

    {/* Academy Details */}
    <div className="text-start ms-3">
      <h6 className="fw-semibold mb-2">{selectedSlotId?.academy_name}</h6>
      <p className="mb-1 fw-semibold small">Address:</p>
      <p
        className="text-muted mb-3 small"
        style={{ maxWidth: "350px" }}
      >
        {selectedSlotId?.address}
      </p>
      <a
        href={`https://www.google.com/maps?q=${selectedSlotId?.latitude},${selectedSlotId?.longitude}`}
        className="fw-semibold text-decoration-underline small"
        style={{ color: "#070759" }}
        target="_blank"
        rel="noreferrer"
      >
        Get Direction
      </a>
    </div>
  </div>
</div>

          {/* Status Button-like Block */}
          <div className="d-flex justify-content-center align-items-center mt-4">
            <div
              className="text-center mt-3 rounded-3"
              style={{
                backgroundColor: "#f1efff",
                padding: "10px",
                fontWeight: "600",
                width: "200px",
                fontSize: "14px",
              }}
            >
              Status
              <br />
              <span className="fw-bold" style={{ color: "#4e4eff" }}>
                {" "}
                {selectedSlotId?.booking_status === 0
                  ? "Pending"
                  : selectedSlotId?.booking_status === 1
                  ? "Accepted"
                  : selectedSlotId?.booking_status === 2
                  ? "Rescheduled"
                  : selectedSlotId?.booking_status === 3
                  ? "Declined"
                  : "Unknown"}
              </span>
            </div>
          </div>

          <div className="mt-3 text-center">
            {/* <Link className="text-danger" onClick={handleOpen}>
              Cancel Booking
            </Link> */}
           {selectedSlotId?.booking_status !== 3 && (
  <div className="mt-3 text-center">
    <button
      className="btn btn-link text-danger text-underline"
      style={{ fontSize: "12px" }}
      onClick={() => openCancelConfirmModal(selectedSlotId)} // 👈 Pass the data here
    >
      Cancel Booking
    </button>
  </div>
)}

          </div>
        </Modal.Body>
      </Modal>
      {/* 🧾 Cancel Confirmation Modal */}
      <Modal
        show={isCancelConfirmModalOpen}
        onHide={closeCancelConfirmModal}
        centered
        backdrop="static"
      >
        <Modal.Body className="text-center p-4">
          <h6 className="fw-bold mb-3">Booking Detail</h6>
          <p className="fw-semibold mb-1">
            Are you sure you want to cancel booking?
          </p>
          <p className="fw-bold mb-3">“{selectedSlotId?.academy_name}”</p>

          <div
            className="d-inline-flex align-items-center justify-content-center px-3 py-2 mb-3 rounded"
            style={{
              backgroundColor: "#ffe0e0",
              color: "#e63946",
              fontSize: "14px",
              gap: "5px",
            }}
          >
            <i className="bi bi-exclamation-circle-fill"></i>
            You cannot recover the data after deleting
          </div>

          <div className="d-flex justify-content-center gap-3">
            <button
              className="btn px-4 py-2 fw-semibold"
              style={{
                border: "2px solid #1b1464",
                borderRadius: "8px",
                color: "#1b1464",
                backgroundColor: "white",
              }}
              onClick={closeCancelConfirmModal}
            >
              Cancel
            </button>
            <button
              className="btn text-white px-4 py-2 fw-semibold"
              style={{
                backgroundColor: "#1b1464",
                borderRadius: "8px",
              }}
              onClick={Decline} // 👈 pass dynamically

            >
              Confirm
            </button>
          </div>
        </Modal.Body>
      </Modal>

      <Modal show={isDeclineModalOpen} onHide={closeDeclineModal} centered>
        <Modal.Body
          style={{
            padding: "30px",
            textAlign: "center",
            fontFamily: "sans-serif",
          }}
        >
          <h6 className="mb-3">
            Are you sure want to{" "}
            <span
              className="text-danger fw-bold"
              style={{ backgroundColor: "transparent" }}
            >
              Decline
            </span>
            ?
          </h6>

          <p className="mb-1" style={{ fontWeight: "600" }}>
            Booking ID: {currentHistoryData?.booking_id}
          </p>
          <p style={{ fontWeight: "500", color: "#666" }}>
            {currentHistoryData?.academy_name}
          </p>

          <Form.Group controlId="declineReason" className="my-4 text-start">
            <Form.Label>Please select the reason to decline</Form.Label>
            <Form.Select
              value={selectedReason}
              onChange={(e) => setSelectedReason(e.target.value)}
              style={{
                borderRadius: "12px",
                borderColor: "#ccc",
              }}
            >
              <option value="">Select Reason</option>

              {declineReasons &&
                [...new Set(declineReasons.reason)].map((reason, index) => (
                  <option key={index} value={reason}>
                    {reason}
                  </option>
                ))}
            </Form.Select>
          </Form.Group>

          {/* Action Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button
              onClick={() => handleConfirm()}
              style={{
                backgroundColor: "rgb(23, 6, 69)",
                borderColor: "#170645",
                borderRadius: "12px",
                padding: "8px 24px",
              }}
              disabled={!selectedReason}
            >
              Confirm
            </Button>
            <Button
              onClick={closeDeclineModal}
              style={{
                borderRadius: "12px",
                padding: "8px 24px",
                color: "#000",
                borderColor: "#ccc",
                backgroundColor: "#f1efff",
              }}
            >
              Cancel
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default History_Wellness;
