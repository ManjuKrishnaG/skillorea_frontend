import React, { useState, useEffect } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { FaUpload, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import "../../../styles/dashboard.css";
import { createNewGeneralKnowledge } from "../../../redux/super_admin/generakKnowlegeSlice";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { toastSuccess, toastError } from "../../../utils/toastUtils";
import Sidebar from "../../../layouts/sidebar";

const Career_Add_General_Knowledge = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Get the state from Redux store with safe default values
  const generalKnowledgeState = useSelector(state => state.gkList || {});
  const { loading = false } = generalKnowledgeState;

  // State for image previews
  const [coverImagePreview, setCoverImagePreview] = useState(null);

  const gk_formik = useFormik({
    initialValues: {
      gk_title: "",
      cover_image: null,
      skill_type: "",
      status: 1,
    },

    onSubmit: async (values, { resetForm }) => {
      try {
        setIsSubmitted(true); // Mark form as submitted
        
        const formData = new FormData();
        formData.append("gk_title", values.gk_title);
        
        if (values.cover_image) {
          formData.append("cover_image", values.cover_image);
        }
        
        formData.append("skill_type", values.skill_type);
        formData.append("status", values.status);

        // Dispatch the action and wait for the result
        const result = await dispatch(createNewGeneralKnowledge(formData));
        
        // Check if the action was successful
        if (createNewGeneralKnowledge.fulfilled.match(result)) {
          // Handle success directly here
          toastSuccess(result.payload.message || "General Knowledge Created Successfully!");
          
          // Reset form
          resetForm();
          setCoverImagePreview(null);
          
          // Redirect after a short delay
          setTimeout(() => {
            navigate("/superadmin/general-knowledge");
          }, 1500);
        } else if (createNewGeneralKnowledge.rejected.match(result)) {
          // Handle error directly here
          toastError(result.payload?.message || "Something went wrong. Please try again.");
        }
        
        setIsSubmitted(false);
        
      } catch (error) {
        console.error("Unexpected Error:", error);
        toastError("Something went wrong. Please try again.");
        setIsSubmitted(false);
      }
    },
  });

  // Handle cover image change
  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      gk_formik.setFieldValue("cover_image", file);
      setCoverImagePreview(URL.createObjectURL(file));
    }
  };

  // Handle back button click
  const handleBack = () => {
    navigate("/superadmin/general-knowledge");
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-semibold mb-0">Add General Knowledge</h5>
              <a
                href="/superadmin/general-knowledge"
                className="btn px-3 me-2 py-2"
                style={{
                  background: "#170645",
                  color: "#fff",
                  fontSize: "14px",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleBack();
                }}
              >
                <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
              </a>
            </div>

            <Form onSubmit={gk_formik.handleSubmit}>
              {/* Cover Image */}
              <Row className="mb-3">
                <Col lg={2}>
                  <Form.Label className="fw-semibold">Cover Image *</Form.Label>
                </Col>
                <Col lg={5} className="d-flex align-items-center gap-3">
                  <div className="border rounded-2 p-1" style={{ height: "100px", width: "100px" }}>
                    {coverImagePreview ? (
                      <img
                        src={coverImagePreview}
                        alt="Preview"
                        width={90}
                        height={90}
                        style={{ borderRadius: "4px", objectFit: "cover", width: "100%", height: "100%" }}
                      />
                    ) : (
                      <span className="text-muted small d-flex align-items-center justify-content-center" style={{ height: "100%" }}>
                        No Image
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="coverUpload"
                      className="text-decoration-underline"
                      style={{ color: "#170645", cursor: "pointer" }}
                    >
                      + Upload Image
                    </label>
                    <input
                      type="file"
                      id="coverUpload"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={handleCoverImageChange}
                      required
                    />
                  </div>
                </Col>
              </Row>

              {/* Title */}
              <Row className="mb-3 align-items-center">
                <Col lg={2}>
                  <Form.Label>Title *</Form.Label>
                </Col>
                <Col lg={5}>
                  <Form.Control
                    type="text"
                    placeholder="Enter title"
                    className="form-control-custom"
                    name="gk_title"
                    value={gk_formik.values.gk_title}
                    onChange={gk_formik.handleChange}
                    onBlur={gk_formik.handleBlur}
                    isInvalid={!!gk_formik.errors.gk_title && gk_formik.touched.gk_title}
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    {gk_formik.errors.gk_title}
                  </Form.Control.Feedback>
                </Col>
              </Row>

              {/* Skill Type */}
              <Row className="mb-3 align-items-center">
                <Col lg={2}>
                  <Form.Label>Skill Type *</Form.Label>
                </Col>
                <Col lg={5}>
                  <Form.Control
                    type="text"
                    placeholder="Enter skill type"
                    className="form-control-custom"
                    name="skill_type"
                    value={gk_formik.values.skill_type}
                    onChange={gk_formik.handleChange}
                    onBlur={gk_formik.handleBlur}
                    isInvalid={!!gk_formik.errors.skill_type && gk_formik.touched.skill_type}
                    required
                  />
                  <Form.Control.Feedback type="invalid">
                    {gk_formik.errors.skill_type}
                  </Form.Control.Feedback>
                </Col>
              </Row>

              {/* Buttons */}
              <Row>
                <Col lg={{ span: 5, offset: 2 }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      type="submit"
                      disabled={loading || isSubmitted}
                      style={{
                        padding: '10px 30px',
                        backgroundColor: (loading || isSubmitted) ? '#6c757d' : '#06103B',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: (loading || isSubmitted) ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {(loading || isSubmitted) ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .form-control-custom {
          border: 1px solid #a384d8;
          border-radius: 8px;
          font-size: 14px;
          height: 38px;
          color: #170645;
        }

        .form-control-custom::placeholder {
          color: #b09bcf;
        }

        .form-control-custom:focus {
          border-color: #170645;
          box-shadow: none;
        }

        textarea.form-control-custom {
          height: auto;
        }

        @media (max-width: 991px) {
          .form-control-custom {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
};

export default Career_Add_General_Knowledge;