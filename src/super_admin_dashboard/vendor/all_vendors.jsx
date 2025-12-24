import React, { useState, useEffect, useMemo, useRef } from "react";
import { Table, Form, Button, Modal } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash, FaFilter, FaSearch, FaBars } from "react-icons/fa";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { BiTimeFive } from "react-icons/bi"; // For Pending icon
import { useNavigate } from 'react-router-dom';
import { get_vendorslist } from "../../redux/super_admin/vendorSlice"
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../layouts/sidebar";
import { fetchMouList } from "../../redux/super_admin/moulistSlice.js";
import Pagination from "../../components/pagination";
import { useDebounce } from "../../hooks/useDebounce.js";
import { Link } from "react-router-dom";


const Superadmin_All_Vendor = () => {
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => setIsToggled(!isToggled);
    const [listData, setListData] = useState([]);
    // const [loading, setLoading] = useState(false);
    // const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('')
    const handleEditClose = () => setShowEdit(false);
    const handleEditShow = () => setShowEdit(true);
    const [showEdit, setShowEdit] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [limit] = useState(10);

    const debouncedSearch = useDebounce(searchTerm, 500);

    const dispatch = useDispatch();
    const savedPageRef = useRef(null);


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
        dispatch(
            fetchMouList({
                page: currentPage, limit, search: debouncedSearch
            })
        );
    }, [dispatch, currentPage, limit, debouncedSearch]);

    // ✅ Use academy_name instead of academic_name
    // const filteredVendors = listData?.filter((v) =>
    //     v.academy_name?.toLowerCase().includes(searchTerm.toLowerCase())

    // );

    const handleView = (row) => {
        setSelectedRow(row);
        setShowEdit(true);
    };

    const { vendorMOU, totalPages, loading, error } = useSelector(
        (state) => state.moulist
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
        navigate('/superadmin/vendor-dashboard');
    };
    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid p-3">
                            
                            <div className="d-flex justify-content-between mt-3 mb-3">
                                        <h5 className="fw-semibold">All Vendors List</h5>
                                        <Link
                                          to="/superadmin/mou/list"
                                          className="btn px-3 me-2 py-2"
                                          style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                          }}
                                        >
                                          <i className="fa-solid fa-arrow-left text-white"></i> Back
                                        </Link>
                                      </div>

                        <div className="container-fluid">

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
                            <div className="table-responsive border bg-white rounded-bottom scrollable-section-table_^">
                                <Table striped className="align-middle mb-0 ">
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
                                        {vendorMOU?.length > 0 ? (
                                            vendorMOU.map((vendor, index) => (
                                                <tr key={vendor._id || index}>
                                                    <td className="align-middle">
                                                        <div className="form-check form-check-inline m-0">
                                                            {index + 1}
                                                        </div>
                                                    </td>
                                                    <td>{vendor.academy_name || "-"}</td>
                                                    {/* <td>{vendor.locality || "-"}</td> */}
                                                    <td>{vendor.address || "-"}</td>
                                                   

                                                    <td>
                                                        <span
                                                            className={`badge ${vendor.vendor_status === 1 ? "bg-success" : "bg-danger"}`}
                                                        >
                                                            {vendor.vendor_status === 1 ? "Active" : "Inactive"}
                                                        </span>
                                                    </td>

                                                    <td className="text-center">
                                                        <Button
                                                            className="bg-primary"
                                                            size="sm"
                                                            onClick={() => handleView(vendor)} // ✅ send vendor row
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
                                    {/* 
                                    <tfoot>
                                        <tr>
                                            <td colSpan="9" className="text-center text-muted">
                                                {filteredVendors.length} vendors found.
                                            </td>
                                        </tr>
                                    </tfoot> */}

                                </Table>

                            </div>

                            <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />


                        </div>
                    </div>
                </div>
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
    );
};

export default Superadmin_All_Vendor;
