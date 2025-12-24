import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { FaSearch, FaFilter, FaSortAmountDown } from "react-icons/fa";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getHistoryWellness } from "../../redux/student/bookingSlice.js";
import { book_doctor_slot, get_booked_details, get_slots_date, get_ticket, reject_slot_by_student } from "../../redux/super_admin/doctorOnSlice.js";
import { get_decline_reasons, show_credit_point } from "../../api_services/apiService.js";
import { Modal, Button, Form } from "react-bootstrap";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";


const Call_On_History = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [isToggled, setIsToggled] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [selectMode, setSelectMode] = useState("audio");
  const [freeCredit, setFreeCredit] = useState(null)
  const [show, setShow] = useState(false);
  const [currentHistoryData, setCurrentHistoryData] = useState(null);
  const [newSlotTiming, setNewSlotTiming] = useState(null);
  const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState(null)
  const openDeclineModal = () => setIsDeclineModalOpen(true);
  const closeDeclineModal = () => setIsDeclineModalOpen(false);
  const [declineReasons, setDeclineReasons] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { ticket_loading, ticket, totalPages } = useSelector((state) => state.doctorOnCall);
  console.log("ticekt", ticket)
  const handleConfirm = async () => {
    try {
      const formData = new FormData()
      formData.append("status", 3)
      formData.append("bookingId", currentHistoryData.bookingId)
      const response = await dispatch(reject_slot_by_student(formData))
      if (reject_slot_by_student.fulfilled.match(response)) {
        toastSuccess("Slot declined successfully")
        closeDeclineModal();
      }
    } catch (error) {
      console.error("Error fetching doctor details:", error);
      toastError(error.message || "Something went wrong. Please try again later.");
    }
  };
  
  const [selectedReason, setSelectedReason] = useState("");
  const [availableSlots, setAvailableSlots] = useState(null)
  
  useEffect(() => {
    dispatch(get_booked_details());
  }, [dispatch])

  const getDeclineReaons = async () => {
    const formData = new FormData();
    formData.append("id", "681caea7f2eca89125f8dfad")
    const response = await get_decline_reasons(formData)
    setDeclineReasons(response.data[0])
  }

  useEffect(() => {
    const fetchFreeCredit = async () => {
      const response = await show_credit_point()
      setFreeCredit(response.data?.creditPoints)
    }
    fetchFreeCredit()
  }, [])
  
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleClose = () => setShow(false);

  const onPageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const fetchAvailableSlots = async () => {
    if (!show) return
    const formData = new FormData();
    formData.append("doctorId", currentHistoryData?.doctorId);
    formData.append("date", currentHistoryData?.date);
    const response = await dispatch(get_slots_date(formData));
    if (get_slots_date.fulfilled.match(response)) {
      setAvailableSlots(response.payload?.slotDetails?.slots)
      return
    }
  }

  useEffect(() => {
    fetchAvailableSlots()
  }, [show, currentHistoryData])

  const handleBook = async () => {
    setLoading(true)
    if (!newSlotTiming) {
      setLoading(false)
      return toastError("Please select slot time")
    };

    try {
      const formData = new FormData();
      formData.append("doctorId", currentHistoryData?.doctorId)
      formData.append("date", currentHistoryData.date)
      formData.append("time", newSlotTiming)
      formData.append("type", selectMode)
      formData.append("status", 4)
      formData.append("bookingId", currentHistoryData?.bookingId)
      const response = await dispatch(book_doctor_slot(formData))
      if (book_doctor_slot.fulfilled.match(response)) {
        toastSuccess("Slot reshceduled successfully");
        setLoading(false)
        window.location.reload();
      }
      else if (book_doctor_slot.rejected.match(response)) {
        toastError(response?.payload || "Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error("Error fetching doctor details:", error);
      toastError(error.message || "Something went wrong. Please try again later.");
    }
  }
  
  const [active, setActive] = useState(0);

  useEffect(() => {
    const formData = new FormData();
    formData.append("page", currentPage || 1)
    formData.append("searchQuery", searchQuery || "")
    dispatch(get_ticket(formData))
  }, [searchQuery, currentPage])

  // Pagination functions
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages && pageNumber !== currentPage && !ticket_loading) {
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
        pages.push('ellipsis');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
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

  const renderPagination = () => {
    if (!totalPages) {
      return null;
    }

    return (
      <div className="pagination mt-3 d-flex justify-content-end align-items-center">
        {/* Previous Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage === 1 || ticket_loading}
          onClick={handlePreviousPage}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span>Prev</span>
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
              disabled={ticket_loading}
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
          disabled={currentPage >= totalPages || ticket_loading}
          onClick={handleNextPage}
          style={{
            fontSize: "14px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          <span>Next</span>
        </button>

        {/* Page info */}
        {/* <div className="ms-3 small text-muted">
          Page {currentPage} of {totalPages} 
          ({ticket?.length || 0} records)
        </div> */}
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
            <div className="container-fluid mt-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-semibold mb-0">History</h5>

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
                      onChange={handleSearchChange}
                    />
                  </div>

                  {/* Filter Icon */}
                  <div
                    className="d-flex justify-content-center align-items-center rounded-4"
                    style={{
                      backgroundColor: "#f1efff",
                      width: "38px",
                      height: "38px",
                    }}
                  >
                    <FaFilter className="text-primary" />
                  </div>

                  {/* Sort Icon */}
                  <div
                    className="d-flex justify-content-center align-items-center rounded-4"
                    style={{
                      backgroundColor: "#f1efff",
                      width: "38px",
                      height: "38px",
                    }}
                  >
                    <FaSortAmountDown className="text-primary" />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div
                  className="table-responsive rounded-3"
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
                        <th className="text-start px-4">S.No</th>
                        <th className="text-start px-4">Booking ID</th>
                        <th className="text-start px-4">Date</th>
                        <th className="text-start px-4">Time</th>
                        <th className="text-start px-4">Specialities</th>
                        <th className="text-start px-4">Illness</th>
                        <th className="text-start px-4">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {ticket_loading ? (
                        <tr>
                          <td colSpan="7" className="text-center py-3">
                            <span>Loading...</span>
                          </td>
                        </tr>
                      ) : ticket?.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="text-center py-3">
                            <span>No history found</span>
                          </td>
                        </tr>
                      ) : (
                        ticket?.map((item, idx) => (
                          <tr key={idx} style={{ background: "#f9f9ff" }}>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>
                              {(currentPage - 1) * 10 + idx + 1}
                            </td>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>{item.bookingId || "--"}</td>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>{item.date || "--"}</td>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>{item.time || "--"}</td>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>{item.speciality?.name || "--"}</td>
                            <td className="text-truncate text-start px-4" style={{
                              fontSize: "12px",
                              maxWidth: "260px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}>
                              {item.illness || "N/A"}
                            </td>
                            <td className="text-start px-4" style={{ fontSize: "12px" }}>
                              <span style={{
                                display: "inline-block",
                                minWidth: "100px",
                                padding: "4px 8px",
                                borderRadius: "7px",
                                color: "white",
                                textAlign: "center",
                                backgroundColor:
                                  item.bookingStatus === 1 ? "#f0ad4e" :
                                  item.bookingStatus === 2 ? "#5cb85c" :
                                  item.bookingStatus === 3 ? "#d9534f" : "#5bc0de",
                              }}>
                                {item.bookingStatus === 1 && "Pending"}
                                {item.bookingStatus === 2 && "Accepted"}
                                {item.bookingStatus === 3 && "Rejected"}
                                {![1, 2, 3].includes(item.bookingStatus) && (
                                  <button
                                    onClick={() => {
                                      setShow(true);
                                      setCurrentHistoryData(item);
                                    }}
                                    style={{
                                      border: "none",
                                      backgroundColor: "transparent",
                                      color: "white",
                                      padding: 0,
                                      fontSize: "12px",
                                    }}
                                  >
                                    Rescheduled
                                  </button>
                                )}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Component */}
                <div className="d-flex justify-content-end mt-4">
                  {renderPagination()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rescheduled Screen */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Body className="reschedule-modal p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Booking Details</h5>
            <span className="text-primary fw-semibold">Booking ID: <span className="booking-id">{currentHistoryData?.bookingId}</span></span>
          </div>

          <div className="row mb-4 small gx-5 gy-2">
            <div className="col-6">
              <p><strong>Doctor Name:</strong><br />{currentHistoryData?.doctor_name}</p>
              <p><strong>Clinic Name:</strong><br />{currentHistoryData?.clinic_name}</p>
            </div>
            <div className="col-6">
              <p><strong>Date:</strong><br />{currentHistoryData?.date}</p>
              <p><strong>Slot:</strong><br />{currentHistoryData?.time}</p>
              <p><strong>Payment status:</strong><br /><span className="text-success fw-semibold">Paid</span></p>
            </div>
          </div>

          <div className="info-box mb-4 text-white text-center fw-semibold">
            Please Select the available slots to<br />reschedule your booking!
          </div>

          <div className="p-3 timing-wrapper">
            <h6 className="fw-bold mb-3">Available Timings</h6>

            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="date-pill d-flex align-items-center px-3 py-2 rounded-pill">
                <span>{currentHistoryData?.date}</span>
                <i className="bi bi-calendar ms-2"></i>
              </div>
            </div>

            <div className="d-flex gap-3 mb-3 small legend-text">
              <span><span className="legend-dot bg-primary"></span> Available</span>
              <span><span className="legend-dot bg-secondary"></span> Unavailable</span>
              <span><span className="legend-dot bg-success"></span> Selected</span>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {availableSlots?.map((slot) => {
                const isSelected = selectedSlotId === slot.slot_id;
                return (
                  <button
                    key={slot.slot_id}
                    onClick={() => {
                      if (slot.slot_status === 1) {
                        setSelectedSlotId(slot.slot_id);
                        setNewSlotTiming(slot.time);
                      }
                    }}
                    disabled={slot.isBooked === true}
                    className={`btn slot-btn rounded-pill py-2 ${isSelected
                      ? "btn-success"
                      : slot.isBooked === true
                        ? "btn-secondary"
                        : "btn-primary"
                      }`}
                  >
                    {slot.time}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-4">
            <p className="fw-semibold mb-1 me-3">Select Mode</p>
            <div className="d-flex mt-2">
              <button
                type="button"
                className={`btn btn-sm rounded-4 px-4 ${active === 0 ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => { console.log("audio"); setSelectMode("audio"); setActive(0) }}
              >
                Audio
              </button>
              <button
                type="button"
                className={`btn btn-sm ms-3 rounded-4 px-4 ${active === 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => { console.log("video"); setSelectMode("video"); setActive(1) }}
              >
                Video
              </button>
            </div>
          </div>
          <div className="d-flex justify-content-between mt-4 gap-3">
            <Button onClick={handleBook} disabled={loading} variant="primary" className="w-50 rounded-pill btn-reschedule">{loading ? "Loading..." : "Reschedule"}</Button>
            <Button variant="danger" className="w-50 rounded-pill btn-decline" onClick={() => {
              getDeclineReaons()
              openDeclineModal()
            }}>Decline</Button>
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

      {/* Decline Modal */}
      <Modal show={isDeclineModalOpen} onHide={closeDeclineModal} centered>
        <Modal.Body
          style={{
            padding: "30px",
            textAlign: "center",
            fontFamily: "sans-serif",
          }}
        >
          <h6 className="mb-3">
            Are you sure want to <span className="text-danger fw-bold" style={{ backgroundColor: 'transparent' }}>Decline</span>?
          </h6>

          <p className="mb-1" style={{ fontWeight: "600" }}>Booking ID: {currentHistoryData?.bookingId}</p>
          <p style={{ fontWeight: "500", color: "#666" }}>{currentHistoryData?.date} | {currentHistoryData?.clinic_name}</p>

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
              {declineReasons && [...new Set(declineReasons.reason)].map((reason, index) => (
                <option key={index} value={reason}>
                  {reason}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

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
    </>
  );
};

export default Call_On_History;