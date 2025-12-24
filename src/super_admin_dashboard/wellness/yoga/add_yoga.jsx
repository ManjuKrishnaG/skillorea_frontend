import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { FaUpload } from "react-icons/fa";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";
import "../../../styles/dashboard.css";
import { create_yoga_video } from "../../../redux/super_admin/skill_developmentSlice";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { toastSuccess, toastError } from "../../../utils/toastUtils";
import Sidebar from "../../../layouts/sidebar";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

const AddYoga = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Validation Schema
  const validationSchema = Yup.object({
    yoga_video_title: Yup.string()
      .required("Title is required")
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title must be less than 100 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters")
      .max(500, "Description must be less than 500 characters"),
    yoga_video: Yup.mixed()
      .required("Video file is required")
      .test("fileSize", "File size is too large", (value) => {
        if (!value) return true; // Skip if no file (handled by required)
        return value.size <= 500 * 1024 * 1024; // 500MB limit
      })
      .test("fileType", "Unsupported file format", (value) => {
        if (!value) return true; // Skip if no file (handled by required)
        return ["video/mp4", "video/mov", "video/avi", "video/wmv", "video/flv", "video/webm"].includes(value.type);
      }),
    thumbnail: Yup.mixed()
      .required("Thumbnail image is required")
      .test("fileSize", "File size is too large", (value) => {
        if (!value) return true; // Skip if no file (handled by required)
        return value.size <= 5 * 1024 * 1024; // 5MB limit
      })
      .test("fileType", "Unsupported file format", (value) => {
        if (!value) return true; // Skip if no file (handled by required)
        return ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"].includes(value.type);
      }),
  });

  const yoga_formik = useFormik({
    initialValues: {
      yoga_video_title: "",
      description: "",
      yoga_video: null,
      video_time_duration: "",
      thumbnail: null,
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const formData = new FormData();
        formData.append("thumbnail", values.thumbnail);
        formData.append("yoga_video_title", values.yoga_video_title);
        formData.append("description", values.description);
        formData.append("yoga_video", values.yoga_video);
        formData.append("video_time_duration", values.video_time_duration);

        const result = await dispatch(create_yoga_video(formData));
        if (create_yoga_video.fulfilled.match(result)) {
          const { statusCode, message } = result.payload
          if (statusCode === 201) {
            toastSuccess(message || "Yoga Video Created Successfully!");
            resetForm();
            setPreviewUrl(null);
            setTimeout(() => {
              navigate("/superadmin/yoga");
            }, 2000);
          } else {
            toastError(message || "Something went wrong. Please try again.");
          }
        } else if (create_yoga_video.rejected.match(result)) {
          toastError(result.payload || "Upload failed.");
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        toastError("Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      yoga_formik.setFieldValue("thumbnail", file);
      yoga_formik.setFieldTouched("thumbnail", true, false);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleVideoChange = (e) => {
    const file = e.currentTarget.files[0];
    if (file) {
      yoga_formik.setFieldValue("yoga_video", file);
      yoga_formik.setFieldTouched("yoga_video", true, false);

      // Extract duration
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        const durationInSeconds = video.duration;
        const minutes = Math.floor(durationInSeconds / 60);
        const seconds = Math.floor(durationInSeconds % 60);
        const formattedDuration = `00:${String(
          minutes
        ).padStart(2, "0")}:${String(seconds).padStart(
          2,
          "0"
        )}`;
        yoga_formik.setFieldValue(
          "video_time_duration",
          formattedDuration
        );
      };
      video.src = URL.createObjectURL(file);
    }
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
            <h5 className="fw-semibold mb-4">Add Yoga</h5>

            {/* Cover Image */}
            <Row className="mb-3">
              <Col lg={2}>
                <Form.Label className="fw-semibold">Cover Image</Form.Label>
              </Col>
              <Col lg={5} className="d-flex align-items-center gap-3">
                <div
                  className="border rounded-2 p-1"
                  style={{ height: "100px", width: "100px" }}
                >
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      width={90}
                      height={90}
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
                    onChange={handleImageChange}
                  />
                  {yoga_formik.touched.thumbnail && yoga_formik.errors.thumbnail && (
                    <div className="text-danger small mt-1">
                      {yoga_formik.errors.thumbnail}
                    </div>
                  )}
                </div>
              </Col>
            </Row>

            {/* Title */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label>Title:</Form.Label>
              </Col>
              <Col lg={5}>
                <Form.Control
                  type="text"
                  placeholder="yoga video title"
                  className="form-control-custom"
                  name="yoga_video_title"
                  value={yoga_formik.values.yoga_video_title}
                  onChange={yoga_formik.handleChange}
                  onBlur={yoga_formik.handleBlur}
                  isInvalid={
                    !!yoga_formik.errors.yoga_video_title &&
                    yoga_formik.touched.yoga_video_title
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {yoga_formik.errors.yoga_video_title}
                </Form.Control.Feedback>
              </Col>
            </Row>

            {/* Description */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label>Description:</Form.Label>
              </Col>
              <Col lg={5}>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Description"
                  className="form-control-custom"
                  name="description"
                  value={yoga_formik.values.description}
                  onChange={yoga_formik.handleChange}
                  onBlur={yoga_formik.handleBlur}
                  isInvalid={
                    !!yoga_formik.errors.description &&
                    yoga_formik.touched.description
                  }
                />
                <Form.Control.Feedback type="invalid">
                  {yoga_formik.errors.description}
                </Form.Control.Feedback>
              </Col>
            </Row>

            {/* Upload File */}
            <Row className="mb-3 align-items-center">
              <Col lg={2}>
                <Form.Label>Upload Video:</Form.Label>
              </Col>
              <Col lg={5}>
                <div className="input-group">
                  <Form.Control
                    type="file"
                    name="yoga_video"
                    accept="video/*"
                    onChange={handleVideoChange}
                    onBlur={yoga_formik.handleBlur}
                    className="form-control"
                    isInvalid={
                      !!yoga_formik.errors.yoga_video &&
                      yoga_formik.touched.yoga_video
                    }
                  />
                  <span className="input-group-text">
                    <FaUpload />
                  </span>
                </div>
                {yoga_formik.touched.yoga_video && yoga_formik.errors.yoga_video && (
                  <div className="text-danger small mt-1">
                    {yoga_formik.errors.yoga_video}
                  </div>
                )}
              </Col>
            </Row>

            {/* Time Duration */}
            <Row className="mb-4 align-items-center">
              <Col lg={2}>
                <Form.Label>Time Duration:</Form.Label>
              </Col>
              <Col lg={5}>
                <Form.Control
                  type="text"
                  placeholder="18 mins"
                  name="video_time_duration"
                  value={yoga_formik.values.video_time_duration}
                  onChange={yoga_formik.handleChange}
                  onBlur={yoga_formik.handleBlur}
                  className="form-control-custom"
                  readOnly
                />
              </Col>
            </Row>

            {/* Buttons */}
            <Row>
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
                    onClick={(e) => {
                      e.preventDefault();
                      yoga_formik.handleSubmit();
                    }}
                    disabled={yoga_formik.isSubmitting || !yoga_formik.isValid}
                  >
                    {yoga_formik.isSubmitting ? "Submitting..." : "Submit"}
                  </button>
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
                    onClick={() => navigate("/superadmin/yoga")}
                    disabled={yoga_formik.isSubmitting}
                  >
                    Back
                  </button>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <p className="text-dark fw-semibold">Student Detail</p>
              <dl className="row">
                <dt className="col-sm-4 fw-semibold small">Student Name</dt>
                <dd className="col-sm-8 small">John Doe</dd>

                <dt className="col-sm-4 fw-semibold small">Email</dt>
                <dd className="col-sm-8 small">john.doe@example.com</dd>

                <dt className="col-sm-4 fw-semibold small">Gender</dt>
                <dd className="col-sm-8 small">Male</dd>

                <dt className="col-sm-4 fw-semibold small">Mobile Number</dt>
                <dd className="col-sm-8 small">1234567890</dd>
              </dl>
              <div className="w-100 text-center">
                <button
                  className="btn btn-custom mt-3 small px-5"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Close
                </button>
              </div>
            </div>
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

        @media (max-width: 991px) {
          .form-control-custom {
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
};

export default AddYoga;