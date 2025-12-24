import React, { useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import { Form, Button, Row, Col } from "react-bootstrap";
import { FaUpload } from "react-icons/fa";

function Live_Class_Schedule_Student() {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const [isAllDay, setIsAllDay] = useState(false);
  const [startDate, setStartDate] = useState("2024-08-01");
  const [startTime, setStartTime] = useState("09:00");
  const [endDate, setEndDate] = useState("2024-08-01");
  const [endTime, setEndTime] = useState("10:00");

  const handleToggle = () => {
    setIsAllDay(!isAllDay);
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            <h5 className="mb-3 fw-bold">Shedule</h5>
            <Form>
              {/* Name */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Name
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="text" placeholder="Enter Name" />
                </Col>
              </Form.Group>

              {/* Email */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Add Subject
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="email" placeholder="Enter Subject" />
                </Col>
              </Form.Group>

              {/* Date and Time Range */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Date & Time
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={9}>
                  <div className="d-flex flex-wrap align-items-center gap-2 ">
                    {/* Start Date */}
                    <Form.Control
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      style={{ width: "150px", fontSize: "14px" }}
                    />

                    {/* Start Time */}
                    {!isAllDay && (
                      <Form.Control
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        style={{ width: "120px", fontSize: "14px" }}
                      />
                    )}

                    {/* "to" text */}
                    <span
                      style={{
                        fontSize: "14px",
                        color: "#6c757d",
                        margin: "0 5px",
                      }}
                    >
                      to
                    </span>

                    {/* End Date */}
                    <Form.Control
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      style={{ width: "150px", fontSize: "14px" }}
                    />

                    {/* End Time */}
                    {!isAllDay && (
                      <Form.Control
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        style={{ width: "120px", fontSize: "14px" }}
                      />
                    )}

                    {/* Toggle Switch */}
                    <div className="d-flex align-items-center ms-3">
                      <button
                        type="button"
                        onClick={handleToggle}
                        className="btn p-0 border-0"
                        style={{
                          width: "44px",
                          height: "24px",
                          backgroundColor: isAllDay ? "#0d6efd" : "#6c757d",
                          borderRadius: "12px",
                          position: "relative",
                          transition: "all 0.3s ease",
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            top: "2px",
                            left: isAllDay ? "22px" : "2px",
                            width: "20px",
                            height: "20px",
                            backgroundColor: "white",
                            borderRadius: "50%",
                            transition: "all 0.3s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          }}
                        />
                      </button>
                      <span
                        className="ms-2"
                        style={{ fontSize: "14px", color: "#495057" }}
                      >
                        All Day
                      </span>
                    </div>
                  </div>
                </Col>
              </Form.Group>

              {/* Qualification */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Grade
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="text" placeholder="Enter Qualification" />
                </Col>
              </Form.Group>

              {/* Address */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Description
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control
                    as="textarea"
                    placeholder="Enter Description"
                    style={{
                      minHeight: "20px",
                      maxHeight: "250px",
                      resize: "none",
                      overflow: "hidden",
                    }}
                    onInput={(e) => {
                      e.target.style.height = "20px";
                      e.target.style.height =
                        Math.min(e.target.scrollHeight, 250) + "px";
                    }}
                  />
                </Col>
              </Form.Group>

              {/* Buttons */}
              <div className="mt-4 d-flex gap-3">
                <Button
                  type="submit"
                  style={{
                    padding: "10px 0",
                    width: "120px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  Update
                </Button>
                <a href="/tuition/live-class">
                  {" "}
                  <Button
                    type="button"
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "white",
                      color: "#111",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    Cancel
                  </Button>
                </a>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Live_Class_Schedule_Student;
