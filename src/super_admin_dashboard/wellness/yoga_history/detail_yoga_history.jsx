import React, { useState } from "react";
import { Form, Button, Table, Modal } from "react-bootstrap";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar";
import "../../../styles/dashboard.css";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import { MdFormatListBulleted } from "react-icons/md";
import { CiFilter } from "react-icons/ci";
import { Link } from "react-router-dom";

const Detail_Yoga_History = () => {
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const handleEditClose = () => setShowEdit(false);
  const handleEditShow = () => setShowEdit(true);

  const handleDeleteClose = () => setShowDelete(false);
  const handleDeleteShow = () => setShowDelete(true);

  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const [selectedRow, setSelectedRow] = useState(null);

  const singleRow = [
    {
      id: 1,
      bookingId: "SOS6331515831",
      date: "16-09-2025",
      slot: "11:00 AM - 07:00 PM",
      academy: "Hari's Turf",
      location: "Ganapathy, Coimbatore",
      status: true,
    },
  ];
  const data = Array(10)
    .fill(singleRow)
    .map((row, index) => ({ ...row, id: index + 1 }));

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="fw-semibold">Yoga</h5>
            <Link
              to="/superadmin/yoga-history-new"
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
              <h6 className="text-white mb-0">Yoga Details</h6>
              <div className="d-flex">
                <Form.Control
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
                  {data.map((row, index) => (
                    <tr key={row.id}>
                      <td className="px-4">{index + 1}</td>
                      <td className="px-4">{row.bookingId}</td>
                      <td className="px-4">{row.date}</td>
                      <td className="px-4">{row.slot}</td>
                      <td className="px-4">{row.academy}</td>
                      <td className="px-4">{row.location}</td>
                      <td className="px-4">
                        {row.status ? (
                          <span className="badge-status accepted">
                            Accepted
                          </span>
                        ) : (
                          <span className="badge-status pending">Pending</span>
                        )}
                      </td>

                      <td className="action-buttons">
                       

                        <Button
                          className="px-2 py-1 action-btn view-btn"
                          onClick={() => {
                            setSelectedRow(row);
                            handleEditShow();
                          }}
                        >
                          <FaEye />
                        </Button>

                        <Button
                          className="px-2 py-1 action-btn delete-btn"
                          onClick={handleDeleteShow}
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="pagination-section">
              <span>1 of 20</span>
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
                  {selectedRow.bookingId}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Date</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.date}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Slot:</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.slot}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Academy</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.academy}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Location</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.location}
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-5 small fw-semibold">Status</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {" "}
                  {selectedRow.status ? (
                    <span className="badge-status accepted">Accepted</span>
                  ) : (
                    <span className="badge-status pending">Pending</span>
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
      <Modal show={showDelete} onHide={handleDeleteClose} centered>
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
      </Modal>
    </div>
  );
};

export default Detail_Yoga_History;
