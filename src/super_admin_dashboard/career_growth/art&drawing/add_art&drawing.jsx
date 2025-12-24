import React, { useState } from "react";
import { Form, Row, Col } from "react-bootstrap";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar";
import "../../../styles/dashboard.css";

const Superadmin_Add_Art_Drawing = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const [coverImage, setCoverImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [formValues, setFormValues] = useState({
    gk_title: "",
    skill_type: "",
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCoverImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Submitted:\nTitle: ${formValues.gk_title}\nSkill: ${formValues.skill_type}`
    );
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
            <h5 className="fw-semibold mb-5">Add Art & Drawing</h5>

            {/* Cover Image */}
            <Row className="mb-3">
              <Col lg={2}>
                <Form.Label className="fw-semibold small">
                  Cover Image
                </Form.Label>
              </Col>
              <Col lg={1}>:</Col>
              <Col lg={5} className="d-flex align-items-center gap-3">
                <div
                  className="border rounded-2 p-1"
                  style={{ height: "100px", width: "100px" }}
                >
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      style={{
                        borderRadius: "4px",
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  ) : (
                    <span
                      className="text-muted small d-flex align-items-center justify-content-center"
                      style={{ height: "100%" }}
                    >
                      No Image
                    </span>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="coverUpload"
                    className="text-decoration-underline small fw-semibold"
                    style={{ color: "#170645", cursor: "pointer" }}
                  >
                    + Upload Image
                  </label>
                  <input
                    type="file"
                    id="coverUpload"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleImageChange}
                  />
                </div>
              </Col>
            </Row>

            {/* Title */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label className="fw-semibold small">Title</Form.Label>
              </Col>
              <Col lg={1}>:</Col>
              <Col lg={5}>
                <Form.Control
                  type="text"
                  placeholder="Art & Drawing 1"
                  className="form-control-custom"
                  name="gk_title"
                  value={formValues.gk_title}
                  onChange={handleChange}
                />
              </Col>
            </Row>
            {/* Upload File */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label className="fw-semibold small">
                  Upload File
                </Form.Label>
              </Col>
              <Col lg={1}>:</Col>
              <Col lg={5}>
                <Form.Control
                  type="file"
                  placeholder="Art & Drawing 1"
                  className="form-control-custom rounded-2"
                  name="gk_title"
                  value={formValues.gk_title}
                  onChange={handleChange}
                />
              </Col>
            </Row>

            {/* Skill Type */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label className="fw-semibold small">
                  Time Duration
                </Form.Label>
              </Col>
              <Col lg={1}>:</Col>
              <Col lg={5}>
                <Form.Control
                  type="text"
                  placeholder="18:00"
                  className="form-control-custom"
                  name="skill_type"
                  value={formValues.skill_type}
                  onChange={handleChange}
                />
              </Col>
            </Row>

            {/* Buttons */}
            <Row className="mt-5">
              <Col lg={{ span: 5, offset: 0 }}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    type="submit"
                    style={{
                      padding: "10px 30px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>

                  <a href="/superadmin/career-growth/art-drawing">
                    <button
                      type="button"
                      style={{
                        padding: "10px 30px",
                        backgroundColor: "white",
                        color: "#111",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                      }}
                    >
                      Back
                    </button>
                  </a>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .form-control-custom {
          border-radius: 8px;
          font-size: 14px !important;
          color: #170645;
        }

        .form-control-custom::placeholder {
          font-size: 14px !important;
        }

        .form-control-custom:focus {
          border-color: #170645;
          box-shadow: none;
        }

      `}</style>
    </div>
  );
};

export default Superadmin_Add_Art_Drawing;
