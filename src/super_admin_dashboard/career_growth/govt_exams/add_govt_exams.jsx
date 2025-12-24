import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { FaUpload } from "react-icons/fa";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";
import { createGovernmentExams } from "../../../redux/student/govexamSlice";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { toastSuccess, toastError } from "../../../utils/toastUtils";
import Sidebar from "../../../layouts/sidebar";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection

const Add_Govt_Exams = () => {
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => setIsToggled(!isToggled);
    const dispatch = useDispatch();
    const navigate = useNavigate(); // Initialize navigate for redirection
    const [previewUrl, setPreviewUrl] = useState(null);
    const [descriptionPreviewUrl, setDescriptionPreviewUrl] = useState(null);

    const govt_formik = useFormik({
        initialValues: {
            skill_type: "",
            topic_title: "",
            // objectives: "", // Removed
            // skills_gain: "", // Removed
            // description_title: "", // Removed
            // description: "", // Removed
            status: 1
        },

        onSubmit: async (values, { resetForm }) => {
            try {
                const formData = new FormData();
                formData.append("skill_type", values.skill_type);
                formData.append("topic_title", values.topic_title);
                // formData.append("objectives", values.objectives); // Removed
                // formData.append("skills_gain", values.skills_gain); // Removed
                // formData.append("description_title", values.description_title); // Removed
                // formData.append("description", values.description); // Removed
                formData.append("status", values.status);
                
                if (values.cover_images) {
                    formData.append("cover_image", values.cover_images);
                }
                
                // if (values.description_images) { // Removed
                //     formData.append("description_image", values.description_images);
                // }

                const result = await dispatch(createGovernmentExams(formData));
                
                if (createGovernmentExams.fulfilled.match(result)) {
                    const { statusCode, message } = result.payload;
                    if (statusCode === 201) {
                        toastSuccess(message || "Government Exam Created Successfully!");
                        resetForm();
                        setPreviewUrl(null);
                        setDescriptionPreviewUrl(null);
                        // Redirect to government exams page after successful submission
                        navigate("/superadmin/government-exams");
                    } else {
                        toastError(message || "Something went wrong. Please try again.");
                    }
                } else if (createGovernmentExams.rejected.match(result)) {
                    toastError(result.payload || "Upload failed.");
                }
            } catch (error) {
                console.error("Unexpected Error:", error);
                toastError("Something went wrong. Please try again.");
            }
        },
    });

    const handleImageChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            if (type === "cover") {
                govt_formik.setFieldValue("cover_images", file);
                setPreviewUrl(URL.createObjectURL(file));
            } 
            // Removed description image handling
            // else if (type === "description") {
            //     govt_formik.setFieldValue("description_images", file);
            //     setDescriptionPreviewUrl(URL.createObjectURL(file));
            // }
        }
    };

    const handleBack = () => {
        // Redirect to government exams page when back button is clicked
        navigate("/superadmin/government-exams");
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />

                <div id="page-content-wrapper">
                    <div className="container mt-4">
                        <h5 className="fw-semibold mb-4">Add Government Exam</h5>
                        
                        <Form onSubmit={govt_formik.handleSubmit}>
                            {/* Cover Image */}
                            <Row className="mb-3">
                                <Col lg={2}>
                                    <Form.Label className="fw-semibold">Cover Image</Form.Label>
                                </Col>
                                <Col lg={5} className="d-flex align-items-center gap-3">
                                    <div className="border rounded-2 p-1" style={{ height: "100px", width: "100px" }}>
                                        {previewUrl ? (
                                            <img
                                                src={previewUrl}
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
                                            onChange={(e) => handleImageChange(e, "cover")}
                                        />
                                    </div>
                                </Col>
                            </Row>
                            
                            {/* Description Image - Removed */}
                            {/* <Row className="mb-3">
                                <Col lg={2}>
                                    <Form.Label className="fw-semibold">Description Image</Form.Label>
                                </Col>
                                <Col lg={5} className="d-flex align-items-center gap-3">
                                    <div className="border rounded-2 p-1" style={{ height: "100px", width: "100px" }}>
                                        {descriptionPreviewUrl ? (
                                            <img
                                                src={descriptionPreviewUrl}
                                                alt="Description Preview"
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
                                            htmlFor="descriptionUpload"
                                            className="text-decoration-underline"
                                            style={{ color: "#170645", cursor: "pointer" }}
                                        >
                                            + Upload Image
                                        </label>
                                        <input
                                            type="file"
                                            id="descriptionUpload"
                                            accept="image/*"
                                            style={{ display: "none" }}
                                            onChange={(e) => handleImageChange(e, "description")}
                                        />
                                    </div>
                                </Col>
                            </Row> */}

                            {/* Skill Type */}
                            <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Skill Type:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter skill type"
                                        className="form-control-custom"
                                        name="skill_type"
                                        value={govt_formik.values.skill_type}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.skill_type && govt_formik.touched.skill_type}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.skill_type}
                                    </Form.Control.Feedback>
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
                                        placeholder="Enter title"
                                        className="form-control-custom"
                                        name="topic_title"
                                        value={govt_formik.values.topic_title}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.topic_title && govt_formik.touched.topic_title}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.topic_title}
                                    </Form.Control.Feedback>
                                </Col>
                            </Row>

                            {/* Objectives - Removed */}
                            {/* <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Objectives:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        placeholder="Enter objectives"
                                        className="form-control-custom"
                                        name="objectives"
                                        value={govt_formik.values.objectives}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.objectives && govt_formik.touched.objectives}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.objectives}
                                    </Form.Control.Feedback>
                                </Col>
                            </Row> */}

                            {/* Skills Gain - Removed */}
                            {/* <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Skills Gain:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        placeholder="Enter skills to gain"
                                        className="form-control-custom"
                                        name="skills_gain"
                                        value={govt_formik.values.skills_gain}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.skills_gain && govt_formik.touched.skills_gain}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.skills_gain}
                                    </Form.Control.Feedback>
                                </Col>
                            </Row> */}

                            {/* Description Title - Removed */}
                            {/* <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Description Title:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter description title"
                                        className="form-control-custom"
                                        name="description_title"
                                        value={govt_formik.values.description_title}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.description_title && govt_formik.touched.description_title}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.description_title}
                                    </Form.Control.Feedback>
                                </Col>
                            </Row> */}

                            {/* Description - Removed */}
                            {/* <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Description:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        placeholder="Enter detailed description"
                                        className="form-control-custom"
                                        name="description"
                                        value={govt_formik.values.description}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                        isInvalid={!!govt_formik.errors.description && govt_formik.touched.description}
                                    />
                                    <Form.Control.Feedback type="invalid">
                                        {govt_formik.errors.description}
                                    </Form.Control.Feedback>
                                </Col>
                            </Row> */}

                            {/* Status */}
                            <Row className="mb-3 align-items-center">
                                <Col lg={2}>
                                    <Form.Label>Status:</Form.Label>
                                </Col>
                                <Col lg={5}>
                                    <Form.Select
                                        className="form-control-custom"
                                        name="status"
                                        value={govt_formik.values.status}
                                        onChange={govt_formik.handleChange}
                                        onBlur={govt_formik.handleBlur}
                                    >
                                        <option value={1}>Active</option>
                                        <option value={2}>Inactive</option>
                                       
                                    </Form.Select>
                                </Col>
                            </Row>

                            {/* Buttons */}
                            <Row>
                                <Col lg={{ span: 5, offset: 0 }}>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <Button
                                            type="submit"
                                            style={{
                                                padding: '10px 30px',
                                                backgroundColor: '#06103B',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                fontWeight: '500',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            Submit
                                        </Button>
                                        <Button
                                            type="button"
                                            style={{
                                                padding: '10px 30px',
                                                backgroundColor: 'white',
                                                color: '#111',
                                                border: '1px solid #d1d5db',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                fontWeight: '500',
                                                cursor: 'pointer'
                                            }}
                                            onClick={handleBack} // Updated to use handleBack function
                                        >
                                            Back
                                        </Button>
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

export default Add_Govt_Exams;