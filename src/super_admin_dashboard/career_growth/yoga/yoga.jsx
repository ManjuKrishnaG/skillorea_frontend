import React, { useState } from "react";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";

const Superadmin_Yoga = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Dummy static data
  const schools = [
    {
      _id: "1",
      tittle: "Yoga 1",
      board_name: "CBSE",
      state_name: "Tamil Nadu",
      city_name: "Chennai",
      status: 1,
    },
    {
      _id: "2",
      tittle: "Yoga 2",
      board_name: "Matric",
      state_name: "Kerala",
      city_name: "Cochin",
      status: 2,
    },
  ];

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Yoga</p>

              <div className="text-center">
                <a
                  href="/superadmin/yoga/add"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i> Add Yoga
                </a>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Yoga Details</p>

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
                      <th className="p-2 small text-dark">S.No</th>
                      <th className="p-2 small text-dark">Tittle</th>
                      <th className="p-2 small text-dark">Status</th>
                      <th className="p-2 small text-dark">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {schools.map((s, index) => (
                      <tr key={s._id}>
                        <td>{index + 1}</td>
                        <td>{s.tittle}</td>

                        <td className="text-center">
                          <div className="action-container w-100 d-flex">
                            <div className="checkbox">
                              <input type="checkbox" />

                              <label className="checkbox-container">
                                <div className="mark"></div>
                              </label>
                            </div>
                          </div>
                        </td>
                        <td>
                          <button
                            className="btn btn-primary btn-sm me-1"
                            onClick={() => setSelectedSchool(s)}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <a href="/superadmin/yoga/edit">
                            {" "}
                            <button className="btn btn-warning btn-sm me-1 text-white">
                              <i className="fas fa-edit"></i>
                            </button>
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
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Example static pagination */}
            <div className="d-flex justify-content-between align-items-center mt-4">
              <div className="text-muted small">Showing page 1 of 1</div>
              <div>
                <button className="btn btn-sm btn-outline-secondary me-2">
                  Prev
                </button>
                <button className="btn btn-sm btn-primary">1</button>
                <button className="btn btn-sm btn-outline-secondary ms-2">
                  Next
                </button>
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
              <p className="text-center"></p>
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
              <button type="button" class="btn btn-custom">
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
      {/* Simple static Modal */}
      {selectedSchool && (
        <div
          className="modal fade show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h6 className="mb-4 fw-bold">Yoga details</h6>
              <div className="row mb-4">
                <div className="col-5 fw-semibold small">Name</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {selectedSchool.school_name}
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-5 fw-semibold small">Location</div>
                <div className="col-1">:</div>
                <div className="col-6 small fw-semibold">
                  {selectedSchool.state_name}, {selectedSchool.city_name}
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-5 fw-semibold small">Status</div>
                <div className="col-1">:</div>
                <div className="col-6 small">
                  <span
                    className={`badge ${
                      selectedSchool.status === 1 ? "bg-success" : "bg-danger"
                    }`}
                  >
                    {selectedSchool.status === 1 ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              <button
                className="btn btn-custom"
                onClick={() => setSelectedSchool(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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

export default Superadmin_Yoga;
