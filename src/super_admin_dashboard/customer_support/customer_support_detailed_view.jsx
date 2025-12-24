import React, { useState, useRef, useEffect } from "react";
import { Form, Button, Row, Col, Card, Alert, Modal, Badge } from "react-bootstrap";
import { useParams, useNavigate, Link } from "react-router-dom";
import Sidebar from "../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import "../../styles/dashboard.css";
import { FaArrowLeft, FaEye, FaTimes, FaUser, FaEnvelope, FaPhone, FaSchool, FaMapMarkerAlt, FaCalendar, FaIdCard } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { get_customer_report_by_id } from "../../redux/super_admin/customerSupportSuperAdminSlice.js";

const SuperAdminCustomerSupportDetailedView = () => {
  const { customerReportId } = useParams();
  const navigate = useNavigate();
  const textareaRef = useRef(null);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const dispatch = useDispatch();

  const {
    customerSupportsReportsDetailData: currentCustomerReport = null,
    loading = false,
    error = null
  } = useSelector(state => state.customerSupportsReports || {});

  useEffect(() => {
    if (customerReportId) {
      dispatch(get_customer_report_by_id({ customerReportId }));
    }
  }, [dispatch, customerReportId]);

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

  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  // Image preview functions
  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const handleCloseImageModal = () => {
    setShowImageModal(false);
    setSelectedImage("");
  };

  const StatusBadge = ({ status }) => {
    const statusMap = {
      1: { label: "Open", className: "status-pending", icon: "⏱" },
      2: { label: "Resolved", className: "status-resolved", icon: "✓" },
      3: { label: "In Progress", className: "status-progress", icon: "🔄" }
    };

    const statusInfo = statusMap[status] || statusMap[1];

    return (
      <div className={`status-badge ${statusInfo.className}`}>
        <span className={`status-icon icon-${statusInfo.className.replace('status-', '')}`}>
          {statusInfo.icon}
        </span>
        <span>{statusInfo.label}</span>
      </div>
    );
  };

  const handleSubmitComment = async () => {
    if (!comment.trim()) {
      setSubmitMessage("Please enter a comment");
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Comment functionality can be implemented here
      setSubmitMessage("Comment functionality to be implemented");
      setComment("");
      
      // Refresh the report data
      dispatch(get_customer_report_by_id({ customerReportId }));
      
    } catch (error) {
      setSubmitMessage("Error submitting comment: " + (error.message || "Something went wrong"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate('/superadmin/customer-support');
  };

  if (loading) {
    return (
      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div className="container mt-5">
            <div className="text-center p-5">Loading customer support details...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div className="container mt-5">
            <Alert variant="danger" className="text-center">
              Error loading customer support details: {error}
              <br />
              <Button variant="primary" onClick={handleBack} className="mt-3">
                <FaArrowLeft className="me-2" />
                Back to List
              </Button>
            </Alert>
          </div>
        </div>
      </div>
    );
  }

  if (!currentCustomerReport) {
    return (
      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div className="container mt-5">
            <Alert variant="warning" className="text-center">
              Customer support report not found.
              <br />
              <Button variant="primary" onClick={handleBack} className="mt-3">
                <FaArrowLeft className="me-2" />
                Back to List
              </Button>
            </Alert>
          </div>
        </div>
      </div>
    );
  }

  const studentInfo = currentCustomerReport.studentId || {};

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div className="container mt-5">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div className="d-flex align-items-center">
              <Button 
                variant="outline-primary" 
                onClick={handleBack}
                className="me-6"
              >
                <FaArrowLeft className="me-3" />
                Back to List
              </Button>
              <div className="container mt-2" >
                <h4 className="fw-bold mb-1" style={{ color: "#170645" }}>
                  Customer Support Ticket
                </h4>
  
              </div>
            </div>
            <StatusBadge status={currentCustomerReport.status} />
          </div>

          <Row>
            {/* Student Information Card */}
            <Col lg={4} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Header 
                  style={{ 
                    backgroundColor: "#e8e8fe",
                    borderBottom: "2px solid #170645"
                  }}
                  className="d-flex align-items-center"
                >
                  <FaUser className="me-2" style={{ color: "#170645" }} />
                  <h6 className="fw-semibold mb-0" style={{ color: "#170645" }}>
                    Student Information
                  </h6>
                </Card.Header>
                <Card.Body className="p-3">
                  {/* Student Profile Image */}
                  {studentInfo.student_profile_img && (
                    <div className="text-center mb-3">
                      <div 
                        className="student-avatar mx-auto mb-2"
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "50%",
                          backgroundImage: `url(${studentInfo.profileImageUrl})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          border: "3px solid #e8e8fe"
                        }}
                      />
                    </div>
                  )}

                  {/* Student Basic Info */}
                  <div className="student-info-section">
                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Personal Details
                    </h6>
                    
                    <InfoRow 
                      icon={<FaUser />} 
                      label="Name" 
                      value={`${studentInfo.student_first_name || ''} ${studentInfo.student_last_name || ''}`.trim() || "N/A"} 
                    />
                    
                    {/* <InfoRow 
                      icon={<FaIdCard />} 
                      label="Student ID" 
                      value={studentInfo.student_id || "N/A"} 
                    />
                     */}
                    <InfoRow 
                      icon={<FaIdCard />} 
                      label="Skillorea Roll No" 
                      value={studentInfo.skillorea_rollno || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaEnvelope />} 
                      label="Email" 
                      value={studentInfo.student_email || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaPhone />} 
                      label="Mobile" 
                      value={studentInfo.student_mobile_number || "N/A"} 
                    />

                    <hr className="my-3" />

                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Academic Details
                    </h6>

                    <InfoRow 
                      icon={<FaSchool />} 
                      label="School" 
                      value={studentInfo.school_name || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaSchool />} 
                      label="Grade" 
                      value={studentInfo.student_grade_name || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaSchool />} 
                      label="Board" 
                      value={studentInfo.student_board_name || "N/A"} 
                    />
                    
                    {/* <InfoRow 
                      icon={<FaSchool />} 
                      label="Medium" 
                      value={studentInfo.medium || "N/A"} 
                    /> */}
                    
                    {/* <InfoRow 
                      icon={<FaSchool />} 
                      label="Language" 
                      value={studentInfo.langName || "N/A"} 
                    /> */}

                    <hr className="my-3" />

                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Location Details
                    </h6>

                    <InfoRow 
                      icon={<FaMapMarkerAlt />} 
                      label="City" 
                      value={studentInfo.city_name || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaMapMarkerAlt />} 
                      label="State" 
                      value={studentInfo.state_name || "N/A"} 
                    />
                    
                    <InfoRow 
                      icon={<FaMapMarkerAlt />} 
                      label="Country" 
                      value={studentInfo.country_name || "N/A"} 
                    />

                 
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Ticket Details Card */}
            <Col lg={8}>
              <Card className="shadow-sm mb-4">
                <Card.Header 
                  style={{ 
                    backgroundColor: "#e8e8fe",
                    borderBottom: "2px solid #170645"
                  }}
                  className="d-flex align-items-center"
                >
                  <FaIdCard className="me-2" style={{ color: "#170645" }} />
                  <h6 className="fw-semibold mb-0" style={{ color: "#170645" }}>
                    Ticket Details
                  </h6>
                </Card.Header>
                <Card.Body className="p-4">
                  <Row className="mb-4">
                    <Col md={6}>
                      <InfoRow 
                        label="Ticket ID" 
                        value={currentCustomerReport.ticketId || "N/A"} 
                        className="fw-bold"
                        valueColor="#170645"
                      />
                    </Col>
                    <Col md={6}>
                      <InfoRow 
                        label="Report Date & Time" 
                        value={currentCustomerReport.reportDateTime || "N/A"} 
                      />
                    </Col>
                  </Row>

                  {/* Issue Section */}
                  <div className="mb-4">
                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Issue Description
                    </h6>
                    <div 
                      className="issue-content p-3 rounded scrollable-field"
                      style={{ 
                        backgroundColor: "white", 
                        border: "1px solid #dee2e6",
                        minHeight: "120px",
                        maxHeight: "200px",
                        overflowY: "auto"
                      }}
                    >
                      {currentCustomerReport.issue || "No issue description provided"}
                    </div>
                  </div>

                  {/* Message Section */}
                  <div className="mb-4">
                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Detailed Message
                    </h6>
                    <div 
                      className="message-content p-3 rounded scrollable-field"
                      style={{ 
                        backgroundColor: "white", 
                        border: "1px solid #dee2e6",
                        minHeight: "150px",
                        maxHeight: "250px",
                        overflowY: "auto"
                      }}
                    >
                      {currentCustomerReport.message || "No detailed message provided"}
                    </div>
                  </div>

                  {/* Images Section */}
                  {currentCustomerReport.images && currentCustomerReport.images.length > 0 && (
                    <div className="mb-4">
                      <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                        Attached Images ({currentCustomerReport.images.length})
                      </h6>
                      <div className="images-container">
                        <Row>
                          {currentCustomerReport.images.map((imageUrl, index) => (
                            <Col xs={6} md={4} lg={3} key={index} className="mb-3">
                              <Card className="h-100 image-card">
                                <Card.Body className="p-2 text-center">
                                  <div 
                                    className="image-preview d-flex flex-column align-items-center justify-content-center"
                                    style={{ 
                                      height: "120px", 
                                      backgroundColor: "#f8f9fa",
                                      cursor: "pointer",
                                      border: "1px solid #dee2e6",
                                      borderRadius: "4px",
                                      overflow: "hidden",
                                      position: "relative"
                                    }}
                                    onClick={() => handleImageClick(imageUrl)}
                                    title="Click to preview image"
                                  >
                                    <div 
                                      className="image-thumbnail w-100 h-100 d-flex align-items-center justify-content-center"
                                      style={{
                                        backgroundImage: `url(${imageUrl})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat'
                                      }}
                                    >
                                      <div className="image-overlay d-flex align-items-center justify-content-center">
                                        <FaEye className="me-2 text-white" size={20} />
                                        <span className="text-white fw-semibold">Preview</span>
                                      </div>
                                    </div>
                                  </div>
                                  <small className="text-muted mt-2 d-block">
                                    Image {index + 1}
                                  </small>
                                </Card.Body>
                              </Card>
                            </Col>
                          ))}
                        </Row>
                      </div>
                    </div>
                  )}

                  {/* Add Comment Section */}
                  <div className="mt-4 pt-3 border-top">
                    <h6 className="fw-semibold mb-3" style={{ color: "#170645" }}>
                      Add Comment / Update
                    </h6>

                    {submitMessage && (
                      <Alert variant={submitMessage.includes("Error") ? "danger" : "success"} className="py-2">
                        {submitMessage}
                      </Alert>
                    )}

                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold" style={{ color: "#170645" }}>
                        Your Comment
                      </Form.Label>
                      <Form.Control
                        as="textarea"
                        ref={textareaRef}
                        style={{
                          borderRadius: "6px",
                          fontSize: "14px",
                          overflowY: "auto",
                          resize: "none",
                          minHeight: "100px",
                          scrollbarWidth: "none",
                        }}
                        placeholder="Enter your comments or updates here..."
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value);
                          handleInput(e);
                        }}
                      />
                    </Form.Group>

                    <div className="text-end">
                      <Button 
                        className="btn btn-custom px-4" 
                        onClick={handleSubmitComment}
                        disabled={isSubmitting || !comment.trim()}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Comment"}
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* Image Preview Modal */}
      <Modal 
        show={showImageModal} 
        onHide={handleCloseImageModal} 
        size="lg" 
        centered
        className="image-preview-modal"
      >
        <Modal.Header className="d-flex justify-content-between align-items-center">
          <Modal.Title>Image Preview</Modal.Title>
          <Button 
            variant="link" 
            onClick={handleCloseImageModal}
            className="p-0 border-0"
            style={{ color: "#170645" }}
          >
            <FaTimes size={24} />
          </Button>
        </Modal.Header>
        <Modal.Body className="text-center p-0">
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Preview" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                maxHeight: '70vh',
                objectFit: 'contain'
              }}
            />
          )}
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between">
          <Button 
            variant="outline-secondary" 
            onClick={handleCloseImageModal}
          >
            Close
          </Button>
          <Button 
            variant="primary"
            onClick={() => window.open(selectedImage, '_blank')}
          >
            Open Original
          </Button>
        </Modal.Footer>
      </Modal>

      <style>{`
        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          gap: 8px;
        }

        .status-badge.status-pending {
          background-color: #fff3cd;
          color: #856404;
          border: 1px solid #ffeaa7;
        }

        .status-badge.status-resolved {
          background-color: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .status-badge.status-progress {
          background-color: #cce7ff;
          color: #004085;
          border: 1px solid #b3d7ff;
        }

        .status-icon {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
        }

        .status-icon.icon-pending {
          background-color: #ffc107;
          color: white;
        }

        .status-icon.icon-resolved {
          background-color: #28a745;
          color: white;
        }

        .status-icon.icon-progress {
          background-color: #17a2b8;
          color: white;
        }

        .message-content, .issue-content {
          white-space: pre-wrap;
          word-wrap: break-word;
          line-height: 1.6;
        }

        .scrollable-field {
          scrollbar-width: thin;
          scrollbar-color: #c1c1c1 #f1f1f1;
        }

        .scrollable-field::-webkit-scrollbar {
          width: 6px;
        }

        .scrollable-field::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }

        .scrollable-field::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }

        .scrollable-field::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }

        .btn-custom {
          background: linear-gradient(90deg, rgba(23, 6, 69, 1) 0%, rgba(9, 9, 121, 1) 71%);
          border: none;
          color: white;
          font-weight: 500;
        }

        .btn-custom:hover {
          background: linear-gradient(90deg, rgba(23, 6, 69, 0.9) 0%, rgba(9, 9, 121, 0.9) 71%);
          color: white;
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        .btn-custom:disabled {
          background: #6c757d;
          transform: none;
          box-shadow: none;
        }

        .image-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          transition: all 0.3s ease;
        }

        .image-preview:hover .image-overlay {
          opacity: 1;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(23, 6, 69, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .image-thumbnail {
          transition: transform 0.3s ease;
        }

        .image-preview:hover .image-thumbnail {
          transform: scale(1.05);
        }

        .image-preview-modal .modal-header {
          background-color: #e8e8fe;
          border-bottom: 2px solid #170645;
        }

        .image-preview-modal .modal-title {
          color: #170645;
          font-weight: 600;
        }

        .student-info-section .info-row {
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #f0f0f0;
        }

        .student-info-section .info-row:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }
      `}</style>
    </div>
  );
};

// Reusable InfoRow component for consistent information display
const InfoRow = ({ icon, label, value, className = "", valueColor = "#666" }) => (
  <div className={`info-row d-flex align-items-start ${className}`}>
    {icon && <span className="me-2 mt-1" style={{ color: "#170645", minWidth: "16px" }}>{icon}</span>}
    <div className="d-flex justify-content-between w-100">
      <span className="fw-semibold me-2" style={{ color: "#170645", minWidth: "120px" }}>
        {label}:
      </span>
      <span 
        className="text-end flex-grow-1" 
        style={{ 
          color: valueColor,
          wordBreak: "break-word"
        }}
      >
        {value}
      </span>
    </div>
  </div>
);

export default SuperAdminCustomerSupportDetailedView;