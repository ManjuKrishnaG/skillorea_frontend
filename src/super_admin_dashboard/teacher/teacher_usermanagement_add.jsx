import React, { useEffect, useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Link } from "react-router-dom";
import { getStudentBoardApi } from "../../api_services/apiService.js";
import { useFormik } from "formik";
import { acRegValidationSchema } from "../../utils/super_admin/super_admin_ValidationSchema.js";

import { useDispatch, useSelector } from "react-redux";
import { regAcademicCoordinator } from "../../redux/super_admin/teacherSlice.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";


const Teacher_Usermanagement_Add = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);
  const [boardList, setBoardList] = useState([]);
  const dispatch = useDispatch()

  const { acCreateLoading } = useSelector((state) => state.Academic_Coordinator)

  useEffect(() => {
    const fetchBoardApi = async () => {
      const response = await getStudentBoardApi();
      setBoardList(response?.data || []);
    };
    fetchBoardApi();
  }, []);

  const registerACFormik = useFormik({
    initialValues: {
      teacher_name: "",
      gender: "",
      teacher_mobile: "",
      email: "",
      boardId: "",
      address: "",
    },
    validationSchema: acRegValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await dispatch(regAcademicCoordinator(values));
        console.log("response", response)
        if(regAcademicCoordinator.fulfilled.match(response)){
          toastSuccess(response?.payload?.message || "Academic coordinator registered Successfully!")
          resetForm()
        }else if(regAcademicCoordinator.rejected.match(response)){
          toastError(response?.payload || "Failed to create Academic coordinator")
        }
        // resetForm();
      } catch (error) {
        console.error("API Error:", error);
      }
    },
  });

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
            <h5 className="fw-semibold mb-4">Add Academic Coordinator</h5>

            <Form onSubmit={registerACFormik.handleSubmit}>
              {/* Teacher Name */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Teacher Name
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Control
                    type="text"
                    name="teacher_name"
                    placeholder="Enter Teacher Name"
                    value={registerACFormik.values.teacher_name}
                    onChange={(e) => {
                      const onlyLetters = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                      registerACFormik.setFieldValue("teacher_name", onlyLetters);
                    }}
                    onBlur={registerACFormik.handleBlur}
                  />
                  {registerACFormik.touched.teacher_name &&
                    registerACFormik.errors.teacher_name && (
                      <small className="text-danger">
                        {registerACFormik.errors.teacher_name}
                      </small>
                    )}
                </Col>
              </Form.Group>

              {/* Email */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  E-mail ID
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter E-mail ID"
                    value={registerACFormik.values.email}
                    onChange={registerACFormik.handleChange}
                    onBlur={registerACFormik.handleBlur}
                  />
                  {registerACFormik.touched.email &&
                    registerACFormik.errors.email && (
                      <small className="text-danger">
                        {registerACFormik.errors.email}
                      </small>
                    )}
                </Col>
              </Form.Group>

              {/* Phone Number */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Phone Number
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Control
                    type="text"
                    name="teacher_mobile"
                    placeholder="Enter Phone Number"
                    value={registerACFormik.values.teacher_mobile}
                    onChange={registerACFormik.handleChange}
                    onBlur={registerACFormik.handleBlur}
                  />
                  {registerACFormik.touched.teacher_mobile &&
                    registerACFormik.errors.teacher_mobile && (
                      <small className="text-danger">
                        {registerACFormik.errors.teacher_mobile}
                      </small>
                    )}
                </Col>
              </Form.Group>

              {/* Gender */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Gender
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Select
                    name="gender"
                    value={registerACFormik.values.gender}
                    onChange={registerACFormik.handleChange}
                    onBlur={registerACFormik.handleBlur}
                  >
                    <option value="">Select Gender</option>
                    {["Male", "Female", "Other"].map((gender, i) => (
                      <option key={i} value={gender}>
                        {gender}
                      </option>
                    ))}
                  </Form.Select>
                  {registerACFormik.touched.gender &&
                    registerACFormik.errors.gender && (
                      <small className="text-danger">
                        {registerACFormik.errors.gender}
                      </small>
                    )}
                </Col>
              </Form.Group>

              {/* Address */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Address
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Control
                    as="textarea"
                    name="address"
                    placeholder="Enter Address"
                    rows={1}
                    value={registerACFormik.values.address}
                    onChange={registerACFormik.handleChange}
                    onBlur={registerACFormik.handleBlur}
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
                  {registerACFormik.touched.address &&
                    registerACFormik.errors.address && (
                      <small className="text-danger">
                        {registerACFormik.errors.address}
                      </small>
                    )}
                </Col>
              </Form.Group>

              {/* Board */}
              <Form.Group as={Row} className="mb-3">
                <Form.Label column sm={2} style={{ fontSize: "14px" }}>
                  Board
                </Form.Label>
                <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                <Col sm={5}>
                  <Form.Select
                    name="boardId"
                    value={registerACFormik.values.boardId}
                    onChange={registerACFormik.handleChange}
                    onBlur={registerACFormik.handleBlur}
                  >
                    <option value="">Select Board</option>
                    {boardList.map((board) => (
                      <option key={board._id} value={board._id}>
                        {board.board_name}
                      </option>
                    ))}
                  </Form.Select>
                  {registerACFormik.touched.boardId &&
                    registerACFormik.errors.boardId && (
                      <small className="text-danger">
                        {registerACFormik.errors.boardId}
                      </small>
                    )}
                </Col>
              </Form.Group>

              


              {/* Buttons */}
              <div className="mt-4 d-flex gap-3">
                <Button
                  type="submit"
                  disabled={acCreateLoading}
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
                  {acCreateLoading ? "Loading..." : "Submit"}
                </Button>
                <Link to="/superadmin/teacher/usermanagement">
                  <Button
                    type="button"
                    disabled={acCreateLoading}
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

export default Teacher_Usermanagement_Add;
