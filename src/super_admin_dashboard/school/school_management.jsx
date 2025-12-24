import React, { useEffect, useRef, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";

import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";

import "../../styles/dashboard.css";

import { schoollist } from "../../redux/super_admin/schoolSlice.js";

import { toast } from "react-toastify";

import {
  schoolDelete,
  schoolUpdate,
  updateSchoolStatus,
} from "../../redux/student/studentSlice.js";

import { useFormik } from "formik";

import { Modal } from "bootstrap";

import { city_list, country_list } from "../../api_services/apiService.js";

import { schoolupdationValidationSchema } from "../../utils/admin/adminValidationSchema.js";

import { toastError, toastSuccess } from "../../utils/toastUtils.js";

import { updateAdminStatus } from "../../redux/student/adminSlice.js";
import Sidebar from "../../layouts/sidebar.jsx";

const School_Management = () => {
  const savedPageRef = useRef(null);

  const dispatch = useDispatch();

  const [isToggled, setIsToggled] = useState(false);

  const [loader, setLoader] = useState(true);

  const [selectedSchool, setSelectedSchool] = useState("");

  const [searchText, setSearchText] = useState("");

  const [selecteddetailschoolview, setSelecteddata] = useState([]);

  const [citieslist, setCitiesList] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState("");

  // Detail view school list

  const schooldetailViewClick = (data) => {
    setSelecteddata(data);
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Delete School Function

  const deleteSchool = async (grade) => {
    try {
      const response = await dispatch(schoolDelete(grade));

      console.log("Delete response:", response);

      if (response.payload.statusCode === 201) {
        toastSuccess(response.payload.message || "School deleted successfully");

        // Close the modal properly

        const modalElement = document.getElementById("deleteModal");

        const modalInstance =
          Modal.getInstance(modalElement) || new Modal(modalElement);

        modalInstance.hide();

        document
          .querySelectorAll(".modal-backdrop")
          .forEach((backdrop) => backdrop.remove());

        // Refresh the school list

        dispatch(
          schoollist({ page: currentPage, limit: 10, search: searchQuery })
        );
      } else {
        toastError(response.payload.message || "Failed to delete school");
      }
    } catch (error) {
      console.error("Delete error:", error);

      toastError(error.message || "Something went wrong while deleting");
    }
  };

  const {
    schools,

    totalPages,

    loading,

    error,
  } = useSelector((state) => state.school);

  useEffect(() => {
    if (searchQuery.trim() !== "") {
      if (savedPageRef.current === null) {
        savedPageRef.current = currentPage;
      }

      setCurrentPage(1);
    } else {
      if (savedPageRef.current !== null) {
        setCurrentPage(savedPageRef.current);

        savedPageRef.current = null;
      }
    }
  }, [searchQuery, currentPage]);

  useEffect(() => {
    console.log("Dispatching schoollist with:", {
      page: currentPage,
      limit: 10,
      search: searchQuery,
    });

    dispatch(schoollist({ page: currentPage, limit: 10, search: searchQuery }));
  }, [dispatch, currentPage, searchQuery]);

  const handleEditdata = (data) => {
    setSelectedSchool(data);
  };

  const updateSchool_formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      id: selectedSchool?._id || "",

      school_name: selectedSchool?.school_name || "",

      country_name: selectedSchool?.country_name || "",

      state_name: selectedSchool?.state_name || "",

      city_name: selectedSchool?.city_name || "",

      board_name: selectedSchool?.board_name || "",

      status: selectedSchool?.status || "",

      city_id: selectedSchool?.city_id || "",

      state_id: selectedSchool?.state_id || "",

      country_id: selectedSchool?.country_id || "",

      school_address: selectedSchool?.school_address || "",
    },

    validationSchema: schoolupdationValidationSchema,

    onSubmit: async (values, { setSubmitting }) => {
      try {
        const result = await dispatch(schoolUpdate(values)).unwrap();

        if (result?.error) {
          toastError(result.error.message || "Failed to update school");

          return;
        }

        if (result?.statusCode === 201) {
          toastSuccess(result?.message || "School updated successfully");

          // Close the modal

          const editModalEl = document.getElementById("EditModal");

          const modalInstance =
            Modal.getInstance(editModalEl) || new Modal(editModalEl);

          modalInstance.hide();

          document
            .querySelectorAll(".modal-backdrop")
            .forEach((backdrop) => backdrop.remove());

          // Refresh the list

          dispatch(
            schoollist({ page: currentPage, limit: 10, search: searchQuery })
          );
        } else {
          toastError(result?.message || "Failed to update school");
        }
      } catch (error) {
        console.error("Update error:", error);

        toastError("Something went wrong while updating");
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleStatusToggle = async (data) => {
    const updatedStatus = data.status === "1" ? "2" : "1";

    try {
      const response = await dispatch(
        updateSchoolStatus({ _id: data._id, status: updatedStatus })
      );

      const { message, statusCode } = response.payload;

      if (statusCode === 201) {
        toastSuccess(message || "Status updated successfully!");

        dispatch(
          schoollist({ page: currentPage, limit: 10, search: searchQuery })
        );
      } else {
        toastError(message || "Failed to update status.");
      }
    } catch (error) {
      console.error("Error updating status:", error);

      toastError("Something went wrong while updating status");
    }
  };

  const handleSearch = () => {
    setSearchQuery(searchQuery);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Pagination functions

  const handleNextPage = () => {
    if (currentPage < totalPages && !loading) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1 && !loading) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (
      pageNumber >= 1 &&
      pageNumber <= totalPages &&
      pageNumber !== currentPage &&
      !loading
    ) {
      setCurrentPage(pageNumber);
    }
  };

  const generatePageNumbers = () => {
    const pages = [];

    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("ellipsis-start");
      }

      const start = Math.max(2, currentPage - 1);

      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }

      if (currentPage < totalPages - 2) {
        pages.push("ellipsis-end");
      }

      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const renderPagination = () => {
    if (!totalPages || totalPages <= 1) {
      return null;
    }

    return (
      <div className="d-flex justify-content-between align-items-center mt-4">
        <div className="text-muted small">
          Showing page {currentPage} of {totalPages}
        </div>

        <div className="d-flex align-items-center gap-1">
          {/* Previous Button */}

          <button
            className={`btn btn-sm ${
              currentPage === 1 ? "btn-outline-secondary" : "btn-primary"
            }`}
            disabled={currentPage === 1 || loading}
            onClick={handlePreviousPage}
            style={{
              minWidth: "80px",

              borderRadius: "6px",

              padding: "6px 12px",

              backgroundColor: currentPage === 1 ? "" : "#170645",

              borderColor: "#170645",

              color: currentPage === 1 ? "#6c757d" : "white",
            }}
          >
            <i className="fas fa-chevron-left me-1"></i> Prev
          </button>

          {/* Page Numbers */}

          <div className="d-flex gap-1 mx-2">
            {generatePageNumbers().map((num, index) => {
              if (num === "ellipsis-start" || num === "ellipsis-end") {
                return (
                  <button
                    key={`${num}-${index}`}
                    className="btn btn-sm btn-outline-secondary"
                    disabled
                    style={{
                      minWidth: "40px",

                      borderRadius: "6px",

                      padding: "6px 12px",

                      borderColor: "#170645",

                      color: "#170645",
                    }}
                  >
                    ...
                  </button>
                );
              }

              return (
                <button
                  key={num}
                  className={`btn btn-sm ${
                    num === currentPage ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => handlePageChange(num)}
                  disabled={loading}
                  style={{
                    minWidth: "40px",

                    borderRadius: "6px",

                    padding: "6px 12px",

                    fontWeight: num === currentPage ? "bold" : "normal",

                    backgroundColor: num === currentPage ? "#170645" : "white",

                    borderColor: "#170645",

                    color: num === currentPage ? "white" : "#170645",
                  }}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Next Button */}

          <button
            className={`btn btn-sm ${
              currentPage >= totalPages
                ? "btn-outline-secondary"
                : "btn-primary"
            }`}
            disabled={currentPage >= totalPages || loading}
            onClick={handleNextPage}
            style={{
              minWidth: "80px",

              borderRadius: "6px",

              padding: "6px 12px",

              backgroundColor: currentPage >= totalPages ? "" : "#170645",

              borderColor: "#170645",

              color: currentPage >= totalPages ? "#6c757d" : "white",
            }}
          >
            Next <i className="fas fa-chevron-right ms-1"></i>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">School Management</p>

              <div className="text-center">
                <a
                  href="/superadmin/school_management/add_school"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",

                    color: "#fff",

                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i>Add School
                </a>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">School Details</p>

                <div className="d-flex">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value || "")}
                    onKeyDown={handleKeyDown}
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                  />

                  <button className="btn btn-light me-2" onClick={handleSearch}>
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

                      <th className="p-2 text-dark small">School Name</th>

                      <th className="p-2 text-dark small">Board</th>

                      <th className="p-2 text-dark small">Location</th>

                      <th className="p-2 text-dark small">Status</th>

                      <th className="p-2 text-dark small">Active/Inactive</th>

                      <th className="p-2 text-dark small">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading && (
                      <tr>
                        <td className="text-center" colSpan="7">
                          Loading schools...
                        </td>
                      </tr>
                    )}

                    {schools && schools.length > 0 ? (
                      schools.map((s, index) => (
                        <tr key={index}>
                          <td>
                            {currentPage === 1
                              ? index + 1
                              : (currentPage - 1) * 10 + index + 1}
                          </td>

                          <td>{s.school_name}</td>

                          <td>{s.board_name}</td>

                          <td>{`${s.state_name}, ${s.city_name}`}</td>

                          <td>
                            <span
                              className={`badge ${
                                s.status === 1 ? "bg-success" : "bg-danger"
                              }`}
                            >
                              {s.status === 1 ? "Active" : "Inactive"}
                            </span>
                          </td>

                          <td className="text-center">
                            <div className="action-container w-100 d-flex justify-content-center">
                              <div className="checkbox">
                                <input
                                  type="checkbox"
                                  id={`toggle-${s._id}`}
                                  checked={s.status === 1}
                                  onChange={() => handleStatusToggle(s)}
                                />

                                <label
                                  htmlFor={`toggle-${s._id}`}
                                  className="checkbox-container"
                                >
                                  <div className="mark"></div>
                                </label>
                              </div>
                            </div>
                          </td>

                          <td>
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              className="btn btn-primary btn-sm"
                              onClick={() => schooldetailViewClick(s)}
                            >
                              <i className="fas fa-eye"></i>
                            </a>

                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#EditModal"
                              className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                              onClick={() => handleEditdata(s)}
                            >
                              <i className="fas fa-edit"></i>
                            </a>

                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#deleteModal"
                              className="btn btn-danger btn-sm"
                              onClick={() => setSelectedSchool(s)}
                            >
                              <i className="fas fa-trash"></i>
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="text-center" colSpan="7">
                          No Results
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}

            {renderPagination()}
          </div>
        </div>
      </div>

      {/* View Modal */}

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
              {selecteddetailschoolview && (
                <>
                  <p className="text-dark fw-semibold fs-5">School Detail</p>

                  <dl className="row">
                    <dt className="col-sm-4 fw-semibold small">School Name:</dt>

                    <dd className="col-sm-8 small">
                      {selecteddetailschoolview.school_name}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Location:</dt>

                    <dd className="col-sm-8 small">
                      {selecteddetailschoolview.state_name},{" "}
                      {selecteddetailschoolview.city_name}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Status:</dt>

                    <dd className="col-sm-8 small">
                      <span
                        className={`badge ${
                          selecteddetailschoolview.status === 1
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {selecteddetailschoolview.status === 1
                          ? "Active"
                          : "Inactive"}
                      </span>
                    </dd>
                  </dl>
                </>
              )}

              <div className="w-100 text-center">
                <button
                  className="btn mt-1"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  style={{
                    backgroundColor: " #170645",

                    color: "#fff",

                    fontSize: "15px",

                    padding: "8px 25px",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}

      <div
        className="modal fade"
        id="EditModal"
        tabIndex="-1"
        aria-labelledby="EditModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <p className="text-dark fw-semibold">Edit School</p>

              <div>
                <form
                  onSubmit={updateSchool_formik.handleSubmit}
                  className="px-4 py-2"
                >
                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      School Name :
                    </label>

                    <div className="col-sm-8">
                      <input
                        type="text"
                        name="school_name"
                        className="form-control"
                        value={updateSchool_formik.values.school_name}
                        onChange={(e) => {
                          const value = e.target.value;

                          if (/^[A-Za-z\s]+$/.test(value) || value === "") {
                            updateSchool_formik.handleChange(e);
                          }
                        }}
                      />

                      {updateSchool_formik.touched.school_name &&
                      updateSchool_formik.errors.school_name ? (
                        <div className="small mt-1">
                          {updateSchool_formik.errors.school_name}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      School Address :
                    </label>

                    <div className="col-sm-8">
                      <input
                        type="text"
                        name="school_address"
                        className="form-control"
                        value={updateSchool_formik.values.school_address}
                        onChange={updateSchool_formik.handleChange}
                      />

                      {updateSchool_formik.touched.school_address &&
                      updateSchool_formik.errors.school_address ? (
                        <div className="small mt-1">
                          {updateSchool_formik.errors.school_address}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      Country Name :
                    </label>

                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ border: "1px solid black", fontSize: "14px" }}
                        disabled
                      >
                        <option selected>{selectedSchool?.country_name}</option>

                        <option value="USA">USA</option>

                        <option value="Germany">Germany</option>

                        <option value="Sweden">Sweden</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      State Name :
                    </label>

                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ border: "1px solid black", fontSize: "14px" }}
                        disabled
                      >
                        <option selected>{selectedSchool?.state_name}</option>

                        <option value="Kerala">KERALA</option>

                        <option value="Karnataka">KARNATAKA</option>

                        <option value="Kannada">KANNADA</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      City Name :
                    </label>

                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ border: "1px solid black", fontSize: "14px" }}
                        disabled
                      >
                        <option selected>{selectedSchool?.city_name}</option>

                        <option value="Sydney">SYDNEY</option>

                        <option value="Perth">PERTH</option>

                        <option value="Texas">TEXAS</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label
                      className="col-sm-4 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      Board :
                    </label>

                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        style={{ border: "1px solid black", fontSize: "14px" }}
                        disabled
                      >
                        <option selected>{selectedSchool?.board_name}</option>

                        <option value="Admin">CBSE</option>

                        <option value="User">Matriculation</option>

                        <option value="Guest">StateBoard</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Status :
                    </label>

                    <div className="col-sm-8 d-flex align-items-center gap-3">
                      <label className="form-check-label d-flex align-items-center">
                        <input
                          type="radio"
                          value="1"
                          name="status"
                          className="form-check-input me-2"
                          checked={updateSchool_formik.values.status === 1}
                          onChange={() =>
                            updateSchool_formik.setFieldValue("status", 1)
                          }
                        />
                        Active
                      </label>

                      <label className="form-check-label d-flex align-items-center">
                        <input
                          type="radio"
                          value="2"
                          name="status"
                          className="form-check-input me-2"
                          checked={updateSchool_formik.values.status === 2}
                          onChange={() =>
                            updateSchool_formik.setFieldValue("status", 2)
                          }
                        />
                        Inactive
                      </label>
                    </div>
                  </div>

                  <div className="w-100 text-center mt-2">
                    <div className="text-end">
                      <button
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
                        onClick={() => updateSchool_formik.resetForm()}
                      >
                        Close
                      </button>

                      <button
                        type="submit"
                        className="btn rounded-2 ms-4"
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
      </div>

      {/* Delete Modal */}

      <div
        className="modal fade"
        id="deleteModal"
        tabIndex="-1"
        aria-labelledby="deleteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <p className="fw-semibold mb-4">Delete School Detail</p>

              <p className="text-center">Are you sure you want to delete?</p>

              <p className="text-center">{selectedSchool.school_name}</p>

              <div className="w-100 d-flex justify-content-center">
                <div
                  className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
                  role="alert"
                >
                  <p className="text-center text-muted mb-0 small">
                    <i
                      className="fas fa-exclamation-triangle text-danger"
                      style={{ backgroundColor: "transparent" }}
                    ></i>{" "}
                    You cannot recover the data after deleting.
                  </p>
                </div>
              </div>
            </div>

            <div className="modal-footer d-flex justify-content-center">
              <button
                onClick={() => deleteSchool(selectedSchool._id)}
                type="button"
                className="btn btn-custom"
              >
                Delete
              </button>

              <button
                type="button"
                className="btn border border-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`              

        .checkbox {

            display: flex;

            align-items: center;

        }

 

        .checkbox input[type=checkbox] {

            display: none;

        }

 

        /* Default background color */

        .checkbox-container {

            position: relative;

            width: 50px;

            height: 25px;

            border-radius: 12.5px;

            background-color: #ccc;

            transition: background-color 0.3s ease-in-out;

            box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);

            cursor: pointer;

        }

 

        /* When checked, change background color */

        .checkbox input[type=checkbox]:checked + .checkbox-container {

            background-color: #170645;

        }

 

        /* Toggle Button */

        .mark {

            position: absolute;

            left: 3px;

            top: 3.5px;

            height: 18px;

            width: 18px;

            border-radius: 50%;

            background-color: white;

            transition: all 0.3s ease-in-out;

            box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);

        }

 

        /* Move toggle button to the right when checked */

        .checkbox input[type=checkbox]:checked + .checkbox-container .mark {

            left: 27px;

        }`}
      </style>
    </div>
  );
};

export default School_Management;
