import React, { useState, useRef, useEffect } from "react";
import {
  Form,
  Button,
  Row,
  Col,
  Modal,
  Table,
  Accordion,
} from "react-bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import { CiFilter } from "react-icons/ci";
import { MdFormatListBulleted } from "react-icons/md";
import { Link } from "react-router-dom";

const SuperAdminSkillDevelopment = () => {
  const textareaRef = useRef(null);
  const [comment, setComment] = useState("");
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => setIsToggled(!isToggled);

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

  const handleViewShow = (row) => {
    setSelectedRow(row);
    setShowViewModal(true);
  };
  const handleViewClose = () => setShowViewModal(false);

  const handleDeleteShow = (row) => {
    setSelectedRow(row);
    setShowDeleteModal(true);
  };
  const handleDeleteClose = () => setShowDeleteModal(false);

  const handleDeleteConfirm = () => {
    console.log("Deleted:", selectedRow);
    setShowDeleteModal(false);
  };

  const data = [
    {
      id: 1,
      courseCategory: "Soft Skills",
      courseName: "Public Speaking",
      duration: "1.30 Hours",
      description:
        "Improve your ability to deliver speeches with confidence. Helps you communicate effectively before an audience.",
      lessonCount: "5",
      skills: ["Confidence", "Voice Modulation", "Clarity", "Body Language"],
      lessons: [
        {
          week: "Week 1",
          items: [
            {
              title: "Day 1 - Basics of Speech",
              readFile: "read1.pdf",
              videoFile: "video1.mp4",
            },
            {
              title: "Day 2 - Overcoming Fear",
              readFile: "read2.pdf",
              videoFile: "video2.mp4",
            },
          ],
        },
        {
          week: "Week 2",
          items: [
            {
              title: "Day 1 - Stage Practice",
              readFile: "read3.pdf",
              videoFile: "video3.mp4",
            },
            {
              title: "Day 2 - Presentation Tips",
              readFile: "read4.pdf",
              videoFile: "video4.mp4",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      courseCategory: "Soft Skills",
      courseName: "Creative Writing",
      duration: "2 Hours",
      description:
        "Learn storytelling, writing techniques, and creative expression for blogs and articles.",
      lessonCount: "4",
      skills: ["Creativity", "Grammar", "Narrative Flow", "Editing"],
      lessons: [
        {
          week: "Week 1",
          items: [
            {
              title: "Day 1 - Introduction to Storytelling",
              readFile: "story.pdf",
              videoFile: "video1.mp4",
            },
            {
              title: "Day 2 - Writing Structure",
              readFile: "structure.pdf",
              videoFile: "video2.mp4",
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          <div className="d-flex justify-content-between mb-3">
            <h5 className="fw-semibold">Skill Development</h5>
            <Link
              to="/superadmin/skill-development/add"
              className="text-decoration-none"
            >
              <div className="btn-custom">
                <i className="fa-solid fa-plus text-white"></i> Add Skill
                Development
              </div>
            </Link>
          </div>

          {/* Table */}
          <div>
            <div
              className="d-flex justify-content-between align-items-center rounded-top px-3 py-2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(23,6,69,1) 0%, rgba(9,9,121,1) 71%)",
              }}
            >
              <h6 className="text-white mb-0">Skill Development Details</h6>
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
                    <th>S.No</th>
                    <th>Category</th>
                    <th>Course Name</th>
                    <th>Duration</th>
                    <th>Description</th>
                    <th>Lessons</th>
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
                      <td className="py-0 px-3">{row.courseCategory}</td>
                      <td className="py-0 px-3">{row.courseName}</td>
                      <td className="py-0 px-3">{row.duration}</td>
                      <td className="description-cell py-0 px-3">
                        {row.description}
                      </td>
                      <td className="py-0 px-3">{row.lessonCount}</td>
                      <td className="py-2 px-3">
                        <Button
                          style={{
                            backgroundColor: "#fff3cd",
                            color: "#856404",
                            border: "1px solid #ffeeba",
                            fontSize: "13px",
                          }}
                          onClick={() => handleViewShow(row)}
                        >
                          <FaEye />
                        </Button>
                        <Link to="/superadmin/skill-development/edit">
                          <Button
                            style={{
                              backgroundColor: "#e7f1ff",
                              color: "#004085",
                              border: "1px solid #b8daff",
                              fontSize: "13px",
                              marginLeft: "5px",
                            }}
                          >
                            <FaPen />
                          </Button>
                        </Link>
                        <Button
                          style={{
                            backgroundColor: "#f8d7da",
                            color: "#721c24",
                            border: "1px solid #f5c6cb",
                            fontSize: "13px",
                            marginLeft: "5px",
                          }}
                          onClick={() => handleDeleteShow(row)}
                        >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </div>
      </div>

      {/* VIEW MODAL */}
      <Modal
        show={showViewModal}
        onHide={handleViewClose}
        centered
        size="lg"
        keyboard={false}
      >
        <Modal.Header closeButton style={{ backgroundColor: "#e8e8fe" }}>
          <Modal.Title className="fw-semibold" style={{ color: "#170645" }}>
            Course Detail
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#e8e8fe" }}>
          {selectedRow && (
            <>
              <Row>
                <Col md={6}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Course 1"
                    className="img-fluid rounded me-2"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                    }}
                  />
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Course 2"
                    className="img-fluid rounded"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                    }}
                  />
                </Col>
              </Row>

              <div className="row mt-3">
                <div className="col-12">
                  <div className="row mb-3">
                    <div className="col-3 small fw-semibold">Course Name</div>
                    <div className="col-1">:</div>
                    <div className="col-8 small">{selectedRow.courseName}</div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-3 small fw-semibold">Duration</div>
                    <div className="col-1">:</div>
                    <div className="col-8 small">{selectedRow.duration}</div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-3 small fw-semibold">Description</div>
                    <div className="col-1">:</div>
                    <div className="col-8 small">{selectedRow.description}</div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-3 small fw-semibold">Lesson Count</div>
                    <div className="col-1">:</div>
                    <div className="col-8 small">{selectedRow.lessonCount}</div>
                  </div>
                  <div className="row mb-3 align-items-start mt-2">
                    <div className="col-3 small fw-semibold">
                      Skills You Will Gain
                    </div>
                    <div className="col-1">:</div>
                    <div className="col-8 small">
                      {selectedRow?.skills && selectedRow.skills.length > 0 ? (
                        <ol
                          className="ps-0"
                          style={{
                            listStyleType: "decimal",
                            marginBottom: 0,
                            color: "#000",
                            listStylePosition: "outside",
                          }}
                        >
                          {selectedRow.skills.map((skill, i) => (
                            <li key={i} style={{ marginBottom: "4px" }}>
                              {i + 1}. {skill}
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p className="text-muted mb-0">No skills listed</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h6 className="fw-semibold" style={{ color: "#170645" }}>
                  Lesson Upload Preview
                </h6>
                <Accordion defaultActiveKey="0" className="mt-2">
                  {selectedRow.lessons.map((week, idx) => (
                    <Accordion.Item
                      eventKey={idx.toString()}
                      key={idx}
                      className="mt-3 border-0 rounded-4"
                    >
                      <Accordion.Header className="bg-light fw-semibold">
                        {week.week}
                      </Accordion.Header>
                      <Accordion.Body>
                        {week.items.map((lesson, i) => (
                          <div
                            key={i}
                            className="mb-3 p-2 rounded"
                            style={{
                              background: "#f9f9ff",
                              border: "1px solid #ddd",
                            }}
                          >
                            <div className="row mb-2">
                              <div className="col-3 fw-semibold small">
                                Title
                              </div>
                              <div className="col-1">:</div>
                              <div
                                className="col-8 small"
                                style={{ color: "#070759" }}
                              >
                                {" "}
                                {lesson.title}
                              </div>
                            </div>
                            <div className="row mb-2">
                              <div className="col-3 fw-semibold small">
                                Read File
                              </div>
                              <div className="col-1">:</div>
                              <div
                                className="col-8 small"
                                style={{ color: "#070759" }}
                              >
                                {lesson.readFile}
                              </div>
                            </div>
                            <div className="row mb-2">
                              <div className="col-3 fw-semibold small">
                                Video File
                              </div>
                              <div className="col-1">:</div>
                              <div
                                className="col-8 small"
                                style={{ color: "#070759" }}
                              >
                                {" "}
                                {lesson.videoFile}
                              </div>
                            </div>
                          </div>
                        ))}
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
                </Accordion>
              </div>

              <div className="text-center mt-4">
                <Button
                  onClick={handleViewClose}
                  className="btn btn-custom px-5"
                >
                  Close
                </Button>
              </div>
            </>
          )}
        </Modal.Body>
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        show={showDeleteModal}
        onHide={handleDeleteClose}
        centered
        size="md"
      >
        <Modal.Header closeButton style={{ backgroundColor: "#f4f3ff" }}>
          <Modal.Title
            className="small fw-semibold"
            style={{ color: "#170645" }}
          >
            Delete skill development
          </Modal.Title>
        </Modal.Header>
        <Modal.Body
          className="text-center"
          style={{ backgroundColor: "#f4f3ff", color: "#170645" }}
        >
          <p className="fw-semibold mb-2">Are you sure wanna delete?</p>
          <p className="fw-semibold text-danger mb-3 fs-6">
            "{selectedRow?.courseName}"
          </p>
          <div
            className="alert alert-danger py-2 small"
            style={{
              fontSize: "13px",
              borderRadius: "6px",
            }}
          >
            ⚠️ You cannot remove this data after confirming!
          </div>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <Button
              className="btn-custom px-4"
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
            <Button
              variant="light"
              className="px-4"
              style={{
                border: "1px solid #ccc",
                borderRadius: "5px",
                fontSize: "14px",
              }}
              onClick={handleDeleteClose}
            >
              Cancel
            </Button>
          </div>
        </Modal.Body>
      </Modal>

      <style>{`
      .accordion-button:not(.collapsed){
      background-color: #fff !important;
      color: #000 !important; 
      font-size: 14px !important;
      font-weight: 5 00 !important;
      }
      .accordion-item:.accordion-header .accordion-button {
    font-size: 14px !important;
    }
        .description-cell {
          max-width: 250px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .custom-table th, .custom-table td {
          vertical-align: middle;
        }
         .skill-list {
  list-style-type: decimal !important;
  list-style-position: inside !important;
  padding-left: 16px !important;
  margin: 0 !important;
  color: #000 !important;
}

.skill-list li {
  display: list-item !important;
  margin-bottom: 3px !important;
}


      `}</style>
    </div>
  );
};

export default SuperAdminSkillDevelopment;
