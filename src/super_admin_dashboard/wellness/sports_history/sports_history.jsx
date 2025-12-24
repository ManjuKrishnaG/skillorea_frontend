import React, { useState, useEffect, useRef } from "react";
import { Form, Button, Table, Modal } from "react-bootstrap";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar";
import "../../../styles/dashboard.css";
import { FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import { bookings_history, booking_count } from "../../../redux/super_admin/wellnessSlice";
import { useDispatch, useSelector } from "react-redux";

const Sports_History = () => {
  const [showView, setShowView] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isToggled, setIsToggled] = useState(false);

  const dispatch = useDispatch();

  const { wellnessCountData, wellness, loading, error } = useSelector(
    (state) => state.wellness
  );

  const handleViewShow = (row) => {
    setSelectedRow(row);
    setShowView(true);
  };

  const handleViewClose = () => {
    setShowView(false);
    setSelectedRow(null);
  };

  const fetch_vendor_list = async () => {
    try {
      await dispatch(booking_count());
    } catch (err) {
      console.error("Error fetching wellness", err);
    }
  };

  useEffect(() => {
    fetch_vendor_list();
  }, []);

  useEffect(() => {
    dispatch(
      bookings_history({
        search: searchQuery,
      })
    );
  }, [dispatch, searchQuery]);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-semibold">Student Sports History</h5>
            </div>

            <div className="row g-4 py-3 mb-4">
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
                  <h3 className="fw-bold">{wellnessCountData.totalCount}</h3>
                </div>
              </div>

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
                  <h3 className="fw-bold">{wellnessCountData.todayCount}</h3>
                </div>
              </div>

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
                  <h3 className="fw-bold">{wellnessCountData.currentMonthCount}</h3>
                </div>
              </div>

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
                  <h3 className="fw-bold">{wellnessCountData.currentYearCount}</h3>
                </div>
              </div>
            </div>

            <div className="text-end">
              <Link
                to="/superadmin/sports-history/detail"
                className="btn btn-custom fw-semibold text-decoration-none mb-2"
              >
                View More
              </Link>
            </div>

            <div>
              <div
                className="d-flex justify-content-between align-items-center rounded-top px-3 py-2"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(23, 6, 69, 1) 0%, rgba(9, 9, 121, 1) 71%)",
                }}
              >
                <h6 className="text-white mb-0">Student Sport Details</h6>
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    placeholder="Search"
                    className="search-input me-0"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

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
                    {loading ? (
                      <tr>
                        <td colSpan="8" className="text-center">
                          Loading...
                        </td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="8" className="text-center text-danger">
                          {error}
                        </td>
                      </tr>
                    ) : wellness && wellness.length > 0 ? (
                      wellness.map((row, index) => (
                        <tr key={row.id || index}>
                          <td className="px-4">{index + 1}</td>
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
                              <span className="badge-status rescheduled">Rescheduled</span>
                            )}
                            {row.booking_status === 3 && (
                              <span className="badge-status declined">Declined</span>
                            )}
                          </td>
                          <td className="action-buttons">
                            <Button
                              className="btn btn-primary btn-sm me-1"
                              onClick={() => handleViewShow(row)}
                            >
                              <FaEye />
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center">
                          No records found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>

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
        .badge-status.rescheduled {
          background-color: #e0f2fe;
          color: #0369a1;
          border: 1px solid #0ea5e9;
        }
        .badge-status.declined {
          background-color: #fee2e2;
          color: #991b1b;
          border: 1px solid #ef4444;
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
        .btn-custom-cancel {
          background-color: #170645;
          border-color: #170645;
          color: white;
          min-width: 100px;
        }
        .btn-custom-cancel:hover {
          background-color: #0f0430;
          border-color: #0f0430;
          color: white;
        }
      `}</style>

      <Modal show={showView} onHide={handleViewClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Booking Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRow ? (
            <div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Booking ID</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">{selectedRow.booking_id}</div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Date</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">{selectedRow.booking_date}</div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Slot</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">{selectedRow.slot_time}</div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Academy</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">{selectedRow.academy_name}</div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Location</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">{selectedRow.locality_name}</div>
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
            <p>No details found</p>
          )}
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button onClick={handleViewClose} className="btn-custom-cancel">
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Sports_History;