import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";

import {
  gradedatalist,
  gradeDelete,
  gradeUpdate,
} from "../../redux/super_admin/gradesuperadminSlice.js";
import { data, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { gradeValidationSchema } from "../../utils/validationSchemas.js";
import { toast } from "react-toastify";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import Sidebar from "../../layouts/sidebar.jsx";

const View_Grade = () => {
  const [searchItem, setSearchItem] = useState("")
  const [selectedGrade, setSelectedGrade] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const { data: grades = [], loading, error } = useSelector((state) => state.grades || {});
  const {
    grades = [],
    loading,
    error,
  } = useSelector((state) => state.grade || {});

  const filteredGrade = grades.filter(grade =>
    grade.grade_name.toLowerCase().includes(searchItem.toLowerCase())
  )

  console.log(grades, "grades data from redux");

  const handleSeach = (e) => {
    setSearchItem(e.target.value)
    setCurrentPage(1);
  }

  const handleDeleteClick = (grade) => {
    setSelectedGrade(grade);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const indexLastGrade = currentPage * itemsPerPage;
  const indexFirstGrade = indexLastGrade - itemsPerPage;
  const currentGrades = filteredGrade.slice(indexFirstGrade, indexLastGrade);
  const totalPages = Math.ceil(grades.length / itemsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const updateGrade_formik = useFormik({
    initialValues: {
      grade_name: selectedGrade ? selectedGrade.grade_name : "",
      description: selectedGrade ? selectedGrade.description : "",
    },
    validationSchema: gradeValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        const result = await dispatch(
          gradeUpdate({ id: selectedGrade._id, updatedData: values })
        );
        if (result.error) {
          toastError(result.error?.message || "Action failed!");
          return;
        }
        const { statusCode, message } = result.payload || {};
        if (statusCode === 201 || statusCode === 200) {
          toastSuccess(message || "Grade created successfully!");
          setTimeout(() => {
            navigate("/superadmin/grade/list");
            dispatch(setLoading(false));
          }, 2000);
        } else {
          toastError(message || "Something went wrong.");
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        toastError("Something went wrong. Please try again.");
      }
    },
  });


 useEffect(() => {
  dispatch(gradedatalist({ page: currentPage, limit: itemsPerPage, search: searchItem }));
}, [dispatch, currentPage, itemsPerPage, searchItem]);


  const deleteGrade = async (grade) => {
    try {
      const response = await dispatch(gradeDelete(grade));
      if (response.payload.statusCode === 201) {
        toast.success(response.payload.message || "Grade marked as deleted successfully");
        const modalElement = document.getElementById("deleteModal");
        const modal = new window.bootstrap.Modal(modalElement);
        modal.hide();
        navigate("/superadmin/grade/list");
        dispatch(setLoading(false));
        dispatch(gradedatalist()); // Refresh the grade list
      } else {
        toast.error(response.payload.message || "Failed to delete grade!");
      }
    } catch (error) {
      toast.error(error.payload.message || "Something went wrong!");
    }
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Grade Management</p>
              {/* <div className="text-center">
                <a
                  href="/superadmin/grade/add_grade"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i> Add Grade
                </a>
              </div> */}
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Grade Details</p>
                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                    value={searchItem}
                    onChange={handleSeach}
                  />
                  <button className="btn btn-light me-2">
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small">S.No</th>
                      <th className="p-2 text-dark small">Grade Name</th>
                      <th className="p-2 text-dark small">Status</th>
                      {/* <th className="p-2 text-dark small">Actions</th> */}
                      {/* <th className="p-2 text-dark small">Description</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="3" className="text-center">
                          Loading...
                        </td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="3" className="text-center text-danger">
                          {error}
                        </td>
                      </tr>
                    ) : currentGrades.length > 0 ? (
                      currentGrades.map((grade, index) => (
                        <tr key={index}>
                          <td>{indexFirstGrade + index + 1}</td>
                          <td>{grade.grade_name}</td>
                          <td>
                            <span className={`badge ${grade.status === 1 ? "bg-success" : "bg-danger"}`}>
                              {grade.status === 1 ? "Active" : "Inactive"}
                            </span>
                          </td>

                          <td>
                            {/* <a
                                        data-bs-toggle="modal"
                                        data-bs-target="#exampleModal"
                                        className="btn btn-primary btn-sm"
                                      >
                                        <i className="fas fa-eye"></i>
                                      </a> */}
                            {/* <a
                                        data-bs-toggle="modal"
                                        data-bs-target="#EditModal"
                                        className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                                        onClick={() => setSelectedGrade(grade)}
                                      >
                                        <i className="fas fa-edit"></i>
                                      </a> */}
                            {/* <a
                              data-bs-toggle="modal"
                              data-bs-target="#deleteModal"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteClick(grade)}
                            >
                              <i className="fas fa-trash"></i>
                            </a> */}
                          </td>

                          {/* <td>{grade.description ? grade.description : "-"}</td> */}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center">
                          No grades found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="d-flex justify-content-end align-items-center me-4 mt-4">
              <ul className="pagination pagination-sm">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <a className="page-link" href="#" onClick={handlePrev}>
                    Previous
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    {currentPage}
                  </a>
                </li>
                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""
                    }`}
                >
                  <a className="page-link" href="#" onClick={handleNext}>
                    Next
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div
          class="modal fade"
          id="EditModal"
          tabindex="-1"
          aria-labelledby="EditModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-body">
                <p class="text-dark fw-semibold">Edit Grade</p>
                <form
                  onSubmit={updateGrade_formik.handleSubmit}
                  className="px-4 py-2"
                >
                  <div>
                    <div class="mb-3 row">
                      <label
                        class="col-sm-4 col-form-label"
                        style={{ fontSize: "15px" }}
                      >
                        Grade Name :
                      </label>
                      <div class="col-sm-8">
                        <input
                          type="text"
                          class="form-control"
                          name="grade_name"
                          value={updateGrade_formik.values.grade_name}
                          onChange={updateGrade_formik.handleChange}
                        />
                        {updateGrade_formik.touched.grade_name &&
                          updateGrade_formik.errors.grade_name ? (
                          <div className="text-danger">
                            {updateGrade_formik.errors.grade_name}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div class="mb-3 row">
                      <label
                        class="col-sm-4 col-form-label"
                        style={{ fontSize: "15px" }}
                      >
                        Description :
                      </label>
                      <div class="col-sm-8">
                        <input
                          type="text"
                          class="form-control"
                          name="description"
                          value={updateGrade_formik.values.description}
                          onChange={updateGrade_formik.handleChange}
                        />
                        {updateGrade_formik.touched.description &&
                          updateGrade_formik.errors.description ? (
                          <div className="text-danger">
                            {updateGrade_formik.errors.description}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <div className="w-100 text-center mt-2">
                    <div class="text-end">
                      <a
                        href="#"
                        className="btn"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                        style={{
                          border: "1px solid #170645",
                          color: "#000",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                      >
                        Close
                      </a>
                      <button
                        type="submit"
                        class="btn rounded-2 ms-4"
                        style={{
                          backgroundColor: " #170645",
                          color: "#fff",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div
          class="modal fade"
          id="deleteModal"
          tabindex="-1"
          aria-labelledby="deleteModalLabel"
          aria-hidden="true"
        >
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-body">
                <p className="fw-semibold mb-4">Delete Admin Detail</p>
                <p className="text-center">Are you sure you want to delete?</p>
                <p className="text-center">
                  {" "}
                  {selectedGrade?.grade_name ? selectedGrade.grade_name : ""}
                </p>
                <div className="w-100 d-flex justify-content-center">
                  <div
                    class="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
                    role="alert"
                  >
                    <p className="text-center text-muted mb-0 small">
                      <i
                        class="fas fa-exclamation-triangle text-danger"
                        style={{ backgroundColor: "transparent" }}
                      ></i>{" "}
                      You cannot recover the data after deleting.
                    </p>
                  </div>
                </div>
              </div>
              <div class="modal-footer d-flex justify-content-center">
                <button
                  onClick={() => deleteGrade(selectedGrade._id)}
                  type="button"
                  class="btn btn-custom"
                >
                  Delete
                </button>
                <button
                  type="button"
                  class="btn border border-2"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>

              {/* <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Save changes</button>
                        </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View_Grade;
