import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  delete_vendor,
  get_vendors,
  vendor_approved,
} from "../../redux/super_admin/vendorSlice";
import Pagination from "../student/Pagination";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Modal } from "bootstrap";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import Sidebar from "../../layouts/sidebar";
window.bootstrap = { Modal };

const Wellness_Sports_Admin = () => {
  const [selectedVendor, setSelectedVendor] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isToggled, setIsToggled] = useState(false);
  const [wellnessDetailData, setWellnessDetaildata] = useState(null);
  const [selectedvendordetailview, setSelecteddata] = useState([]);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const { vendor } = useSelector((state) => state.vendor);

  // Add a state to track the previous page

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      // Always reset to page 1 when search term changes
      if (searchTerm) {
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // GET VENDOR LIST
  useEffect(() => {
    const getVendorDetailList = async () => {
      try {
        const response = await dispatch(
          get_vendors({
            limit: 5,
            page: currentPage,
            search: debouncedSearch,
          })
        );
        if (get_vendors.fulfilled.match(response)) {
          setWellnessDetaildata(response.payload?.data?.data);
        }
      } catch (err) {
        console.error("Error fetching wellness details:", err);
        setError(true);
      }
    };

    getVendorDetailList();
  }, [dispatch, currentPage, debouncedSearch]);

  // In your component file (wellness_sports.jsx)
  const handleDelete = async (vendorId) => {
    try {
      await dispatch(delete_vendor(vendorId)).unwrap();

      // Close modal properly
      const modal = bootstrap.Modal.getInstance(
        document.getElementById("deleteModal")
      );
      if (modal) {
        modal.hide();
      }

      // Refresh vendor list
      const response = await dispatch(
        get_vendors({
          limit: 5,
          page: currentPage,
          search: debouncedSearch,
        })
      );

      if (get_vendors.fulfilled.match(response)) {
        setWellnessDetaildata(response.payload?.data?.data);
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const Approved_vendor = async (data) => {
    setLoading(true);
    try {
      const response = await dispatch(vendor_approved(data));

      const { statusCode } = response.payload.data;
      if (statusCode === 201) {
        toastSuccess(
          response.payload.message || "Vendor Approved Successfully"
        );
      } else {
        toastError(response.payload.message || "Error In VEndor Approve");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Approved_vendor();
  }, []);
  // In your JSX:

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">VENDOR LIST</p>
              <div className="text-center">
                {/* <div className="text-center">
                                    <a
                                        href="/superadmin/wellness/add"
                                        className="btn px-3 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}
                                    >
                                        <i class="fa-solid fa-plus text-white me-1"></i>Add New
                                    </a>
                                </div>                      */}
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0"></p>
                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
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
                      <th className="p-2 text-dark small text-center">
                        Vendor Name
                      </th>

                      <th className="p-2 text-dark small text-center">
                        Academy Name
                      </th>
                      <th className="p-2 text-dark small text-center">Email</th>
                      <th className="p-2 text-dark small text-center">
                        Mobile Number
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Approved/Disapproved
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Status
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {wellnessDetailData && wellnessDetailData.length > 0 ? (
                      wellnessDetailData.map((item, index) => (
                        <tr key={index}>
                          <td>
                            {currentPage === 1
                              ? index + 1
                              : (currentPage - 1) * 5 + index + 1}
                          </td>
                          <td className="text-center">{item.vendor_name}</td>
                          <td className="text-center">{item.academic_name}</td>
                          <td className="text-center">{item.email}</td>
                          <td className="text-center">
                            +91 {item.mobile_number}
                          </td>
                          <td className="text-center">
                            {item.approved_status ? (
                              <span
                                className="d-inline-flex align-items-center gap-1 text-success"
                                style={{
                                  fontSize: "13px",
                                  backgroundColor: "transparent",
                                }}
                                onClick={() =>
                                  Approved_vendor({
                                    email: item.email,
                                    approved_status: 2,
                                  })
                                }
                              >
                                <span
                                  style={{
                                    width: "8px",
                                    height: "8px",
                                    backgroundColor: "green",
                                    borderRadius: "50%",
                                    display: "inline-block",
                                  }}
                                ></span>
                                Approved
                              </span>
                            ) : (
                              <span
                                className="d-inline-flex align-items-center gap-1 text-danger"
                                style={{ fontSize: "13px" }}
                              >
                                <span
                                  style={{
                                    width: "8px",
                                    height: "8px",
                                    backgroundColor: "red",
                                    borderRadius: "50%",
                                    display: "inline-block",
                                  }}
                                ></span>
                                Disapproved
                              </span>
                            )}
                          </td>

                          <td className="text-center">
                            {item.vendor_status === "1" && (
                              <span className="badge bg-success">Active</span>
                            )}
                            {item.vendor_status === "2" && (
                              <span className="badge bg-danger">Inactive</span>
                            )}
                          </td>
                          <td className="text-center d-flex justify-content-around align-items-center">
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#viewModal"
                              className="btn btn-primary btn-sm"
                              onClick={() => setSelectedVendor(item)}
                            >
                              <i className="fas fa-eye"></i>
                            </a>

                            {/* Uncomment and update if needed */}
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#EditModal"
                              className="btn btn-warning text-white btn-sm"
                              onClick={() => setSelectedVendor(item)}
                            >
                              <i className="fas fa-edit"></i>
                            </a>

                            <a
                              className="btn btn-danger btn-sm"
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedVendor(item);
                                const modal = new bootstrap.Modal(
                                  document.getElementById("deleteModal")
                                );
                                modal.show();
                              }}
                            >
                              <i className="fas fa-trash"></i>
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center">
                          No data available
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
                // totalPages={vendor.totalPages}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <div
        className="modal fade"
        id="viewModal"
        tabIndex="-1"
        aria-labelledby="viewModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              {selectedVendor && (
                <>
                  <p className="text-dark fw-semibold fs-5">Vendor Detail</p>
                  <dl className="row">
                    <dt className="col-sm-4 fw-semibold small">Vendor Name</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.vendor_name || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Email</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.email || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Mobile Number
                    </dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.mobile_number || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Academic Name
                    </dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.academic_name || "N/A"}
                    </dd>

                    {/* <dt className="col-sm-4 fw-semibold small">State</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.state_name || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">City</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.city_name || "N/A"}
                    </dd> */}

                    <dt className="col-sm-4 fw-semibold small">Location</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.city_name || "N/A"},{" "}
                      {selectedVendor?.state_name || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Address</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.address || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Locality</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.locality || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">Pincode</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor?.pincode || "N/A"}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Vendor Status
                    </dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor.vendor_status === "1" && (
                        <span className="badge bg-success">Active</span>
                      )}
                      {selectedVendor.vendor_status === "2" && (
                        <span className="badge bg-danger">Inactive</span>
                      )}
                    </dd>

                    <dt className="col-sm-4 fw-semibold small">
                      Approved Status
                    </dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor.approved_status ? (
                        <span className="badge bg-success">Approved</span>
                      ) : (
                        <span className="badge bg-danger">Disapproved</span>
                      )}
                    </dd>
                    <dt className="col-sm-4 fw-semibold small">Shop Status</dt>
                    <dd className="col-sm-8 small">
                      {selectedVendor.shop_time ? (
                        <span className="badge bg-success">Open</span>
                      ) : (
                        <span className="badge bg-danger">Close</span>
                      )}
                    </dd>
                  </dl>
                </>
              )}

              <div className="w-100 text-center">
                <button
                  className="btn btn-custom mt-3 small px-4 py-2 rounded-3"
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
        className="modal fade"
        id="EditModal"
        tabIndex="-1"
        aria-labelledby="EditModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-3">
            <div className="modal-body p-4">
              <h5 className="text-dark text-center fw-semibold mb-4">Edit Vendor Detail</h5>

              <form>
                <div className="mb-3 row align-items-center">
                  <label className="col-sm-4 col-form-label fw-semibold small">
                    Approved Status
                  </label>
                  <div className="col-sm-8">
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="approvedStatus"
                        id="approvedYes"
                        value="1"
                        defaultChecked
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="approvedYes"
                      >
                        Approved
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="approvedStatus"
                        id="approvedNo"
                        value="0"
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="approvedNo"
                      >
                        Disapproved
                      </label>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-4">
                  <button
                    type="button"
                    className="btn px-4 py-2 me-2"
                    data-bs-dismiss="modal"
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "white",
                      color: "#111",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn text-white px-4 py-2"
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Update
                  </button>
                </div>
              </form>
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
              <p className="fw-semibold mb-4">
                Delete Sports and wellness Detail
              </p>
              <p className="text-center">Are you sure you want to delete?</p>
              <p className="text-center fw-semibold">
                {selectedVendor?.academic_name}
              </p>
              <div className="w-100 d-flex justify-content-center">
                <div
                  className="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                  role="alert"
                >
                  <p
                    className="text-center text-danger mb-0 small"
                    style={{ backgroundColor: "transparent" }}
                  >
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
                onClick={() => handleDelete(selectedVendor._id)}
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

export default Wellness_Sports_Admin;
