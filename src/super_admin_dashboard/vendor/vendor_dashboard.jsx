import React, { useState, useMemo, useEffect } from "react";
import { Table, Form, Button, Modal } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash, FaFilter, FaSearch, FaBars } from "react-icons/fa";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi"; // For Pending icon
import { useNavigate } from 'react-router-dom';
import { get_vendors_count, get_vendorslist } from "../../redux/super_admin/vendorSlice"
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../layouts/sidebar";
import { fetchMouList, fetchMouCounts } from "../../redux/super_admin/moulistSlice.js";
import { Link } from "react-router-dom";

const Superadmin_Vendor_Dashboard = () => {
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => setIsToggled(!isToggled);
    const [profileData, setProfileData] = useState([]);
    const [listData, setListData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const [showEdit, setShowEdit] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    const handleEditClose = () => setShowEdit(false);
    const handleEditShow = () => setShowEdit(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetch_vendor_list = async () => {
        setLoading(true);
        try {
            const response = await dispatch(fetchMouList());
            console.log("API Response:", response.payload);

            const { statusCode, data } = response.payload || {};
            if (statusCode === 201 && Array.isArray(data)) {
                setListData(data); // ✅ Correct status code check
            } else {
                setError("Failed to fetch vendor data");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const fetch_vendor_counts = async () => {
        setLoading(true);
        try {
            const response = await dispatch(fetchMouCounts());
            console.log("Counts API Response:", response.payload);

            const { statusCode, data } = response.payload || {};
            if ((statusCode === 200 || statusCode === 201) && data) {
                setProfileData(data); // ✅ store counts
            } else {
                setError("Failed to fetch vendor counts");
            }
        } catch (err) {
            console.error(err);
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };






    useEffect(() => {
        fetch_vendor_list();
    }, []);

    useEffect(() => {
        fetch_vendor_counts();
    }, []);

    // ✅ Use academy_name instead of academic_name
    const filteredVendors = listData?.filter((v) =>
        v.academy_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );


    const getStatusBadge = (status) => {
        switch (status) {
            case "Verified":
                return (
                    <span className="d-inline-flex align-items-center gap-2 text-success fw-semibold" style={{ backgroundColor: "transparent" }}>
                        <FaCheckCircle className="bg-white rounded-circle text-success" style={{ backgroundColor: "#d4edda", fontSize: "1rem" }} />
                        Verified
                    </span>
                );
            case "Rejected":
                return (
                    <span className="d-inline-flex align-items-center gap-2 text-danger fw-semibold" style={{ backgroundColor: "transparent" }}>
                        <FaTimesCircle className="bg-white rounded-circle text-danger" style={{ backgroundColor: "#f8d7da", fontSize: "1rem" }} />
                        Rejected
                    </span>
                );
            case "Pending":
            default:
                return (
                    <span className="d-inline-flex align-items-center gap-2 text-warning fw-semibold" style={{ backgroundColor: "transparent" }}>
                        <BiTimeFive className="bg-white rounded-circle text-warning" style={{ backgroundColor: "#fff3cd", fontSize: "1rem" }} />
                        Pending
                    </span>
                );
        }
    };
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/superadmin/vendor/all-vendor');
    };

    //     const fetch_profile_data = async () => {
    //           setLoading(true);
    //           try {
    //           const response = await dispatch(get_vendors_count());
    //           const { statusCode, data } = response.payload;
    //           if (statusCode === 201) {
    //               setProfileData(data);

    //           } else {
    //               setError("Failed to fetch profile data");
    //           }
    //           } catch (err) {
    //           setError("Something went wrong");
    //           } finally {
    //           setLoading(false);
    //           }
    //       };

    //   useEffect(() => {
    //   fetch_profile_data();

    // }, []);

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid p-3">
                        <div className="d-flex justify-content-between w-100 mt-3 mb-3">
                            <p className="fw-bold fs-6 mb-0">Mou List</p>
                            {/* <div>
                                <a
                                    href="/superadmin/admin-management/add_admin"
                                    className="btn px-3 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}
                                >
                                    <i className="fa-solid fa-plus text-white"></i> Add New
                                </a>
                            </div> */}
                        </div>


                        {/* Top Metrics */}

                        <div className="row g-3 mb-4">
                            {[
                                {
                                    icon: "fa-book",
                                    value: profileData?.totalVendors || 0,   // ✅ backend key
                                    label: "All Mou",
                                    bg: "#1F41C9",
                                    color: "#1F41C9",
                                },
                                {
                                    icon: "fa-circle-check",
                                    value: profileData?.todayCount || 0,     // ✅ backend key
                                    label: "Today Mou",
                                    bg: "#01B02D",
                                    color: "#01B02D",
                                },
                                {
                                    icon: "fa-xmark",
                                    value: profileData?.monthCount || 0,     // ✅ backend key
                                    label: "Monthly Mou",
                                    bg: "#FF0000",
                                    color: "#FF0000",
                                },
                                {
                                    icon: "fa-clock",
                                    value: profileData?.yearCount || 0,      // ✅ backend key
                                    label: "Yearly Mou",
                                    bg: "#FF9000",
                                    color: "#FF9000",
                                },
                            ].map((item, i) => (
                                <div className="col-12 col-md-3" key={i}>
                                    <div className="card text-center shadow-sm py-4 border-0 bg-light">
                                        <div className="d-flex justify-content-evenly align-items-center mb-3">
                                            <div
                                                className="px-4 py-3"
                                                style={{ backgroundColor: item.bg, borderRadius: "10%" }}
                                            >
                                                <i
                                                    className={`fa-solid ${item.icon} fs-4`}
                                                    style={{ color: "#fff" }}
                                                ></i>
                                            </div>
                                            <div className="text-center">
                                                <h3 className="fw-bold" style={{ color: item.color }}>
                                                    {item.value}
                                                </h3>
                                                <p className="text-muted mb-0 fw-bold">{item.label}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="container-fluid">
                            {/* Search */}
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h6 className="mb-1 fw-bold">
                                    Mou Details
                                </h6>
                                {/* <span onClick={handleClick} className="fw-semibold text-muted small" style={{ cursor: 'pointer' }}>
                                    View All
                                </span> */}
                                <div className="text-end">
                                              <Link
                                                to="/superadmin/vendor/all-vendor"
                                                className="btn btn-custom fw-semibold text-decoration-none mb-2"
                                              >
                                                View More
                                              </Link>
                                </div>
                            </div>
                            <div
                                className="card-header d-flex justify-content-between align-items-center rounded-top"
                                style={{
                                    background:
                                        "linear-gradient(180deg, rgba(1,10,67,1) 0%, rgba(1,10,122,1) 90%)",
                                    padding: "0.5rem 1rem",
                                }}
                            >
                                <h6 className="mb-0 text-white">Vendor list</h6>
                                <div className="d-flex align-items-center gap-2">
                                    <input
                                        type="text"
                                        className="form-control p-1"
                                        placeholder="Search Vendor..."
                                        style={{ maxWidth: 250 }}
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}

                                    />
                                    
                                </div>
                            </div>
                            {/* Table */}

                            <div className="table-responsive border bg-white rounded-bottom">
                                <Table striped className="align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="align-middle p-2 small">
                                                <div className="form-check form-check-inline m-0">
                                                    S.No
                                                </div>
                                            </th>
                                            <th className="p-2 small">Business Name ⬍</th>
                                            {/* <th className="p-2 small">Location ⬍</th> */}
                                            <th className="p-2 small">Address</th>
                                            <th className="p-2 small">Status</th>
                                            <th className="p-2 small">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredVendors?.length > 0 ? (
                                            filteredVendors.map((vendor, index) => (
                                                <tr key={vendor._id || index}>
                                                    <td className="align-middle">
                                                        <div className="form-check form-check-inline m-0">
                                                            {index + 1}
                                                        </div>
                                                    </td>
                                                    <td>{vendor.academy_name || "-"}</td> {/* ✅ Fixed */}
                                                    {/* <td>{vendor.locality || "-"}</td> */}
                                                    <td>{vendor.address || "-"}</td>
                                                    {/* <td>
                                                        {vendor.vendor_status === 1
                                                            ? "Active"
                                                            : vendor.vendor_status === 2
                                                                ? "Inactive"
                                                                : "Unknown"}
                                                    </td> */}
                                                     <td>
                                                        <span
                                                            className={`badge ${vendor.vendor_status === 1 ? "bg-success" : "bg-danger"}`}
                                                        >
                                                            {vendor.vendor_status === 1 ? "Active" : "Inactive"}
                                                        </span>
                                                    </td>
                                                    

                                                    <td className="text-center">
                                                        <Button
                                                            className="px-2 py-1 action-btn view-btn"
                                                            onClick={() => {
                                                                setSelectedRow(vendor);   // ✅ use vendor instead of row
                                                                handleEditShow();
                                                            }}
                                                        >
                                                            <FaEye />
                                                        </Button>

                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="9" className="text-center text-muted">
                                                    No vendors found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </div>
                            <Modal show={showEdit} onHide={handleEditClose} centered>
                                <Modal.Header closeButton>
                                    <Modal.Title>View Branch Details</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    {selectedRow ? (
                                        <div>
                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Vendor Name</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                    {selectedRow.signingAuthority_Name}
                                                </div>
                                            </div>

                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Academy Name</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                    {selectedRow.academy_name}
                                                </div>
                                            </div>

                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Date</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                    {selectedRow.date}
                                                </div>
                                            </div>
                                            
                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Address</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                    {selectedRow.address}
                                                </div>
                                            </div>
                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Pdf</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                    {selectedRow.pdf}
                                                </div>
                                            </div>
                                            <div className="row mb-2">
                                                <div className="col-5 small fw-semibold">Status</div>
                                                <div className="col-1">:</div>
                                                <div className="col-6 small fw-semibold">
                                                    {" "}
                                                   {selectedRow.vendor_status === 1 ? (
                                                    <span className="badge-status accepted">Active</span>
                                                    ) : selectedRow.vendor_status === 2 ? (
                                                    <span className="badge-status pending">Inactive</span>
                                                    ) : (
                                                    <span className="badge-status unknown">Unknown</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <p>No data available</p>
                                    )}
                                </Modal.Body>
                                <Modal.Footer className="justify-content-center">
                                    <Button onClick={handleEditClose} className="btn-custom-cancel">
                                        Close
                                    </Button>
                                </Modal.Footer>
                            </Modal>
                            
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default Superadmin_Vendor_Dashboard;
