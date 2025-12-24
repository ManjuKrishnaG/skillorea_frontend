import React, { useState, useRef, useEffect } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import "../../styles/dashboard.css";
import { FaEye } from "react-icons/fa";
import { Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { get_all_student_customer_reports, update_customer_report_by_id } from "../../redux/super_admin/customerSupportSuperAdminSlice.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import Pagination from "../../components/pagination";
import { Modal } from "react-bootstrap";
import { toastSuccess, toastError } from "../../utils/toastUtils";


const SuperAdminCustomerSupport = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const savedPageRef = useRef(null);

  const dispatch = useDispatch();

  const {
    customerSupportsReportsData = [],
    loading = false,
    error = null,
    totalPages = 0,
    itemsPerPage = 10,
  } = useSelector((state) => state.customerSupportsReports || {});

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (searchTerm.trim() !== "") {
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
  }, [searchTerm]);

  useEffect(() => {
    dispatch(
      get_all_student_customer_reports({
        page: currentPage,
        limit: 10,
        search: debouncedSearch,
      })
    );
  }, [dispatch, currentPage, debouncedSearch]);

  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const StatusBadge = ({ status }) => {
    const isOpen = status === 1;
    const isResolved = status === 2;

    return (
      <div
        className={`status-badge ${isOpen ? "status-pending" : "status-resolved"
          }`}
      >
        <span
          className={`status-icon ${isOpen ? "icon-pending" : "icon-resolved"}`}
        >
          {isOpen ? "⏱" : "✓"}
        </span>
        <span>{isOpen ? "Open" : "Resolved"}</span>
      </div>
    );
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Fixed function - proper parameter order and usage
  const handleUpdateStatusFun = (ticketId, adminComment, status = 3) => {
    dispatch(
      update_customer_report_by_id({
        ticketId: ticketId,
        adminComment: adminComment,
        status: status,
      })
    ).then((result) => {
      if (result.meta.requestStatus === 'fulfilled') {
        // Refresh the data after successful update
        toastSuccess(result.message || "Ticket Resolved successfully");

        dispatch(
          get_all_student_customer_reports({
            page: currentPage,
            limit: 10,
            search: debouncedSearch,
          })
        );
        handleViewClose(); // Close modal after successful update
      }
    });
  };

  const textareaRef = useRef(null);
  const [comment, setComment] = useState("");

  const handleInput = (e) => {
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 250) + "px";
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 250) + "px";
    }
  }, [comment]);

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleViewClose = () => {
    setShowViewModal(false);
    setSelectedRow(null);
    setComment(""); // Reset comment when closing modal
  };

  const handleViewShow = (row) => {
    setSelectedRow(row);
    setComment(row.adminComment || ""); // Pre-fill existing comment if any
    setShowViewModal(true);
  };

  // Fixed button click handler
  const handleResolveClick = () => {
    if (selectedRow) {
      handleUpdateStatusFun(selectedRow.ticketId, comment, 3);
    }
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="fw-semibold">Customer Support</h5>
          </div>

          <div className="">
            <div
              className="d-flex justify-content-between align-items-center rounded-top px-3 py-2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(23, 6, 69, 1) 0%, rgba(9, 9, 121, 1) 71%)",
              }}
            >
              <h6 className="text-white mb-0">Customer Support List</h6>
              <div className="d-flex gap-1">
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="search-input"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </div>
            </div>

            <div
              className="table-responsive overflow-hidden rounded-bottom-4"
              style={{ background: "#f7f7fb" }}
            >
              {loading && <div className="text-center p-3">Loading...</div>}

              {error && (
                <div className="text-center p-3 text-danger">
                  Error: {error}
                </div>
              )}

              {!loading && !error && (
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
                      <th>S.No</th>
                      <th>Ticket ID</th>
                      <th>Name</th>
                      <th>Date & Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerSupportsReportsData &&
                      customerSupportsReportsData.length > 0 ? (
                      customerSupportsReportsData.map((row, index) => (
                        <tr key={row._id}>
                          <td className="py-0 px-3">
                            {(currentPage - 1) * itemsPerPage + index + 1}
                          </td>
                          <td className="py-0 px-3">{row.ticketId}</td>
                          <td className="py-0 px-3">{row.name || "N/A"}</td>
                          <td className="py-0 px-3">{row.reportDateTime}</td>
                          <td className="py-0 px-3">
                            <StatusBadge status={row.status} />
                          </td>
                          <td className="action-buttons py-2 px-3">
                            <Button
                              className="px-2 py-1"
                              style={{
                                backgroundColor: " #e7f1ff",
                                color: "#004085",
                                border: "1px solid #b8daff",
                                fontSize: "13px",
                              }}
                              onClick={() => handleViewShow(row)}
                            >
                              <FaEye />
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-3">
                          No customer reports found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              )}
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 500;
          gap: 8px;
        }

        .status-badge.status-pending {
          color: #856404;
        }

        .status-badge.status-resolved {
          color: #155724;
        }

        .status-icon {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
        }

        .status-icon.icon-pending {
          background-color: #ffc107;
          color: white;
        }

        .status-icon.icon-resolved {
          background-color: #28a745;
          color: white;
        }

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
      `}</style>

      <Modal
        show={showViewModal}
        onHide={handleViewClose}
        centered
        size="lg"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title
            className="small fw-semibold"
            style={{ color: "#170645" }}
          >
            Customer Support List
          </Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ padding: "20px 30px" }}>
          {selectedRow && (
            <>
              <Row className="mb-3">
                <Col xs={4} className="small fw-semibold" style={{ color: "#170645" }}>
                  Ticket ID
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.ticketId}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col xs={4} className="small fw-semibold" style={{ color: "#170645" }}>
                  Date & Time
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.reportDateTime}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col xs={4} className="small fw-semibold" style={{ color: "#170645" }}>
                  Issue
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.issue}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col
                  xs={4}
                  className="small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  Message
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.message}
                </Col>
              </Row>

              
              {/* ✅ Hide comment + resolved section when status === 3 */}
              {selectedRow.status === 3 && (
                <>
                  <Row className="mb-3">
                <Col
                  xs={4}
                  className="small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  Admin Comments
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.adminComment}
                </Col>
              </Row>
                </>
              )}

              {/* ✅ Hide comment + resolved section when status === 3 */}
              {selectedRow.status !== 3 && (
                <>
                  <h6
                    className="fw-semibold mb-4"
                    style={{
                      marginTop: "20px",
                      marginBottom: "15px",
                      fontSize: "18px",
                    }}
                  >
                    Our Comments
                  </h6>

                  <Row className="mb-3">
                    <Col
                      xs={4}
                      className="small fw-semibold"
                      style={{ color: "#170645" }}
                    >
                      Comment
                    </Col>
                    <Col xs={1}>:</Col>
                    <Col xs={7}>
                      <textarea
                        ref={textareaRef}
                        style={{
                          borderRadius: "6px",
                          fontSize: "14px",
                          overflowY: "auto",
                          resize: "none",
                          width: "100%",
                          padding: "8px",
                          scrollbarWidth: "none",
                        }}
                        className="form-control"
                        rows="3"
                        placeholder="Enter Comments"
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value);
                          handleInput(e);
                        }}
                      />
                    </Col>
                  </Row>

                  <div className="text-center mt-4">
                    <Button
                      className="btn btn-custom px-5 w-100"
                      onClick={handleResolveClick}
                    >
                      Resolved
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </Modal.Body>
      </Modal>

    </div>
  );
};

export default SuperAdminCustomerSupport;