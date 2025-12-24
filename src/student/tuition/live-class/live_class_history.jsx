import React, { useEffect, useState } from "react";

import { Table, Form, Button, Modal, Row, Col } from "react-bootstrap";
import { Spinner } from "react-bootstrap";

import {
  FaEye,
  FaEdit,
  FaTrash,
  FaFilter,
  FaSearch,
  FaBars,
  FaCalendarAlt,
} from "react-icons/fa";

import { motion } from "framer-motion";

import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";

import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";

import "../../../styles/dashboard.css";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import { useDispatch, useSelector } from "react-redux";
import { meetingHistorylist } from "../../../redux/student/liveClassSlice.js";
import Pagination from "../../../components/pagination.jsx";
import { useDebounce } from "../../../hooks/useDebounce.js";
import { GoSearch } from "react-icons/go";
import BoxLoader from "../../../components/Loader/BoxLoader.jsx";

const Liveclass_history = () => {
  const [loading, setLoading] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const handleEditClose = () => setShowEdit(false);
  const handleEditShow = (meeting) => {
    setSelectedMeeting(meeting);
    setShowEdit(true);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const dispatch = useDispatch();

  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => setIsToggled(!isToggled);

  const meetingHistory = useSelector(
    (state) => state.liveClass.meetingHistoryData?.data || []
  );

  const pagination = useSelector(
    (state) => state.liveClass.meetingHistoryData?.pagination
  );
  const data = ["Yoga 1"];

  useEffect(() => {
    setLoading(true);
    dispatch(
      meetingHistorylist({
        page: Number(currentPage),
        search: debouncedSearch,
      })
    ).finally(() => setLoading(false));
  }, [dispatch, currentPage, debouncedSearch]);

  // useEffect(() => {
  //   if (pagination?.currentPage && pagination.currentPage !== currentPage) {
  //     setCurrentPage(pagination.currentPage);
  //   }
  // }, [pagination]);

  const totalPages = pagination ? pagination.totalPages : 1;

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
              {/* Title */}
              <motion.h5
                className="fw-bold"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Live Class History
              </motion.h5>
              {/* Search and filter */}

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="d-flex justify-content-end align-items-center mb-3">
                  <div className="input-group" style={{ maxWidth: "250px" }}>
                    <Form.Control
                      type="text"
                      placeholder="Search"
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <span className="input-group-text bg-white">
                      <GoSearch />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* End if search and filter */}

            <motion.div
              className="table-responsive rounded-4 border shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Header */}

              {/* Table */}
              <Table hover className="align-middle mb-0">
                <thead className="bg-light text-center">
                  <tr>
                    <th className="small fw-semibold">
                      <div className="d-flex align-items-center gap-2 justify-content-center">
                        {/* <Form.Check type="checkbox" /> */}
                        <span>S.No</span>
                      </div>
                    </th>
                    <th className="text-start small fw-semibold">Title</th>
                    <th className="text-start small fw-semibold">Subject</th>
                    <th className="text-start small fw-semibold">Joined At</th>
                    <th className="text-start small fw-semibold">Board</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      {/* <Spinner animation="border" variant="primary" />
                      <p className="mt-2 small text-muted">Loading...</p> */}
                      <BoxLoader title={"Loading..."} />
                    </td>
                  </tr>
                ) : meetingHistory?.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">
                      No data found
                    </td>
                  </tr>
                ) : (
                  meetingHistory.map((meeting, index) => (
                    <motion.tr
                      key={meeting._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <td className="text-center">
                        {(currentPage - 1) * (pagination?.itemsPerPage || 10) +
                          (index + 1)}
                      </td>
                      <td className="text-start px-3">{meeting.topic}</td>
                      <td className="text-start px-3">{meeting.subject}</td>
                      <td className="text-start px-3">
                        {meeting.joinedAt?.ist}
                      </td>
                      <td className="text-start px-3">{meeting.board}</td>
                      <td className="text-center">
                        <Button
                          variant="primary"
                          size="sm"
                          title="View"
                          onClick={() => handleEditShow(meeting)}
                        >
                          <FaEye />
                        </Button>
                      </td>
                    </motion.tr>
                  ))
                )}
              </Table>
            </motion.div>
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />
          </div>
          <Modal show={showEdit} onHide={handleEditClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>View Details</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              {selectedMeeting && (
                <Form>
                  <Row className="mb-3 g-3">
                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Subject
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.subject || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Title
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.topic || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Board
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.board || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Grade
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.grade || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Start Time
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.startTime || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Date
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.dateString || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                      <Form.Group>
                        <Row>
                          <Col sm="4">
                            <Form.Label className="fw-bold small">
                              Joined At
                            </Form.Label>
                          </Col>
                          <Col sm="1">:</Col>
                          <Col sm="7">
                            <Form.Control
                              type="text"
                              value={selectedMeeting.joinedAt?.ist || ""}
                              readOnly
                            />
                          </Col>
                        </Row>
                      </Form.Group>
                    </Col>
                  </Row>
                </Form>
              )}
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleEditClose}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
      {/* ✅ Custom Switch CSS */}
      <style>{`

        .checkbox {

          display: flex;

          align-items: center;

          justify-content: center;

        }
 
        .checkbox input[type=checkbox] {

          display: none;

        }
 
        .checkbox-container {

          position: relative;

          width: 50px;

          height: 25px;

          border-radius: 12.5px;

          background-color: #ccc;

          transition: background-color 0.3s ease-in-out;

          box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);

          cursor: pointer;

          display: flex;

          align-items: center;

        }
 
        .checkbox input[type=checkbox]:checked + .checkbox-container {

          background-color: #170645;

        }
 
        .mark {

          position: absolute;

          left: 3px;

          top: 3.5px;

          height: 18px;

          width: 18px;

          border-radius: 50%;

          background-color: white;

          transition: all 0.3s ease-in-out;

          box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);

        }
 
        .checkbox input[type=checkbox]:checked + .checkbox-container .mark {

          left: 27px;

        }

      `}</style>
    </div>
  );
};

export default Liveclass_history;
