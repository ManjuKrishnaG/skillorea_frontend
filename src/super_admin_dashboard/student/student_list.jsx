import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { adminDelete, updateAdmin } from "../../redux/student/adminSlice.js";
import {
  admin_list,
  admin_delete,
} from "../../api_services/admin/apiService.js";
import { toast } from "react-toastify";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
// import { Modal } from "bootstrap";
import { useFormik } from "formik";
import { city_list } from "../../api_services/apiService.js";
import {
  admin_registration_Validation_Schema,
  admin_updation_Validation_Schema,
} from "../../utils/admin/adminValidationSchema.js";
import {
  deleteStudentData,
  getAllStudentSuperAdmin,
  deletesuperadminStudentData,
  updateStudentData,
  studentStatus,
  getAllStudentListSuperAdmin,
} from "../../redux/super_admin/superadmin_getAllStudent.js";
// import Pagination from "./Pagination";
import { useLocation } from "react-router-dom";

import { Modal, Button, Form, Row, Col, Card } from "react-bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";
import Pagination from "../../components/pagination.jsx";
import TotalStudents from "../../assets/images/super_admin_image/total_students.png";
import ActiveStudents from "../../assets/images/super_admin_image/active_students.png";
import InActiveStudents from "../../assets/images/super_admin_image/inactive_students.png";
import ExcelExport from "../../hooks/ExcelExport.jsx";

