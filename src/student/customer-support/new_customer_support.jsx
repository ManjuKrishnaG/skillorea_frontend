import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { FaPhone, FaComments, FaEnvelope } from "react-icons/fa";
import { Row, Col, Form, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { useFormik } from 'formik';
import { create_customer_support_Schema } from "../../utils/validationSchemas.js";
import { get_issue_list_data, create_customer_support_data } from "../../redux/student/studentSlice.js";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { changeLanguageAsync } from "../../redux/student/languageSlice.js";

const New_Customer_Support = () => {
    const { translations } = useSelector((state) => state.language);
  
  const [isToggled, setIsToggled] = React.useState(false);
  const dispatch = useDispatch();
  const [Issue_list, setIssueList]= useState([]);
  const { user, fetchUser, loading: authLoading } = useAuth();
  const [attemptsLeft, setAttemptsLeft] = React.useState(3);
  const navigate = useNavigate();

   const [loading, setLoading] = useState(false);

   useEffect(() => {
           const fetch_Issue_List_Data = async () => {
             try {
               const response = await dispatch(get_issue_list_data());
               setIssueList(response?.payload || []);
             } catch (error) {
               console.error('Error fetching issue list:', error);
             }
           };
       
           fetch_Issue_List_Data();
         }, [dispatch]);
  
    const formik = useFormik({
        initialValues: {
          name: user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : '',
          email: user?.email || '',
          mobile: user?.student_mobile_number || '',
          issue: '',
          message: '',
          studentId: user?._id || user?.id || ''  
        },
        validationSchema: create_customer_support_Schema,
        
        onSubmit: async (values, { resetForm }) => {
          try {           
            setLoading(true);
            const formData = new FormData();
            formData.append("name", values.name);
            formData.append("email", values.email);
            formData.append("mobile", values.mobile);
            formData.append("issue", values.issue);
            formData.append("message", values.message);
            formData.append("studentId", user?._id || user?.id);        
          
            const result = await dispatch(create_customer_support_data(formData));
      
            if (create_customer_support_data.fulfilled.match(result)) {
              const { statusCode, message } = result.payload;             
              if (statusCode === 201) {
                resetForm(); 
                toastSuccess(message || "Support request submitted successfully.");

                setTimeout(() => {
                  navigate("/your-tickets")
                }, 2000)
              } else if (statusCode === 401) {
                if (message.includes("Email already exists")) {
                  toastError("Email already exists.");
                  formik.setFieldValue("email", "");
                } else if (message.includes("Mobile number already exists")) {
                  toastError("Mobile number already exists.");
                  formik.setFieldValue("mobile", "");
                } else {
                  toastError(message || "Failed to submit support request.");
                }
              } else if (statusCode === 500) {
                toastError(message || "Something went wrong. Please try again.");
              } else {
                toastError(message || "Failed to submit support request.");
              }
      
            } else if (create_customer_support_data.rejected.match(result)) {
              const { statusCode, message } = result.payload || {};
              toastError(message || "Failed to submit support request.");
            }
      
          } catch (error) {
            console.error("Unexpected Error:", error);
          } finally {
            setLoading(false);
          }
        },
    });

    // Update form values when user data is available
    useEffect(() => {
        if (user) {
            const fullName = `${user.first_name || ''} ${user.last_name || ''}`.trim();
            formik.setValues({
                ...formik.values,
                name: fullName,
                email: user.email || '',
                mobile: user.student_mobile_number || '',
                studentId: user._id || user.id || ''
            });
        }
    }, [user]);

    useEffect(() => {
        if (translations) {
          setTimeout(() => {
            document.querySelectorAll("[data-translate]").forEach((element) => {
              const originalText =
                element.getAttribute("data-original") || element.innerText.trim();
              const translationsArray = Array.isArray(translations)
                ? translations
                : Object.values(translations || {});
              const translationEntry = translationsArray.find(
                (t) =>
                  t.original.trim().toLowerCase() ===
                  originalText.trim().toLowerCase()
              );
              if (translationEntry) {
                element.innerText = translationEntry.translated;
              }
            });
          }, 50);
        }
      }, [translations]);

  // Show loading while auth is loading
  if (authLoading) {
    return (
      <div className="dashboard">
        <Navbar toggleSidebar={() => setIsToggled((prev) => !prev)} />
        <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
          <div>Loading user data...</div>
        </div>
      </div>
    );
  }


  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={() => setIsToggled((prev) => !prev)} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid my-5">
              <div className="my-1 text-center d-flex justify-content-between">
                <p className="fw-bold fs-5" style={{ color: "#170645" }}>
                  <span data-translate>Customer Support</span>
                </p>
                <div className="text-center">
                  <Link
                    to="/your-tickets"
                    className="btn btn-custom rounded-2 px-4 me-2 py-2"
                   
                  >
                    <span data-translate data-original="Your Tickets">
                      Your Tickets
                    </span>
                  </Link>
                </div>
              </div>
              <Row className="rounded-3 bg-white">
                {/* Left Side - Contact Info */}
                <Col md={5} className="pe-md-5 mb-4 mb-md-0">
                  <p className="text-muted mb-4 small lh-lg" data-translate data-original="We're here to answer any queries you may have about Skillorea. For immediate assistance, please fill out the form provided or contact us directly by phone or email. Our team is dedicated to providing you with a smooth and productive learning experience.">
                    We're here to answer any queries you may have about Skillorea. For immediate assistance, please fill out the form provided or contact us directly by phone or email. Our team is dedicated to providing you with a smooth and productive learning experience.
                  </p>

                  <div className="d-flex align-items-center mb-3">
                    <div className="icon-circle me-3">
                      <FaPhone />
                    </div>
                    <a
                      href="tel: +91 99 40 50 60 90"
                      className="small text-decoration-none text-dark"
                    >
                      {" "}
                      +91 99 40 50 60 90{" "}
                    </a>
                  </div>

                  <div className="d-flex align-items-center mb-3">
                    <div className="icon-circle me-3">
                      <FaEnvelope />
                    </div>
                    <a
                      href="mailto:EMAIL?cc=ANOTHER_EMAIL&bcc=ANOTHER_EMAIL&subject=SUBJECT&body=Demo email"
                      className="small text-decoration-none text-dark"
                    >
                      info@skillorea.com
                    </a>
                  </div>
                </Col>

                {/* Right Side - Form */}
                <Col md={7}>
                  <Form onSubmit={formik.handleSubmit}>
                    <Row>
                      <Col md={6} className="mb-3">
                        <label className="small mb-2">
                            <span data-translate data-original="Name">Name</span>
                            <span className="text-danger ms-1 fs-6">*</span>
                          </label>

                        <Form.Control
                          className="form-control form-control-lg readonly-input"
                          type="text"
                          placeholder="Your Name"
                          name="name"
                          value={formik.values.name}
                          readOnly
                        />
                       {formik.errors.name && formik.touched.name && <p className="text-danger text-start my-1">{formik.errors.name}</p>}

                      </Col>
                      <Col md={6} className="mb-3">
                        <label htmlFor="" className="small mb-2">
                            <span data-translate data-original="Mobile Number">Mobile Number</span>
                            <span className="text-danger fs-6 ms-1">*</span>
                          </label>

                        <div className="input-group">
                          <span
                            className="input-group-text bg-white align-items-center"
                            style={{
                              fontSize: "1rem",
                              padding: "0.5rem 0.75rem",
                            }}
                          >
                            <img
                              src="/assets/images/flag.png"
                              className="me-1"
                              style={{ width: "20px" }}
                              alt=""
                            />
                            +91
                          </span>
                          <input
                            type="text"
                            className="form-control readonly-input"
                            placeholder="Enter Mobile number"
                            name="mobile"                          
                            value={formik.values.mobile}
                            readOnly
                            maxLength={10}
                          />
                        </div>
                         {formik.errors.mobile && formik.touched.mobile && <p className="text-danger text-start my-1">{formik.errors.mobile}</p>}
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6} className="mb-3">
                        <label htmlFor="" className="small mb-2">
                          <span data-translate data-original="Email">Email</span>
                          <span className="text-danger fs-6 ms-1">*</span>
                        </label>

                        <Form.Control
                          className="form-control form-control-lg readonly-input"
                          type="email"
                          placeholder="Email address"
                          name="email"
                          value={formik.values.email}
                          readOnly
                        />
                        {formik.errors.email && formik.touched.email && <p className="text-danger text-start my-1">{formik.errors.email}</p>}

                      </Col>
                      <Col md={6} className="mb-3">
                        <label htmlFor="" className="small mb-2">
                          <span data-translate data-original="Issue">Issue</span>
                          <span className="text-danger fs-6 ms-1">*</span>
                        </label>

                        <Form.Select 
                          className="py-2 rounded-3"
                          name="issue"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.issue}
                        >
                          <option value=""><span data-translate data-original="Select an issue">Select an issue</span></option>
                          {Issue_list.map((issueItem) => (
                          <option key={issueItem._id} value={issueItem.issue}>
                              {issueItem.issue}
                          </option>
                            ))}
                        </Form.Select>
                        {formik.errors.issue && formik.touched.issue && <p className="text-danger text-start my-1">{formik.errors.issue}</p>}

                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <label htmlFor="" className="small mb-2">
                        <span data-translate data-original="Notes">Notes</span>
                        <span className="text-danger fs-6 ms-1">*</span>
                      </label>

                      <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Enter a notes"
                        maxLength={200}
                        name="message"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.message}
                      />
                      {formik.errors.message && formik.touched.message && <p className="text-danger text-start my-1">{formik.errors.message}</p>}

                    </Form.Group>

                    <Button
                      type="submit"
                      className="w-100"
                      style={{
                        padding: "10px 0",
                        backgroundColor: "#070759",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.7 : 1,
                      }}
                      disabled={loading}
                    >
                       {loading ? "Processing please wait..." : <span data-translate>Send a request</span>}                   
                    </Button>
                  </Form>
                </Col>
              </Row>
            </div>{" "}
          </div>
        </div>
      </div>
      <style>
        {`
        .icon-circle {
  width: 40px;
  height: 40px;
  background-color: #f2f2f2 !important;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2b2b2b;
  font-size: 16px;
  box-shadow: 4.0px 3.0px 8.0px hsl(0deg 0% 0% / 0.20);
}



.readonly-input {
  background-color: #f8f9fa !important;
  cursor: not-allowed !important;
  color: #6c757d !important;
}
`}
      </style>
    </>
  );
};

export default New_Customer_Support;