import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { Modal } from "bootstrap";
import Sidebar from "../../layouts/sidebar";

const Permission_List = () => {
    const [isToggled, setIsToggled] = useState(false);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">Permission List</p>
                            <div className="text-center">
                                <div className="text-center">
                                    <a
                                        href="/superadmin/permission/add_permission
                            "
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
                                <p className="mb-0">Student Details</p>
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
                                            <th className="p-2 text-dark small text-center">Permissions</th>
                                            <th className="p-2 text-dark small text-center">Sub category count</th>
                                            <th className="p-2 text-dark small text-center">Status</th>
                                            <th className="p-2 text-dark small text-center">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td className="text-center">1</td>
                                            <td className="text-center">Permission 1</td>
                                            <td className="text-center">5</td>
                                            <td className="text-center">
                                                <div className="checkbox">
                                                    <input type="checkbox" id="toggle-1" />
                                                    <label htmlFor="toggle-1"></label>
                                                </div>
                                            </td>
                                            <td className="text-center">
                                                <a
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#exampleModal"
                                                    className="btn btn-primary btn-sm"
                                                >
                                                    <i className="fas fa-eye"></i>
                                                </a>

                                                <a href="/superadmin/permission/edit_permission"
                                                    className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </a>

                                                <a
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#deleteModal"
                                                    className="btn btn-danger btn-sm"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </a>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="text-center">2</td>
                                            <td className="text-center">Permission 2</td>
                                            <td className="text-center">3</td>
                                            <td className="text-center">
                                                <div className="checkbox">
                                                    <input type="checkbox" id="toggle-2" />
                                                    <label htmlFor="toggle-2"></label>
                                                </div>
                                            </td>
                                            <td className="text-center">
                                                <a
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#exampleModal"
                                                    className="btn btn-primary btn-sm"
                                                >
                                                    <i className="fas fa-eye"></i>
                                                </a>

                                                <a href="/superadmin/permission/edit_permission"
                                                    className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                                                >
                                                    <i className="fas fa-edit"></i>
                                                </a>

                                                <a
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#deleteModal"
                                                    className="btn btn-danger btn-sm"
                                                >
                                                    <i className="fas fa-trash"></i>
                                                </a>
                                            </td>
                                        </tr>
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
                            <p className="text-dark fw-semibold">Student Detail</p>
                            <dl className="row">
                                <dt className="col-sm-4 fw-semibold small">Student Name</dt>
                                <dd className="col-sm-8 small">John Doe</dd>

                                <dt className="col-sm-4 fw-semibold small">Email</dt>
                                <dd className="col-sm-8 small">john.doe@example.com</dd>

                                <dt className="col-sm-4 fw-semibold small">Gender</dt>
                                <dd className="col-sm-8 small">Male</dd>

                                <dt className="col-sm-4 fw-semibold small">Mobile Number</dt>
                                <dd className="col-sm-8 small">1234567890</dd>
                            </dl>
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
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-9">
                                        <div className="d-flex align-items-center">
                                            <label className="form-label col-3">Student ID</label>
                                            <input type="text" className="form-control col-5" value="ST-SltEZO" readOnly />
                                        </div>
                                    </div>
                                    <div className="col-md-9">
                                        <div className="d-flex align-items-center">
                                            <label className="form-label col-3">Student Name</label>
                                            <input type="text" className="form-control col-5" value="John Doe" />
                                        </div>
                                    </div>
                                    <div className="col-md-9">
                                        <div className="d-flex align-items-center">
                                            <label className="form-label col-3">Email</label>
                                            <input type="email" className="form-control col-5" value="john.doe@example.com" />
                                        </div>
                                    </div>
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
                                        >
                                            Cancel
                                        </button>
                                        <button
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
                            <p className="fw-semibold mb-4">Delete Student Detail</p>
                            <p className="text-center">Are you sure you want to delete?</p>
                            <p className="text-center">John Doe</p>
                            <div className="w-100 d-flex justify-content-center">
                                <div
                                    className="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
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

export default Permission_List;