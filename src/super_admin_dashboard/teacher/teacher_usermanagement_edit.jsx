import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { FaUpload } from "react-icons/fa";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Link } from "react-router-dom";

const Teacher_Usermanagement_Edit = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
            <h5 className="fw-semibold mb-4">Edit User</h5>

            <Form>
              {/* Cover Image */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label
                  column
                  sm={2}
                  className="fw-semibold"
                  style={{ fontSize: "14px" }}
                  htmlFor="coverImage"
                >
                  User Image
                </Form.Label>

                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>

                <Col lg={5} className="d-flex align-items-center gap-3">
                  <div
                    className="border rounded-2 p-1"
                    style={{ height: "100px", width: "100px" }}
                  >
                    <img
                      src="https://via.placeholder.com/70x90.png?text=Image"
                      alt="Cover"
                      width={70}
                      height={90}
                      style={{ borderRadius: "4px", objectFit: "cover" }}
                    />
                  </div>

                  <a
                    href="#"
                    className="text-decoration-underline"
                    style={{ color: "#170645" }}
                    id="coverImage"
                  >
                    + Upload Image
                  </a>
                </Col>
              </Form.Group>

              {/* Employee ID */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Employee ID
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="text" placeholder="Enter Employee ID" />
                </Col>
              </Form.Group>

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
                  E-mail ID
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="email" placeholder="Enter E-mail ID" />
                </Col>
              </Form.Group>

              {/* Phone Number */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Phone Number
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="text" placeholder="Enter Phone Number" />
                </Col>
              </Form.Group>

              {/* Qualification */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Qualification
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
                  Address
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control
                    as="textarea"
                    placeholder="Enter Address"
                    rows={1}
                    style={{
                      minHeight: "20px",
                      maxHeight: "200px",
                      resize: "none",
                      scrollbarWidth: "none",
                      fontSize: "14px",
                    }}
                    onInput={(e) => {
                      e.target.style.height = "20px";
                      e.target.style.height = e.target.scrollHeight + "px";
                    }}
                  />
                </Col>
              </Form.Group>

              {/* Language */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Language
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5} className="d-flex align-items-center gap-2">
                  <Form.Control type="text" placeholder="Enter Language" className="w-100" />
                  <div className="w-100 ">
                    <Button
                      type="button"
                      style={{
                        background: "#170645",
                        color: "#fff",
                        border: "none",
                        padding: "6px 12px",
                        fontSize: "12px",
                      }}
                    >
                      <i className="fa fa-plus"></i>
                    
                    <span className="ms-2" style={{ fontSize: "14px" }}>Add more</span></Button>
                  </div>
                </Col>
              </Form.Group>

              {/* Board */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Board
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">
                  :
                </Col>
                <Col sm={5}>
                  <Form.Control type="text" placeholder="Enter Board" />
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
                <Link to="/superadmin/teacher/usermanagement">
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
                </Link>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teacher_Usermanagement_Edit;
