import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";

import "../../styles/dashboard.css";
import {
  adminDelete,
  listAllAdmin,

  updateAdmin,
  updateAdminStatus,
} from "../../redux/student/adminSlice.js";
import { toast } from "react-toastify";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { Modal } from "bootstrap";
import { useFormik } from "formik";
import { city_list } from "../../api_services/apiService.js";
import {
  admin_updation_Validation_Schema,
} from "../../utils/admin/adminValidationSchema.js";
import { data, useFetcher, useNavigate } from "react-router-dom";
import Pagination from "../student/Pagination.jsx";
import Sidebar from "../../layouts/sidebar.jsx";

const Admin_Management = () => {
  const [status, setStatus] = useState("");
  const [isToggled, setIsToggled] = useState(false);
  const [searchItem, setSearchItem] = useState("")
  const [profileData, setProfileData] = useState(null); // State for student profile data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [imageSrc, setImageSrc] = useState("");
  const [datas, setActivities] = useState([]);
  const [selecteddata, setSelecteddata] = useState([]);
  const [citieslist, setCitiesList] = useState([]);
  const [selectedCityId, setSelectedCityId] = useState("");
  const [statusUpdated, setStatusUpdated] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState([])
  const { superAdminData, totalPages } = useSelector(state => state.admin_list || {})
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const prevSearchQuery = useRef(searchQuery);

  const dispatch = useDispatch();


  const nextBtn = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }


  const updateAdmin_formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      _id: selecteddata?._id,
      adminname: selecteddata?.adminname,
      email: selecteddata?.email,
      phone_number: selecteddata?.phone_number,
      country_id: "101",
      country_name: "India",
      state_id: "35",
      state_name: "Tamil Nadu",
      city_id: selecteddata?.city_id,
      city_name: selecteddata?.city_name,
      address: selecteddata?.address,
      password: selecteddata?.password,
      role_name: selecteddata?.role_id,
      status: selecteddata?.status,
    },
    validationSchema: admin_updation_Validation_Schema,
    onSubmit: async (values, { setSubmitting }) => {
      const buttonText = document.activeElement?.textContent?.trim();

      if (buttonText === "Cancel") {
        setSubmitting(false);
        return;
      }
      try {
        const result = await dispatch(updateAdmin(values));
        if (result.error) {
          const errorMessage =
            result.error?.message || "Failed to update Admin!";
          toastError(errorMessage);
          return;
        }

        const { statusCode, message } = result.payload || {};
        if (statusCode === 201) {
          toastSuccess(message || "Admin Updated successfully!");
          setTimeout(() => {
            dispatch(setLoading(false));
            const modalElement = document.getElementById("EditModal");
            const modalInstance = Modal.getInstance(modalElement);
            if (modalInstance) {
              modalInstance.hide();
            }
          }, 2000);
          window.location.reload();
        } else if (statusCode === 401) {
          toastError(message || "Access denied. No token provided.");
        } else if (statusCode === 400) {
          toastError(message || "Grade Name required.");
        }
      } catch (error) {
        toastError("Something went wrong. Please try again.");
      }
      setSubmitting(false);
    },
  });

  useEffect(() => {
    const fetchCityData = async () => {
      try {
        const data = await city_list({ state_id: 35 });
        setCitiesList(data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchCityData();
  }, []);

  const detailViewClick = (data) => {
    setSelecteddata(data);
  };


  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };


  useEffect(() => {
    dispatch(listAllAdmin({ page: currentPage, limit: 10, search: searchQuery }))
  }, [dispatch, currentPage, searchQuery])

  const handleEditClick = (data) => {
    setSelecteddata(data);
  };

  const handleDeleteClick = (data) => {
    setSelectedAdmin(data);
  };

  const handleStatusToggle = async (data) => {

    const updatedStatus = data.status === "1" ? "2" : "1";

    try {
      const response = await dispatch(
        updateAdminStatus({ _id: data._id, status: updatedStatus })
      );
      const { message, statusCode } = response.payload;
      if (statusCode === 201) {
        toastSuccess(message || "Admin status updated!");
        setStatusUpdated((prev) => !prev);
        dispatch(listAllAdmin({ page: currentPage, limit: 10, search: searchQuery }))
      } else {
        toastError(message || "Failed to update status.");
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };
  useEffect(() => {
    dispatch(listAllAdmin())
  }, [statusUpdated]);

  const deleteAdmin = async (data) => {
    try {
      const response = await dispatch(adminDelete(data));

      if (response.payload.statusCode === 201) {
        toast.success(response.payload.message || "Admin deleted successfully");
        // Fetch the modal element using its ID
        const modalElement = document.getElementById("deleteModal");
        // Use Bootstrap's Modal API to close the modal
        const modalInstance = Modal.getInstance(modalElement); // Using the imported Modal class
        if (modalInstance) {
          modalInstance.hide(); // Close the modal
          modalInstance.hide();
        }
        fetchActivities()
        dispatch(setLoading(false));


      } else {
        toast.error(response.payload.message || "Failed to delete Admin!");
      }
    } catch (error) {
      toast.error(error.payload.message || "Something went wrong!");
    }
  };

  const handleSearch = () => {
    setSearchQuery(searchQuery)
  }
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  useEffect(() => {
    if (searchQuery && prevSearchQuery.current !== searchQuery) {
      setCurrentPage(1); // Only reset page on a new search, not when clearing
    }
    prevSearchQuery.current = searchQuery;
  }, [searchQuery]);



  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Admin Management</p>
              <div className="text-center">
                <a
                  href="/superadmin/admin-management/add_admin"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i class="fa-solid fa-plus text-white"></i>Add New
                </a>
              </div>
            </div>

            <div class="card">
              <div
                class="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p class="mb-0">Admin Details</p>
                <div class="d-flex">


                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value || "")

                    }

                    onKeyDown={handleKeyDown}
                    type="text"
                    class="form-control me-2"
                    placeholder="Search"
                  />

                  {false && (
                    <button className="btn btn-light me-2">
                      <i className="fas fa-search"></i>
                    </button>
                  )}
                  <button class="btn btn-light">
                    <i
                      class="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div class="table-responsive">

                <table class="table table-striped mb-0">
                  <thead class="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small text-center">S.No</th>
                      <th className="p-2 text-dark small text-center">Name</th>
                      <th className="p-2 text-dark small text-center">Roll</th>
                      <th className="p-2 text-dark small text-center">Email</th>
                      <th className="p-2 text-dark small text-center">
                        MobileNumber
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Status
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Active/Inactive
                      </th>

                      <th className="p-2 text-dark small text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {error ? (
                      <tr>
                        <td className="text-center" colSpan="7">
                          {error}
                        </td>
                      </tr>
                    ) : superAdminData?.data && superAdminData.data.length > 0 ? (
                      superAdminData.data.map((data, index) => (
                        <tr key={index}>
                          <td>{currentPage === 1 ? index + 1 : (currentPage - 1) * 10 + index + 1}</td>
                          <td className="text-center">{data.adminname}</td>
                          <td className="text-center">
                            {/* Role Badge Display */}
                            {data.role_id === "Admin" ? (
                              <span className="badge bg-primary">Admin</span>
                            ) : data.role_id === "Parent" ? (
                              <span className="badge bg-success">Parent</span>
                            ) : data.role_id === "Teacher" ? (
                              <span className="badge bg-warning">Teacher</span>
                            ) : data.role_id === "Finance" ? (
                              <span className="badge bg-danger">Finance</span>
                            ) : (
                              <span className="badge bg-info">
                                {data.role_id}
                              </span>
                            )}
                          </td>

                          <td className="text-center">{data.email}</td>
                          <td className="text-center">
                            +91 {data.phone_number}
                          </td>
                          <td>
                            <span
                              className={`badge ${data.status === "1" ? "bg-success" : "bg-danger"
                                }`}
                            >
                              {data.status === "1" ? "Active" : "Inactive"}
                            </span>
                          </td>

                          <td className="text-center">
                            <div className="action-container w-100 d-flex justify-content-center">
                              <div className="checkbox">
                                <input
                                  type="checkbox"
                                  id={`toggle-${data._id}`} // Unique ID
                                  checked={data.status === "1"} // Controlled by status
                                  onChange={() => handleStatusToggle(data)} // Toggle function
                                />
                                <label
                                  htmlFor={`toggle-${data._id}`}
                                  className="checkbox-container"
                                >
                                  <div className="mark"></div>
                                </label>
                              </div>
                            </div>
                          </td>


                          <td className="text-center">
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              class="btn btn-primary btn-sm"
                              onClick={() => detailViewClick(data)}
                            >
                              <i class="fas fa-eye"></i>
                            </a>
                            {/* edito */}
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#EditModal"
                              class="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                              onClick={() => handleEditClick(data)}
                            >
                              <i class="fas fa-edit"></i>
                            </a>
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#deleteModal"
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteClick(data)}
                            >
                              <i className="fas fa-trash"></i>
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="text-center" colSpan="7">
                          No activities found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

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
                  <p className="text-dark fw-semibold">Admin Detail</p>
                  <dl className="row">
                    <dt className="col-sm-4 fw-semibold small">Name</dt>
                    <dd className="col-sm-8 small">{selecteddata.adminname}</dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Email Address
                    </dt>
                    <dd className="col-sm-8 small">{selecteddata.email}</dd>

                    <dt className="col-sm-4 fw-semibold small">Role</dt>
                    <dd className="col-sm-8 small">
                      <span className="badge bg-primary">
                        {selecteddata.role_id}
                      </span>
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Phone Number</dt>
                    <dd className="col-sm-8 small">
                      +91 {selecteddata.phone_number}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Address</dt>
                    <dd className="col-sm-8 small">{selecteddata.address}</dd>

                    <dt className="col-sm-4 fw-semibold small">Pincode</dt>
                    <dd className="col-sm-8 small">{selecteddata.pincode}</dd>

                    <dt className="col-sm-4 fw-semibold small">Location</dt>
                    <dd className="col-sm-8 small">
                      {selecteddata.state_name}, {selecteddata.city_name}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Status</dt>
                    <dd className="col-sm-8 small">
                      {Number(selecteddata.status) === 1 ? (
                        <span className="badge bg-success">Active</span>
                      ) : (
                        <span className="badge bg-danger">Inactive</span>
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
          </div>
        </div>
      </div>
      {/* Edit Modal */}
      <div
        class="modal fade"
        id="EditModal"
        tabindex="-1"
        aria-labelledby="EditModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-body">
              <p class="text-dark fw-semibold">Edit Admin</p>
              <div>
                <form
                  onSubmit={updateAdmin_formik.handleSubmit}
                  className="px-4 py-2"
                >
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">Name :</label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="adminname"
                        className="form-control"
                        value={updateAdmin_formik.values.adminname}
                        onChange={(e) => {
                          const onlyLetters = e.target.value.replace(/[0-9]/g, ""); // Remove numbers
                          updateAdmin_formik.setFieldValue("adminname", onlyLetters);
                        }}
                      />
                      {updateAdmin_formik.touched.adminname &&
                        updateAdmin_formik.errors.adminname && (
                          <div className="small mt-1">
                            {updateAdmin_formik.errors.adminname}
                          </div>
                        )}
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Email Address :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        value={updateAdmin_formik.values.email}
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      />
                      <small className="invalid-feedback-error">
                        Note : You can't update this field. Contact Admin.
                      </small>
                      {updateAdmin_formik.touched.email &&
                        updateAdmin_formik.errors.email && (
                          <div className="small mt-1">
                            {updateAdmin_formik.errors.email}
                          </div>
                        )}
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Phone number :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="phone_number"
                        className="form-control"
                        value={updateAdmin_formik.values.phone_number}
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      />
                      <small className="invalid-feedback-error">
                        Note : You can't update this field. Contact Admin.
                      </small>
                      {updateAdmin_formik.touched.phone_number &&
                        updateAdmin_formik.errors.phone_number && (
                          <div className="small mt-1">
                            {updateAdmin_formik.errors.phone_number}
                          </div>
                        )}
                    </div>
                  </div>

                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">Role :</label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="role_name"
                        className="form-control"
                        value={updateAdmin_formik.values.role_name}
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      />

                      <small className="invalid-feedback-error">
                        Note : You can't update this field. Contact Admin.
                      </small>
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Country :
                    </label>
                    <div class="col-sm-8">
                      <select
                        type="text"
                        name="country_name"
                        className="form-select"
                        value={
                          updateAdmin_formik.values.country_name || "India"
                        }
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      >
                        <option value="India">India</option>
                      </select>
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">State :</label>
                    <div class="col-sm-8">
                      <select
                        type="text"
                        name="state_name"
                        className="form-select"
                        value={
                          updateAdmin_formik.values.state_name || "Tamil Nadu"
                        }
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      >
                        <option value="Tamil Nadu">Tamil Nadu</option>
                      </select>
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">City :</label>
                    <div class="col-sm-8">
                      <select
                        type="text"
                        name="city_name"
                        className="form-select"
                        value={updateAdmin_formik.values.city_name}
                        onChange={updateAdmin_formik.handleChange}
                        disabled
                      >
                        <option>Select City</option>
                        {citieslist.map((city) => (
                          <option>{city.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Address :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="address"
                        className="form-control"
                        value={updateAdmin_formik.values.address}
                        onChange={updateAdmin_formik.handleChange}
                      />
                      {updateAdmin_formik.touched.address &&
                        updateAdmin_formik.errors.address && (
                          <div className="small mt-1">
                            {updateAdmin_formik.errors.address}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Status :
                    </label>
                    <div className="col-sm-8 d-flex align-items-center">
                      <label className="col-sm-3 col-form-label small">
                        <input
                          type="radio"
                          value="1"
                          name="status"
                          checked={updateAdmin_formik.values.status === "1"}
                          onChange={() =>
                            updateAdmin_formik.setFieldValue("status", "1")
                          }
                        />
                        Active
                      </label>
                      <label className="col-sm-3 col-form-label small">
                        <input
                          type="radio"
                          value="2"
                          name="status"
                          checked={updateAdmin_formik.values.status === "2"}
                          onChange={() =>
                            updateAdmin_formik.setFieldValue("status", "2")
                          }
                        />
                        Inactive
                      </label>
                    </div>
                  </div>

                  <div className="w-100 text-center mt-2">
                    <div class="text-end">
                      <button
                        type="submit"
                        onClick={updateAdmin_formik.handleUpdate}
                        data-bs-dismiss="modal"
                        // href="#"
                        className="btn"
                        style={{
                          border: "1px solid #170645",
                          color: "#000",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                      >
                        Update
                      </button>
                      <button
                        class="btn rounded-2 ms-4"
                        style={{
                          backgroundColor: " #170645",
                          color: "#fff",
                          fontSize: "15px",
                          padding: "10px 35px",
                        }}
                        data-bs-dismiss="modal"
                        onClick={() => updateAdmin_formik.resetForm()}
                      >
                        Cancel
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
                {selectedAdmin?.adminname ? selectedAdmin.adminname : ""}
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
                onClick={() => deleteAdmin(selectedAdmin._id)}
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

export default Admin_Management;
