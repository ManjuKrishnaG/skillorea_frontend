import React, { useEffect, useState,useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Modal } from "bootstrap";
import {listAllTeachers ,updateTeacher,TeacherDelete} from "../../redux/super_admin/teacherSlice.js"
import { toast } from "react-toastify";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { useFormik } from "formik";
import { city_list } from "../../api_services/apiService.js";
import Sidebar from "../../layouts/sidebar.jsx";

const Teacher_List = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [statusUpdated, setStatusUpdated] = useState(false);
    const [currentPage, setCurrentPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState("")
    const prevSearchQuery = useRef(searchQuery);
    const [loading, setLoading] = useState(true); // Loading state
    const [error, setError] = useState(null);
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [selecteddata, setSelectedData] = useState([]);
    const [citieslist, setCitiesList] = useState([]);
    const { teacherData , totalPages} = useSelector(state => state.teacher_list || {}) 

    const dispatch = useDispatch();

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    useEffect(() => {
        dispatch(listAllTeachers({ page: currentPage, limit: 10,search: searchQuery }))
      }, [dispatch, currentPage, searchQuery])

 
    const handleStatusToggle = async (data) => {
        const updatedStatus = data.status === "1" ? "2" : "1";
    
        try {
          const response = await dispatch(updateTeacher({ _id: data._id, status: updatedStatus }));
          const { message, statusCode } = response.payload;
    
          if (statusCode === 201) {
            toastSuccess(message || "Teacher status updated!");
            setStatusUpdated((prev) => !prev);
            dispatch(listAllTeachers({ page: currentPage, limit: 10, search: searchQuery }));
          } else {
            toastError(message || "Failed to update status.");
          }
        } catch (error) {
          console.error("Error updating status:", error);
        }
      };
    
       useEffect(() => {
         dispatch(listAllTeachers())
       }, [statusUpdated]);
       
    
      const handleEditClick = (data) => {
        setSelectedData(data);
      };
    
      const handleDeleteClick = (data) => {
        setSelectedTeacher(data);
      };
    
      const detailViewClick = (data) => {
        setSelectedData(data);
      };
     
      
    
        const updateTeacher_formik = useFormik({
          enableReinitialize: true,
          initialValues: {
            teacher_id: selecteddata?._id,
            teacher_name: selecteddata?.teacher_name,
            email: selecteddata?.email,
            phone_number: selecteddata?.phone_number,
            slot_time: selecteddata?.slot_time,
            subject: selecteddata?.subject,
            board:selecteddata?.board,
            country_id: "101",
            country_name: "India",
            state_id: "35",
            state_name: "Tamil Nadu",
            city_id: selecteddata?.city_id,
            city_name: selecteddata?.city_name,
            address:selecteddata?.address,
            pincode:selecteddata?.pincode,
            status:selecteddata?.status
      
          },
          // validationSchema: admin_updation_Validation_Schema,
          onSubmit: async (values, { setSubmitting }) => {
            const buttonText = document.activeElement?.textContent?.trim();
      
            if (buttonText === "Cancel") {
              setSubmitting(false);
              return;
            }
            try {
              const result = await dispatch(updateTeacher(values));
              if (result.error) {
                const errorMessage =
                  result.error?.message || "Failed to update Teacher!";
                toastError(errorMessage);
                return;
              }
      
              const { statusCode, message } = result.payload || {};
              if (statusCode === 201) {
                toastSuccess(message || "Teacher Updated successfully!");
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
              setCitiesList(data.data.data);
            } catch (error) {
              console.error("Error fetching data:", error);
            }
          };
      
          fetchCityData();
        }, []);


      // useEffect(() => {
      //     const timeout = setTimeout(() => {
      //     }, 2000);
        
      //     return () => clearTimeout(timeout); // Fix: Pass the timeout ID
      //   }, [teacherData]);

        const deleteTeacher = async (data) => {
            try {
              const response = await dispatch(TeacherDelete(data));
              
        
              if (response.payload.statusCode === 201) {
                

                toast.success(response.payload.message || "Admin deleted successfully");
                // Fetch the modal element using its ID
                const modalElement = document.getElementById("deleteModal");
                // Use Bootstrap's Modal API to close the modal
                const modalInstance = Modal.getInstance(modalElement); // Using the imported Modal class
                if (modalInstance) {
                  modalInstance.hide(); // Close the modal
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

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">Teacher List</p>
                            <div className="text-center">
                                <div className="text-center">
                                    <a
                                        href="/superadmin/create/teacher"
                                        className="btn px-3 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}
                                    >
                                        <i class="fa-solid fa-plus text-white"></i>Add New
                                    </a>
                                </div>                            </div>
                        </div>

                        <div className="card">
                            <div
                                className="card-header text-white d-flex justify-content-between align-items-center"
                                style={{ backgroundColor: "#170645" }}
                            >
                                <p className="mb-0">Teacher List Details</p>
                                <div className="d-flex">
                                    <input
                                        type="text"
                                        className="form-control me-2"
                                        placeholder="Search"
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
                                            <th className="p-2 text-dark small text-center">S.No</th>
                                            <th className="p-2 text-dark small text-center">Name</th>
                                            <th className="p-2 text-dark small text-center">Email</th>
                                            <th className="p-2 text-dark small text-center">Class</th>
                                            <th className="p-2 text-dark small text-center">Subject</th>
                                            <th className="p-2 text-dark small text-center">Status</th>
                                            <th className="p-2 text-dark small text-center">Active / In-Active</th>
                                            <th className="p-2 text-dark small text-center">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                    {error ? (
                      <tr>
                        <td className="text-center" colSpan="6">{error}</td>
                      </tr>
                    ) : teacherData && teacherData.length > 0 ? (
                      teacherData ?.map((data, index) => (
                        <tr key={index}>
                          <td className="text-center">
                            {currentPage === 1 ? index + 1 : (currentPage - 1) * 10 + index + 1}
                          </td>
                          <td className="text-center">{data.teacher_name}</td>
                          <td className="text-center">{data.email}</td>
                          <td className="text-center">{data.class_name}</td>
                          <td className="text-center">{data.subject}</td>
                          <td className="text-center">
                            <span className={`badge ${data.status === "1" ? "bg-success" : "bg-danger"}`}>
                              {data.status === "1" ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="text-center">
                            <div className="action-container d-flex justify-content-center">
                              <div className="checkbox">
                                <input
                                  type="checkbox"
                                  id={`toggle-${data._id}`}
                                  checked={data.status === "1"}
                                  onChange={() => handleStatusToggle(data)}
                                />
                                <label htmlFor={`toggle-${data._id}`} className="checkbox-container">
                                  {/* <div className="mark"></div> */}
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-center">
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              className="btn btn-primary btn-sm"
                              onClick={() => detailViewClick(data)}
                            >
                              <i className="fas fa-eye"></i>
                            </a>
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#EditModal"
                              className="btn btn-warning text-white btn-sm mx-2"
                              onClick={() => handleEditClick(data)}
                            >
                              <i className="fas fa-edit"></i>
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
                        <td className="text-center" colSpan="6">No teachers found.</td>
                      </tr>
                    )}
                  </tbody>
                                </table>
                            </div>
                        </div>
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
                        {selecteddata && (
                <>
                  <p className="text-dark fw-semibold">Teacher Detail</p>
                  <dl className="row">
                    <dt className="col-sm-4 fw-semibold small">Name</dt>
                    <dd className="col-sm-8 small">{selecteddata.teacher_name}</dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Email Address
                    </dt>
                    <dd className="col-sm-8 small">{selecteddata.email}</dd>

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
                  onSubmit={updateTeacher_formik.handleSubmit}
                  className="px-4 py-2"
                >
                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">Name :</label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="adminname"
                        className="form-control"
                        value={updateTeacher_formik.values.teacher_name}
                        onChange={(e) => {
                          const onlyLetters = e.target.value.replace(/[0-9]/g, ""); // Remove numbers
                          updateTeacher_formik.setFieldValue("teacher_name", onlyLetters);
                        }}
                      />
                      {updateTeacher_formik.touched.teacher_name &&
                        updateTeacher_formik.errors.teacher_name && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.teacher_name}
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
                        value={updateTeacher_formik.values.email}
                        onChange={updateTeacher_formik.handleChange}
                        disabled
                      />
                      <small>
                        Note : You can't update this field. Contact Admin.
                      </small>
                      {updateTeacher_formik.touched.email &&
                        updateTeacher_formik.errors.email && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.email}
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
                        value={updateTeacher_formik.values.phone_number}
                        onChange={updateTeacher_formik.handleChange}
                        disabled
                      />
                      <small>
                        Note : You can't update this field. Contact Admin.
                      </small>
                       {updateTeacher_formik.touched.phone_number &&
                        updateTeacher_formik.errors.phone_number && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.phone_number}
                          </div>
                        )}
                    </div>
                  </div>

                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Slot_Time :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="slot_time"
                        className="form-control"
                        value={updateTeacher_formik.values.slot_time}
                        onChange={updateTeacher_formik.handleChange}
                      />
                       {updateTeacher_formik.touched.slot_time &&
                        updateTeacher_formik.errors.slot_time && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.slot_time}
                          </div>
                        )}
                    </div>
                  </div>

                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Subject :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        value={updateTeacher_formik.values.subject}
                        onChange={updateTeacher_formik.handleChange}
                      />
                       {updateTeacher_formik.touched.subject &&
                        updateTeacher_formik.errors.subject && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.subject}
                          </div>
                        )}
                    </div>
                  </div>

                  <div class="mb-3 row">
                    <label class="col-sm-3 col-form-label small">
                      Board :
                    </label>
                    <div class="col-sm-8">
                      <input
                        type="text"
                        name="board"
                        className="form-control"
                        value={updateTeacher_formik.values.board}
                        onChange={updateTeacher_formik.handleChange}
                      />
                       {updateTeacher_formik.touched.board &&
                        updateTeacher_formik.errors.board && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.board}
                          </div>
                        )}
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
                          updateTeacher_formik.values.country_name || "India"
                        }
                        onChange={updateTeacher_formik.handleChange}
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
                          updateTeacher_formik.values.state_name || "Tamil Nadu"
                        }
                        onChange={updateTeacher_formik.handleChange}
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
                        value={updateTeacher_formik.values.city_name}
                        onChange={updateTeacher_formik.handleChange}
                        disabled
                      >
                        <option>Select City</option>
                        {citieslist?.map((city) => (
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
                        value={updateTeacher_formik.values.address}
                        onChange={updateTeacher_formik.handleChange}
                      />
                       {updateTeacher_formik.touched.address &&
                        updateTeacher_formik.errors.address && (
                          <div className="small mt-1">
                            {updateTeacher_formik.errors.address}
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
                          checked={updateTeacher_formik.values.status === "1"}
                          onChange={() =>
                            updateTeacher_formik.setFieldValue("status", "1")
                          }
                        />
                        Active
                      </label>
                      <label className="col-sm-3 col-form-label small">
                        <input
                          type="radio"
                          value="2"
                          name="status"
                          checked={updateTeacher_formik.values.status === "2"}
                          onChange={() =>
                            updateTeacher_formik.setFieldValue("status", "2")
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
                        onClick={updateTeacher_formik.handleUpdate}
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
                        onClick={() => updateTeacher_formik.resetForm()}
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
                className="modal fade"
                id="deleteModal"
                tabIndex="-1"
                aria-labelledby="deleteModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                    <div class="modal-content">
            <div class="modal-body">
              <p className="fw-semibold mb-4">Delete Teacher Detail</p>
              <p className="text-center">Are you sure you want to delete?</p>
              <p className="text-center">
                {" "}
                {selectedTeacher?.teacher_name ? selectedTeacher.teacher_name : ""}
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
                onClick={() => deleteTeacher(selectedTeacher._id)}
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
            </div>

            <style>
                {`
                    .checkbox {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }

                    .checkbox input[type=checkbox] {
                        display: none;
                    }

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

                    .checkbox input[type=checkbox]:checked + label {
                        background-color: #170645;
                    }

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

                    .checkbox input[type=checkbox]:checked + label::after {
                        left: 27px;
                    }
                `}
            </style>
        </div>
    );
};

export default Teacher_List;