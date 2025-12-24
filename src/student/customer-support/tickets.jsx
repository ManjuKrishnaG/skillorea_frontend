import React, { useState, useEffect } from 'react';
import { FaEye } from 'react-icons/fa';
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Modal, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaSearch, FaFilter, FaSortAmountDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { get_customer_support_tickets } from '../../redux/student/studentSlice.js';
import { useAuth } from '../../hooks/AuthContext.jsx';

const Tickets = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(prev => !prev);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [viewTicket, setViewTicket] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const { customerSupportData, customerSupport_loading, customerSupport_error } = useSelector((state) => state.student);
  const dispatch = useDispatch()
  const { user } = useAuth()

  // Pagination state from API
  const [paginationInfo, setPaginationInfo] = useState({
    totalPages: 1,
    currentPage: 1,
    limit: 10,
    totalActivities: 0
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'Open':
        return 'status-open';
      case 'Resolved':
        return 'status-resolved';
      case 'Unsolved':
        return 'status-unsolved';
      case 'On process':
        return 'status-on-process';
      case 'Pending':
        return 'status-pending';
      default:
        return 'status-default';
    }
  };

  useEffect(() => {
    console.log(searchQuery)
    if(!user?._id) return
    
    const formData = new FormData();
    formData.append("studentId", user?._id)
    formData.append("page", currentPage)
    formData.append("searchQuery", searchQuery)
    
    // Dispatch the action and handle the response
    dispatch(get_customer_support_tickets(formData))
      .then((response) => {
        // Check if the response has the expected structure
        if (response?.payload) {
          const apiData = response.payload;
          
          // Update pagination info from API response
          setPaginationInfo({
            totalPages: apiData.totalPages || 1,
            currentPage: apiData.currentPage || 1,
            limit: apiData.itemsPerPage || 10,
            totalActivities: apiData.totalReports || 0
          });
        }
      })
      .catch((error) => {
        console.error('Error fetching tickets:', error);
      });
  }, [currentPage, searchQuery, user, dispatch]);

  // Alternative approach if the above doesn't work
  // You can also update pagination when customerSupportData changes
  useEffect(() => {
    // If your Redux store includes pagination data along with customerSupportData
    // You can access it here and update paginationInfo
    // This depends on how your Redux store is structured
  }, [customerSupportData]);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= paginationInfo.totalPages && pageNumber !== currentPage && !customerSupport_loading) {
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

  const renderPagination = () => {
    // Only show pagination if there's more than 1 page AND there's data
    if (paginationInfo.totalPages < 1) {
        return null;
    }

    return (
      <div className="pagination mt-3 d-flex justify-content-end align-items-center">
        {/* Previous Button */}
        <button
          className="btn btn-secondary btn-sm mx-1"
          disabled={currentPage === 1 || customerSupport_loading}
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
              disabled={customerSupport_loading}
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
          disabled={currentPage >= paginationInfo.totalPages || customerSupport_loading}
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
          ({paginationInfo.totalActivities} total items)
        </div> */}
      </div>
    );
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-lg-4">
            <div className="mb-4">
              <a
                href="/customer-support"
                className="text-decoration-none text-black"
                style={{ color: "#170645", fontSize: "14px" }}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                <span data-translate data-original="Back">Back</span>
              </a>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Your Tickets</h5>
              <div className="d-flex gap-2">
                <div className="input-group rounded-pill bg-light-subtle" style={{ backgroundColor: "#eeedfd",border: "1px solid #efefef" }}>
                  <span className="input-group-text bg-transparent border-0" style={{ borderBottomLeftRadius: '10px', borderTopLeftRadius: '10px', borderRight: "none" }}>
                    <FaSearch className="text-muted" />
                  </span>
                  <input type="text" className="form-control border-0 bg-transparent" placeholder="Search" onChange={(e) => setSearchQuery(e.target.value)} />
                </div>
                {/* <button className="btn btn-light px-3" style={{ backgroundColor: "#eeedfd" }}>
                  <FaFilter className="text-dark" />
                </button>
                <button className="btn btn-light px-3" style={{ backgroundColor: "#eeedfd" }}>
                  <FaSortAmountDown className="text-dark" />
                </button> */}
              </div>
            </div>
            <div className="rounded-3 overflow-auto" style={{ background: "#f7f7fb", maxWidth: "100%" }}>
              <div style={{ minWidth: "1000px" }}>
                <table className="table table-bordered mb-0 text-center align-middle">
                  <thead className="text-dark small"
                    style={{ background: "linear-gradient(90deg, #e7e8f9, #f1f2fb)", color: "#333" }}>
                    <tr>
                      <th className="border py-3">S.No</th>
                      <th className="border py-3">Date</th>
                      <th className="border py-3">Issue</th>
                      <th className="border py-3">Message</th>
                      <th className="border py-3">Status</th>
                      <th className="border py-3">View</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerSupport_loading ? (
                      <tr>
                        <td colSpan="6" className="text-center py-3">
                           No data found
                        </td>
                      </tr>
                    ) : customerSupportData?.length > 0 ? (
                      <>
                        {customerSupportData.map((ticket, index) => (
                          <tr key={ticket._id} className={index % 2 === 0 ? 'bg-light' : ''}>
                            <td className="border">{((currentPage - 1) * paginationInfo.limit) + index + 1}</td>
                            <td className="border">{ticket.reportDateTime}</td>
                            <td className="border">{ticket.issue}</td>
                            <td className="border">{ticket.message}</td>
                            <td className="border">
                              <span className={`badge ${getStatusClass(ticket.status)}`}>
                                {ticket.status}
                              </span>
                            </td>
                            <td className="border text-center">
                              <Button
                                variant="primary"
                                size="sm"
                                className="text-dark"
                                title="View Ticket"
                                onClick={() => {
                                  setSelectedTicket(ticket);
                                  setViewTicket(ticket);
                                }}
                              >
                                <FaEye className="text-white" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </>
                    ) : customerSupport_error ? (
                      <tr>
                        <td colSpan="6" className="text-center py-3 text-danger">
                         No results
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-3">
                          No data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal */}
            <Modal show={!!selectedTicket} onHide={() => setSelectedTicket(null)} centered>
              <Modal.Header closeButton className="">
                <Modal.Title>Ticket Details</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className="ticket-container">
                  <div className="ticket-header">Ticket ID: {viewTicket?.ticketId}</div>

                  <div className="field-label">Date</div>
                  <div className="field-value">{viewTicket?.reportDateTime?.slice(0, 10)}</div>

                  <div className="field-label">Time</div>
                  <div className="field-value">{viewTicket?.reportDateTime?.slice(11)}</div>

                  <div className="field-label">Issue</div>
                  <div className="field-value">{viewTicket?.issue}</div>

                  <div className="field-label">Message</div>
                  <div className="field-value">{viewTicket?.message}</div>

                  <div className="row mb-4">
                    <div className="col-12 text-center d-flex justify-content-center">
                      <div style={{ background: "#eef0ff", padding: "10px 20px", borderRadius: "12px" }}>
                        <span className="text-muted fw-semibold small">Ticket Status</span><br />
                        <span className="text-primary fw-bold small">{viewTicket?.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Modal.Body>
            </Modal>

            {/* Pagination Footer */}
            <div className="d-flex justify-content-end align-items-center mt-3">
              {renderPagination()}
            </div>

          </div>
        </div>
      </div>
      <style>
        {`
        .ticket-container {
          padding: 16px;
          background-color: #f4f5fa;
          border-radius: 12px;
        }
        .ticket-header {
          font-weight: bold;
          color: #333;
          margin-bottom: 20px;
        }
        .field-label {
          color: #888;
          font-size: 14px;
          margin-bottom: 4px;
        }
        .field-value {
          color: #333;
          font-size: 16px;
          margin-bottom: 16px;
        }
        .ticket-footer {
          display: flex;
          justify-content: flex-end;
          margin-top: 10px;
        }
        .status-container {
          text-align: right;
        }
        .status-label {
          color: #888;
          font-size: 14px;
          display: block;
          margin-bottom: 4px;
        }
        .status-value {
          display: inline-block;
          color: #6050dc;
          font-size: 14px;
        }
        /* Status Classes */
        .status-open {
          background-color: #FFEDD9;
          color: #E77200;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        .status-resolved {
          background-color: #E3FFDE;
          color: #075C11;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        .status-unsolved {
          background-color: #FFE6E6;
          color: #5C0707;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        .status-on-process {
          background-color: #D9E9FF;
          color: #1A4079;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        .status-pending {
          background-color: #D9E9FF;
          color: #1A4079;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        .status-default {
          background-color: #f8f9fa;
          color: #6c757d;
          padding: 6px 8px;
          border-radius: 4px;
          width: 80px;
        }
        `}
      </style>
    </div>
  );
};

export default Tickets;