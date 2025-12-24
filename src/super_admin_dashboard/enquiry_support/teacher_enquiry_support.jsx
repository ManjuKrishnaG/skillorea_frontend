import React, { useState, useRef, useEffect } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { Table } from "react-bootstrap";
import { MdFormatListBulleted } from "react-icons/md";
import { CiFilter } from "react-icons/ci";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";

const SuperAdminTeacherEnquirySupport = () => {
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
  };

  const handleViewShow = (row) => {
    setSelectedRow(row);
    setShowViewModal(true);
  };

  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const data = [
    {
      id: 1,
      name: "Duane Orn",
      date: "02-04-2025",
      mobile: "550.601.8374",
      email: "Duane.Orn@hotmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 2,
      name: "Carla Grady",
      date: "02-04-2025",
      mobile: "488.754.4451 x2082",
      email: "Carla77@gmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 3,
      name: "Henry Beahan",
      date: "02-04-2025",
      mobile: "286-444-3608 x348",
      email: "Henry_Beahan@yahoo.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 4,
      name: "Desiree Pacocha",
      date: "02-04-2025",
      mobile: "569-927-3357 x8802",
      email: "Desiree_Pacocha47@hotmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 5,
      name: "Johnny Purdy-Bruen",
      date: "02-04-2025",
      mobile: "1-578-487-1340",
      email: "Johnny32@yahoo.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 6,
      name: "Evelyn McDermott",
      date: "02-04-2025",
      mobile: "(944) 337-6374 x8175",
      email: "EvelynMcDermott@gmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 7,
      name: "Karl Feil",
      date: "02-04-2025",
      mobile: "1-462-815-9174 x9303",
      email: "Karl_Feil93@yahoo.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 8,
      name: "Erma Walter",
      date: "02-04-2025",
      mobile: "340-265-0570",
      email: "Erma_Walter@hotmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 9,
      name: "Bernard Lebsack",
      date: "02-04-2025",
      mobile: "900.475.5783 x968",
      email: "Bernard.Lebsack@yahoo.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
    {
      id: 10,
      name: "Judith Haag",
      date: "02-04-2025",
      mobile: "(944) 927-0675",
      email: "Judith_Haag@hotmail.com",
      message: "Lorem ipsum dolor sit amet consectetur.",
    },
  ];

  const StatusBadge = ({ status }) => {
    const isPending = status === "pending";

    return (
      <div
        className={`status-badge ${
          isPending ? "status-pending" : "status-resolved"
        }`}
      >
        <span
          className={`status-icon ${
            isPending ? "icon-pending" : "icon-resolved"
          }`}
        >
          {isPending ? "⏱" : "✓"}
        </span>
        <span>{isPending ? "Pending" : "Resolved"}</span>
      </div>
    );
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="fw-semibold">Teacher Enquiry Support</h5>
          </div>

          <div className="">
            <div
              className="d-flex justify-content-between align-items-center rounded-top px-3 py-2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(23, 6, 69, 1) 0%, rgba(9, 9, 121, 1) 71%)",
              }}
            >
              <h6 className="text-white mb-0">Teacher Enquiry Support List</h6>
              <div className="d-flex gap-1">
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="search-input"
                />
                <Button
                  variant="light"
                  className="filter-btn px-2 py-1 rounded-3"
                >
                  <CiFilter />
                </Button>
                <Button
                  variant="light"
                  className="filter-btn px-2 py-1 rounded-3"
                >
                  <MdFormatListBulleted />
                </Button>
              </div>
            </div>

            <div
              className="table-responsive overflow-hidden rounded-bottom-4 mb-5"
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
                    <th>
                      <div className="d-flex">
                        <Form.Check type="checkbox" />
                        S.No
                      </div>
                    </th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Mobile Number </th>
                    <th>Email ID</th>
                    <th>Message</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, index) => (
                    <tr key={row.id}>
                      <td className="py-0 px-3">
                        <div className="d-flex">
                          <Form.Check type="checkbox" />
                          {index + 1}
                        </div>
                      </td>
                      <td className="py-0 px-3">{row.name}</td>
                      <td className="py-0 px-3">{row.date}</td>
                      <td className="py-0 px-3">550.601.8374</td>
                      <td className="py-0 px-3">
                        <div className="message-cell">
                          {row.issue}@gmail.com
                        </div>
                      </td>
                      <td className="py-0 px-3">{row.message}</td>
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
                  ))}
                </tbody>
              </Table>
            </div>

            {/* <div className="pagination-section">
              <span>1 of 20</span>
            </div> */}
          </div>
        </div>
      </div>

      <style>{`

    .message-cell {
    max-width: 250px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    }

       .custom-table {
        border: 1px solid #e6e6e6 !important;
    border-radius: 0px !important;
        overflow: hidden !important;
    }

    .table-container {
    background: white !important;
    padding: 20px;
    border-radius: 8px;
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

    .add-btn {
    background-color: #002b80;
    border: none;
    }

    .filter-btn {
    background-color: white;
    border: 1px solid #ccc;
    }

    .pagination-section {
    text-align: right;
    margin-top: 10px;
    }


        `}</style>

      <Modal
        show={showViewModal}
        onHide={handleViewClose}
        centered
        size="md"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title
            className="small fw-semibold"
            style={{ color: "#170645" }}
          >
            Teacher Enquiry Support List
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: "20px 30px" }}>
          {selectedRow && (
            <>
              <Row className="mb-3">
                <Col
                  xs={4}
                  className="small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  Student ID
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.studentId}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col
                  xs={4}
                  className="small fw-semibold"
                  style={{ color: "#170645" }}
                >
                  Date
                </Col>
                <Col xs={1}>:</Col>
                <Col xs={7} className="small" style={{ color: "#666" }}>
                  {selectedRow.date}
                </Col>
              </Row>

              <Row className="mb-3">
                <Col
                  xs={4}
                  className="small fw-semibold"
                  style={{ color: "#170645" }}
                >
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

              <h6
                className="fw-semibold"
                style={{
                  marginTop: "20px",
                  marginBottom: "30px",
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
                  <p className="small" style={{ color: "#666" }}>
                    Lorem ipsum dolor sit amet consectetur. Magna faucibus ac eu
                    natoque feugiat in mauris ipsum feugiat. Augue diam elit
                    odio convallis vivamus in auctor vitae tortor. Massa
                    pharetra porta morbi neque facilisis blandit neque
                    malesuada.
                  </p>
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default SuperAdminTeacherEnquirySupport;