const Student_List = () => {
  const [status, setStatus] = useState("");
  const [isToggled, setIsToggled] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPagess, setTotalPages] = useState(1);
  const [itemsPerPage] = useState(10);
  const [datas, setActivities] = useState([]);
  const [selecteddata, setSelecteddata] = useState([]);
  const [citieslist, setCitiesList] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState("");
  const [deleteData, setDeletedata] = useState(null);
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [excelData, setExcelData] = useState([])
  const [studentCounts, setStudentCounts] = useState({
    total: 0,
    active: 0,
    inactive: 0
  });

  const { profileData, totalPages, loading, error, allStudentData } = useSelector(
    (state) => state.superAdminStudent
  );

  const [show, setShow] = useState(false);

  const toggleDropdown = () => setShow(!show);
  const closeDropdown = () => setShow(false);


  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const updateAdmin_formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      _id: profileData?._id,
      adminname: profileData?.adminname,
      email: profileData?.email,
      phone_number: profileData?.phone_number,
      country_id: "101",
      country_name: "India",
      state_id: "35",
      state_name: "Tamil Nadu",
      city_id: profileData?.city_id,
      city_name: profileData?.city_name,
      address: profileData?.address,
      password: profileData?.password,
      role_id: profileData?.role_id,
      status: profileData?.status,
    },
    validationSchema: admin_updation_Validation_Schema,
    onSubmit: async (values) => {
      try {
        const result = await dispatch(updateAdmin(values));
        if (result.error) {
          const errorMessage =
            result.error?.message || "Failed to create grade!";
          toastError(errorMessage);
          return;
        }

        const { statusCode, message } = result.payload || {};
        if (statusCode === 201) {
          toastSuccess(message || "Admin Updated successfully!");
          setTimeout(() => {
            navigate("/superadmin/grade/list");
            dispatch(setLoading(false));
          }, 2000);
        } else if (statusCode === 401) {
          toastError(message || "Access denied. No token provided.");
        } else if (statusCode === 400) {
          toastError(message || "Grade Name required.");
        }
      } catch (error) {

        toastError("Something went wrong. Please try again.");
      }
    },
  });
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [update_loading, set_update_loading] = useState(false);

  useEffect(() => {
    const fetchCityData = async () => {
      try {
        const data = await city_list({ state_id: 35 });
        setCitiesList(data.data.data);
      } catch (error) {

      }
    };

    fetchCityData();
  }, []);

  const detailViewClick = (data) => {
    setSelecteddata(data);

  };

  const handleViewClick = (src) => {
    setImageSrc(src);
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    fetch_student_list();
  }, [currentPage, dispatch, searchQuery]);

  useEffect(() => {
    fetch_all_student_list()
  }, [])

  useEffect(() => {
    fetch_student_list();
    fetchStudentCounts();
  }, [currentPage, dispatch, searchQuery]);

  const fetchStudentCounts = async () => {
    try {
      const response = await dispatch(studentStatus());


      if (studentStatus.fulfilled.match(response)) {

        const counts = response.payload?.data ||
          response.payload ||
          { total: 0, active: 0, inactive: 0 };
        setStudentCounts({
          total: counts.total || 0,
          active: counts.active || 0,
          inactive: counts.inactive || 0,
          profileCompletedStudents : counts.profileCompletedStudents || 0,
          profileNotCompletedStudents : counts.profileNotCompletedStudents || 0
        });
      }
    } catch (error) {


      setStudentCounts({ total: 0, active: 0, inactive: 0 });
    }
  };

  const fetch_student_list = async () => {
    setIsLoading(true);
    try {
      await dispatch(
        getAllStudentSuperAdmin({
          page: currentPage,
          limit: 10,
          search: searchQuery,
        })
      );
    } catch (error) {

    } finally {
      setIsLoading(false);
    }
  };
  const fetch_all_student_list = async () => {
    setIsLoading(true);
    try {
      await dispatch(
        getAllStudentListSuperAdmin({
          page: 1,
          limit: 99999,
          search: "",
        })
      );
    } catch (error) {

    } finally {
      setIsLoading(false);
    }
  };



  const handleEditClick = (item) => {
    setSelectedProfile(item);
    setShowEditModal(true);
  };

  const handleDeleteClick = (data) => {
    setDeletedata(data);
  };

  const studentDelete = async (id) => {
    try {
      const formData = new FormData();
      formData.append("student_id", id);
      const response = await dispatch(deletesuperadminStudentData(formData));

      if (response.payload.statusCode === 201) {
        toast.success(
          response.payload.message || "Student deleted successfully"
        );

        const modalElement = document.getElementById("deleteModal");
        if (modalElement) {
          const modalInstance = Modal.getInstance(modalElement);
          if (modalInstance) {
            modalInstance.hide();
          }
        }
        document
          .querySelectorAll(".modal-backdrop")
          .forEach((backdrop) => backdrop.remove());
        dispatch(
          getAllStudentSuperAdmin({
            page: currentPage,
            limit: 10,
            search: searchQuery,
          })
        );
      } else {
        toast.error(response.payload.message || "Failed to delete Student!");
      }
    } catch (error) {
      toast.error(error.payload.message || "Something went wrong!");
    }
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  const handleSearch = () => {
    setSearchQuery(searchQuery);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Add this function in your component
  const handleCloseEditModal = () => {
    setShowEditModal(false);
  };

  const handleUpdate = async (profileData) => {
    try {
      set_update_loading(true);
      const formData = new FormData();
      // Append only required fields
      formData.append("id", profileData._id);
      formData.append("status", profileData.status);
      const response = await dispatch(updateStudentData(formData));

      if (updateStudentData.fulfilled.match(response)) {
        toast.success("student udpated successfully!");
        // Close modal
        setShowEditModal(false);
        set_update_loading(false);
        fetch_student_list();
        fetch_all_student_list()
      } else {
        set_update_loading(false);
        toast.error(response.message || "Failed to update student!");
      }
    } catch (error) {
      set_update_loading(false);
      // alert("Something went wrong while updating.");
    }
  };

  // Data for Excel

useEffect(() => {
  if (allStudentData && Array.isArray(allStudentData)) {
    const excelReadyData = allStudentData.map((profile) => {
      const profileObj = { ...profile };

      delete profileObj._id;
      delete profileObj.status;
      delete profileObj.delete_requested;
      delete profileObj.accountStatus;
      delete profileObj.last_active;
      delete profileObj.country_name;
      delete profileObj.state_name;

      profileObj.role_name = profile.role_id;
      delete profileObj.role_id;

      return profileObj;
    });

    // ✅ Add blank spacer row after headers (second row)
    excelReadyData.unshift({}); // adds a blank row after header

    setExcelData(excelReadyData);
  }
}, [allStudentData]);



  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <Row className="g-4">
              <Col md={4}>
                <Card
                  className="text-center border-0 rounded-4 py-3"
                  style={{
                    background:
                      "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                  }}
                >
                  <Card.Body className="d-flex justify-content-evenly">
                    <div className="bg-primary rounded-2 p-3">
                      <img
                        src={TotalStudents}
                        alt=""
                        style={{ width: "50px" }}
                      />
                    </div>
                    <div>
                      <h3 className="mt-3 fw-bold">{studentCounts.total}</h3>
                      <Card.Text className="fw-semibold small">
                        Total Students
                      </Card.Text>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card
                  className="text-center border-0 rounded-4 py-3"
                  style={{
                    background:
                      "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                  }}
                >
                  <Card.Body className="d-flex justify-content-evenly">
                    <div className="bg-success rounded-2 p-3">
                      <img
                        src={ActiveStudents}
                        alt=""
                        style={{ width: "50px" }}
                        className="img-fluid"
                      />
                    </div>
                    <div>
                      <h3 className="mt-3 fw-bold">{studentCounts.profileCompletedStudents}</h3>
                      <Card.Text className="fw-semibold small">
                        Profile Completed Students
                      </Card.Text>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card
                  className="text-center border-0 rounded-4 py-3"
                  style={{
                    background:
                      "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                  }}
                >
                  <Card.Body className="d-flex justify-content-evenly">
                    <div className="bg-danger rounded-2 p-3">
                      <img
                        src={InActiveStudents}
                        alt=""
                        style={{ width: "50px" }}
                      />
                    </div>
                    <div>
                      <h3 className="mt-3 fw-bold">{studentCounts.profileNotCompletedStudents}</h3>
                      <Card.Text className="fw-semibold small">
                        Incomplete Profiles
                      </Card.Text>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
            <div className="d-flex justify-content-between align-items-center w-100 mt-4 mb-2">
              <p className="fw-bold fs-6 mb-0 text-uppercase">Student Management</p>
              <ExcelExport
                data={excelData}
                fileName={`Student_Data_${new Date().toISOString().split("T")[0]}`}
              />


              {/* <div className="text-center">
                <a
                  href="/superadmin/student_list/add_student"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i class="fa-solid fa-plus text-white"></i>Add New
                </a>
              </div> */}
            </div>


            <div class="card">
              <div
                class="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p class="mb-0">Student Details</p>
                <div class="d-flex">
                  <input
                    type="text"
                    class="form-control me-2"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value || "")}
                    onKeyDown={handleKeyDown}
                  />
                  <button class="btn btn-light me-2" onClick={handleSearch}>
                    <i class="fas fa-search"></i>
                  </button>
                  <div className="position-relative d-inline-block">
                    {/* Filter Button */}
                    <button
                      className="btn btn-light d-flex align-items-center"
                      onClick={toggleDropdown}
                      style={{ padding: "10px 12px" }}
                    >
                      <i
                        className="fa-solid fa-filter"
                        style={{ color: "#170645" }}
                      ></i>
                    </button>

                    {/* Dropdown Panel */}
                    {show && (
                      <div
                        className="dropdown-panel shadow rounded p-3 position-absolute bg-white mt-2"
                        style={{
                          width: "260px",
                          maxHeight: "300px",
                          overflowY: "auto",
                          right: 0,
                          // zIndex: 2000,
                        }}
                      >
                        {/* Header */}
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong style={{ color: "#070759" }}>Filter by</strong>
                          <button
                            className="btn btn-link p-0 text-decoration-none text-dark"
                            onClick={closeDropdown}
                          >
                            <span className="small">Clear all</span>
                          </button>
                        </div>

                        {/* Board Section */}
                        <div className="mb-3">
                          <h6 className="fw-semibold small" style={{ color: "#070759" }}>Board</h6>
                          {[
                            "State board",
                            "CBSE",
                            "ICSE",
                            "IB",
                            "State board 2",
                            "State board 3",
                          ].map((item, index) => (
                            <div className="form-check" key={index}>
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={`board-${index}`}
                              />
                              <label
                                className="form-check-label small"
                                htmlFor={`board-${index}`}
                                style={{ color: "#070759" }}
                              >
                                {item}
                              </label>
                            </div>
                          ))}
                        </div>

                        {/* Grade Section */}
                        <div className="mb-3">
                          <h6 className="fw-semibold small" style={{ color: "#070759" }}>Grade</h6>
                          {["1st", "2nd", "3rd", "4th", "5th", "6th"].map(
                            (grade, index) => (
                              <div className="form-check" key={index}>
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`grade-${index}`}
                                />
                                <label
                                  className="form-check-label small"
                                  htmlFor={`grade-${index}`}
                                  style={{ color: "#070759" }}
                                >
                                  {grade}
                                </label>
                              </div>
                            )
                          )}
                        </div>

                        <div className="btn btn-custom">
                          Apply Filter
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div class="table-responsive">
                <table class="table table-striped mb-0">
                  <thead class="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small text-center">S.No</th>
                      <th className="p-2 text-dark small text-center">
                        Student Name
                      </th>
                      <th className="p-2 text-dark small text-center">
                        School Name
                      </th>
                      {/* <th className="p-2 text-dark small text-center">Student Mobile Number</th> */}
                      <th className="p-2 text-dark small text-center">Board</th>
                      <th className="p-2 text-dark small text-center">
                        Account Status
                      </th>
                      {/* <th className="p-2 text-dark small text-center">
                                                Active/Inactive
                                            </th> */}
                      <th className="p-2 text-dark small text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {isLoading ? (
                      <tr>
                        <td colSpan="7" className="text-center">
                          Loading...
                        </td>
                      </tr>
                    ) : profileData && profileData.length > 0 ? (
                      profileData.map((item, index) => (
                        <tr key={index}>
                          <td className="text-center">
                            {currentPage === 1
                              ? index + 1
                              : (currentPage - 1) * 10 + index + 1}
                          </td>
                          <td className="text-center">
                            {item.student_first_name && item.student_last_name
                              ? `${item.student_first_name} ${item.student_last_name}`
                              : "--"}
                          </td>
                          <td className="text-center">
                            {item.school_name ? item.school_name : "--"}
                          </td>
                          <td className="text-center">
                            {item.student_board_name
                              ? item.student_board_name
                              : "--"}
                          </td>
                          <td className="text-center">
                            <span
                              className={`badge ${item.status === 1 ? "bg-success" : "bg-danger"
                                }`}
                            >
                              {item.status === 1
                                ? "Active"
                                : item.status === 2 || item.status === 3
                                  ? "Inactive"
                                  : item.status === 4
                                    ? item.accountStatus?.statusMessage
                                    : "--"}
                            </span>
                          </td>
                          <td className="text-center">
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              className="btn btn-primary btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                              onClick={() => detailViewClick(item)}
                            >
                              <i className="fas fa-eye"></i>
                            </a>

                            <a
                              // data-bs-toggle="modal"
                              // data-bs-target="#EditModal"
                              className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                              onClick={() => handleEditClick(item)}
                            >
                              <i className="fas fa-edit"></i>
                            </a>

                            {/* <a
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#deleteModal"
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => handleDeleteClick(item)}
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </a> */}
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
            <div className="d-flex justify-content-end align-items-center me-4 mt-4">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
      {/* view Modal */}
      <div
        class="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-body">
              {selecteddata && (
                <>
                  <p className="text-dark fw-semibold">Student Detail</p>
                  <dl className="row">
                    <dt className="col-6 fw-semibold small">Student Name :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_first_name ||
                        selecteddata.student_last_name
                        ? `${selecteddata.student_first_name ?? ""} ${selecteddata.student_last_name ?? ""
                        }`
                        : "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">Email :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_email ?? "--"}
                    </dd>

                    {selecteddata?.gender && (
                      <>
                        <dt className="col-6 fw-semibold small">Gender :</dt>
                        <dd className="col-6 small">
                          {selecteddata.gender && selecteddata.gender !== "N/A"
                            ? selecteddata.gender
                            : "-"}
                        </dd>
                      </>
                    )}

                    <dt className="col-6 fw-semibold small">Mobile Number :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_mobile_number
                        ? `+91 ${selecteddata.student_mobile_number}`
                        : "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">
                      Parent Mobile Number :
                    </dt>
                    <dd className="col-6 small">
                      {selecteddata.parent_mobile_number
                        ? `+91 ${selecteddata.parent_mobile_number}`
                        : "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">Grade :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_grade_name ?? "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">Board :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_board_name ?? "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">School :</dt>
                    <dd className="col-6 small">
                      {selecteddata.school_name ?? "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">
                      Registerd Date :
                    </dt>
                    <dd className="col-6 small">
                      {selecteddata.createdAt ?? "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">Location :</dt>
                    <dd className="col-6 small">
                      {selecteddata.state_name || selecteddata.city_name
                        ? `${selecteddata.state_name ?? ""}, ${selecteddata.city_name ?? ""
                        }`
                        : "--"}
                    </dd>

                    <dt className="col-6 fw-semibold small">Status :</dt>
                    <dd className="col-6 small">
                      <span
                        className={`badge ${selecteddata.status === 1 ? "bg-success" : "bg-danger"
                          }`}
                      >
                        {selecteddata.status === 1
                          ? "Active"
                          : selecteddata.status === 2 ||
                            selecteddata.status === 3
                            ? "Inactive"
                            : selecteddata.status === 4
                              ? selecteddata.accountStatus?.statusMessage
                              : "--"}
                      </span>
                      {/* {selecteddata.status ?? "--"} */}
                    </dd>

                    <dt className="col-6 fw-semibold small">Profile Image :</dt>
                    <dd className="col-6 small">
                      {selecteddata.student_profile_img ? (
                        <img
                          src={selecteddata.student_profile_img}
                          alt="Student Profile"
                          className="img-thumbnail zoom-image"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            cursor: "pointer",
                            transition: "transform 0.3s ease", // smooth animation
                          }}
                        />
                      ) : (
                        "--"
                      )}
                    </dd>
                  </dl>
                </>
              )}

              <div className="w-100 text-center">
                <button
                  class="btn btn-custom mt-3 small px-5"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Close
                </button>
              </div>
            </div>
            {/* <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Save changes</button>
                        </div> */}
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
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-body">
              <p className="text-dark fw-semibold">Edit Student List</p>
              <div>
                <form>
                  <div className="row g-3">
                    {selectedProfile && (
                      <>
                        {[
                          // { label: "Student ID", key: "_id", readOnly: true },
                          {
                            label: "Student First Name",
                            key: "student_first_name",
                            readOnly: true,
                          },
                          {
                            label: "Student Last Name",
                            key: "student_last_name",
                            readOnly: true,
                          },
                          {
                            label: "Email",
                            key: "student_email",
                            readOnly: true,
                          },
                          {
                            label: "Mobile Number",
                            key: "student_mobile_number",
                            readOnly: true,
                          },
                          {
                            label: "Parent Mobile Number",
                            key: "parent_mobile_number",
                            readOnly: true,
                          },
                          {
                            label: "Grade",
                            key: "student_grade_name",
                            readOnly: true,
                          },
                          {
                            label: "Board",
                            key: "student_board_name",
                            readOnly: true,
                          },
                          // { label: "Gender", key: "gender", readOnly: true },
                          { label: "Address", key: "address", readOnly: true },
                          // { label: "Country", key: "country_name", readOnly: true},
                          // { label: "State", key: "state_name" },
                          // { label: "City", key: "city_name" },
                          {
                            label: "School",
                            key: "school_name",
                            readOnly: true,
                          },
                        ].map((field, index) => (
                          <div className="col-md-9" key={index}>
                            <div className="d-flex align-items-center">
                              <label className="form-label col-3">
                                {field.label}
                              </label>
                              <input
                                type="text"
                                className="form-control col-5"
                                value={
                                  field.key === "address"
                                    ? `${selectedProfile.city_name || ""}, ${selectedProfile.state_name || ""
                                    }`
                                    : selectedProfile[field.key] || ""
                                }
                                onChange={(e) => {
                                  if (field.key === "address") return; // Make address read-only even if not explicitly
                                  setSelectedProfile({
                                    ...selectedProfile,
                                    [field.key]: e.target.value
                                      ? e.target.value
                                      : "--",
                                  });
                                }}
                                readOnly={
                                  field.readOnly || field.key === "address"
                                }
                              />
                            </div>
                          </div>
                        ))}

                        {/* Conditionally show Gender if it has a value */}
                        {selectedProfile.gender && (
                          <div className="col-md-9">
                            <div className="d-flex align-items-center">
                              <label className="form-label col-3">Gender</label>
                              <input
                                type="text"
                                className="form-control col-5"
                                value={
                                  selectedProfile.gender &&
                                    selectedProfile.gender !== "N/A"
                                    ? selectedProfile.gender
                                    : "-"
                                }
                                readOnly
                              />
                            </div>
                          </div>
                        )}
                        {/* Status Field */}
                        <div className="col-md-9">
                          <div className="d-flex align-items-center">
                            <label className="form-label col-3">Status</label>
                            <div className="d-flex gap-3">
                              {/* Active */}
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="status"
                                  id="status-active"
                                  value="1"
                                  checked={
                                    selectedProfile.status === 1 ||
                                    selectedProfile.status === 4
                                  }
                                  onChange={() =>
                                    setSelectedProfile({
                                      ...selectedProfile,
                                      status: 1,
                                    })
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="status-active"
                                >
                                  Active
                                </label>
                              </div>

                              {/* Inactive */}
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  name="status"
                                  id="status-inactive"
                                  value="2"
                                  checked={selectedProfile.status === 2}
                                  onChange={() =>
                                    setSelectedProfile({
                                      ...selectedProfile,
                                      status: 2,
                                    })
                                  }
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="status-inactive"
                                >
                                  Inactive
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="w-100 text-center mt-4">
                    <div className="text-end">
                      <button
                        type="button"
                        className="btn"
                        style={{
                          border: "1px solid #170645",
                          color: "#000",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                        data-bs-dismiss="modal"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn rounded-2 ms-4"
                        style={{
                          backgroundColor: " #170645",
                          color: "#fff",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                        onClick={() => handleUpdate(selectedProfile)}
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

      <Modal
        show={showEditModal}
        onHide={handleCloseEditModal}
        centered
        size="lg"
        aria-labelledby="EditModalLabel"
      >
        <Modal.Body>
          <p className="text-dark fw-semibold">Edit Student List</p>
          <div>
            <Form>
              <Row className="g-3">
                {selectedProfile && (
                  <>
                    {[
                      // { label: "Student ID", key: "_id", readOnly: true },
                      {
                        label: "Student First Name",
                        key: "student_first_name",
                      },
                      {
                        label: "Student Last Name",
                        key: "student_last_name",
                        readOnly: true,
                      },
                      { label: "Email", key: "student_email", readOnly: true },
                      {
                        label: "Mobile Number",
                        key: "student_mobile_number",
                        readOnly: true,
                      },
                      {
                        label: "Parent Mobile Number",
                        key: "parent_mobile_number",
                        readOnly: true,
                      },
                      {
                        label: "Grade",
                        key: "student_grade_name",
                        readOnly: true,
                      },
                      {
                        label: "Board",
                        key: "student_board_name",
                        readOnly: true,
                      },
                      { label: "Address", key: "address", readOnly: true },
                      { label: "School", key: "school_name", readOnly: true },
                    ].map((field, index) => (
                      <Col md={9} key={index}>
                        <div className="d-flex align-items-center">
                          <Form.Label className="col-3">
                            {field.label}
                          </Form.Label>
                          <Form.Control
                            type="text"
                            className={`col-5 ${field.readOnly || field.key === "address"
                              ? "text-muted bg-light"
                              : ""
                              }`}
                            value={
                              field.key === "address"
                                ? `${selectedProfile.city_name || ""}, ${selectedProfile.state_name || ""
                                }`
                                : field.key === "student_mobile_number" ||
                                  field.key === "parent_mobile_number"
                                  ? `+91 ${selectedProfile[field.key] || ""}`
                                  : selectedProfile[field.key] || ""
                            }
                            onChange={(e) => {
                              if (field.key === "address" || field.readOnly)
                                return; // keep readOnly safe
                              setSelectedProfile({
                                ...selectedProfile,
                                [field.key]: e.target.value
                                  ? e.target.value
                                  : "--",
                              });
                            }}
                            readOnly={field.readOnly || field.key === "address"}
                          />
                        </div>
                      </Col>
                    ))}

                    {/* Always show Gender */}
                    <Col md={9}>
                      <div className="d-flex align-items-center">
                        <Form.Label className="col-3">Gender</Form.Label>
                        <Form.Control
                          type="text"
                          className="col-5 text-muted bg-light"
                          value={
                            selectedProfile.gender &&
                              selectedProfile.gender !== "N/A"
                              ? selectedProfile.gender
                              : "-"
                          }
                          readOnly
                        />
                      </div>
                    </Col>

                    {/* Status Field */}
                    <Col md={9}>
                      <div className="d-flex align-items-center">
                        <Form.Label className="col-3">Status</Form.Label>
                        <div className="d-flex gap-3">
                          {/* Active */}
                          <Form.Check
                            type="radio"
                            name="status"
                            id="status-active"
                            value="1"
                            label="Active"
                            checked={
                              selectedProfile.status === 1 ||
                              selectedProfile.status === 4
                            }
                            onChange={() =>
                              setSelectedProfile({
                                ...selectedProfile,
                                status: 1,
                              })
                            }
                          />

                          {/* Inactive */}
                          <Form.Check
                            type="radio"
                            name="status"
                            id="status-inactive"
                            value="2"
                            label="Inactive"
                            checked={
                              selectedProfile.status === 2 ||
                              selectedProfile.status === 3
                            }
                            onChange={() =>
                              setSelectedProfile({
                                ...selectedProfile,
                                status: 2,
                              })
                            }
                          />
                        </div>
                      </div>
                    </Col>
                  </>
                )}
              </Row>
              <div className="w-100 text-center mt-4">
                <div className="text-end">
                  <Button
                    variant="outline-secondary"
                    style={{
                      border: "1px solid #170645",
                      color: "#000",
                      fontSize: "15px",
                      padding: "10px 35px",
                    }}
                    onClick={handleCloseEditModal}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="rounded-2 ms-4"
                    style={{
                      backgroundColor: "#170645",
                      color: "#fff",
                      fontSize: "15px",
                      padding: "10px 35px",
                      borderColor: "#170645",
                    }}
                    onClick={() => handleUpdate(selectedProfile)}
                    disabled={update_loading}
                  >
                    {update_loading ? "Processing..." : "Update"}
                  </Button>
                </div>
              </div>
            </Form>
          </div>
        </Modal.Body>
      </Modal>

      {/* Delete Modal */}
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
              <p className="fw-semibold mb-4">Delete Student Details</p>
              <p className="text-center">Are you sure you want to delete?</p>
              <p className="text-center"> {deleteData?.student_name}</p>
              <div className="w-100 d-flex justify-content-center">
                <div
                  class="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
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
                onClick={() => studentDelete(deleteData._id)}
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
          </div>

          {/* <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Save changes</button>
                        </div> */}
        </div>
      </div>
      <style>
        {`
                            .checkbox {
                    display: flex;
                    align-items: center;
                    justify-content:center;
                }

                /* Hide the checkbox */
                .checkbox input[type=checkbox] {
                    display: none;
                }

                /* Toggle background */
                .checkbox label {
                    position: relative;
                    width: 50px;
                    height: 25px;
                    border-radius: 12.5px;
                    background-color: #ccc;
                    transition: background-color 0.3s ease-in-out;
                    box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);
                    cursor: pointer;
                    display: block;
                }

                /* When checked, change background color */
                .checkbox input[type=checkbox]:checked + label {
                    background-color: #170645;
                }

                /* Toggle Button */
                .checkbox label::after {
                    content: "";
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
                .checkbox input[type=checkbox]:checked + label::after {
                    left: 27px;
                }
                
                /* CSS */
.zoom-image:hover {
  transform: scale(1.9);
  z-index: 10;
}





                `}
      </style>
    </div>
  );
};

export default Student_List;
