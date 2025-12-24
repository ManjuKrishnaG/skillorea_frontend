import React, { useEffect, useState } from "react";
import {
  Dropdown,
  Table,
  Form,
  Card,
  Button,
  Image,
  Modal,
} from "react-bootstrap";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { motion } from "framer-motion";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllAcademicCoordinator } from "../../redux/super_admin/teacherSlice.js";
import Pagination from "../../components/pagination.jsx";

function Teacher_Usermanagement() {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const [showDelete, setShowDelete] = useState(false);
  const [showView, setShowView] = useState(false);
  const [ search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [currentUser, setCurrentUser] = useState(null)

  const handleDeleteClose = () => setShowDelete(false);
  const handleDeleteShow = () => setShowDelete(true);

  const handleViewClose = () => setShowView(false);
  const handleViewShow = () => setShowView(true);
  
  const dispatch = useDispatch()

  const { acListLoading, acList, acListTotalPages} = useSelector((state) => state.Academic_Coordinator)

  useEffect(() => {
    dispatch(getAllAcademicCoordinator({ search : search, page : currentPage, limit : 10}))
  } , [search, currentPage])
  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            {/* Table */}
            <div className="container-fluid py-3">
              {/* Title */}
              <motion.h5
                className="fw-bold mb-3"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                User Management
              </motion.h5>

              {/* Search */}
              <motion.div
                className="d-flex justify-content-between mb-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="input-group" style={{ maxWidth: "250px" }}>
                  <Form.Control type="text" placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
                  <span className="input-group-text bg-white">
                    <GoSearch />
                  </span>
                </div>

                <Link
                  to="/superadmin/teacher/usermanagement/add"
                  class="btn btn-custom small"
                >
                  + Add User
                </Link>
              </motion.div>

              {/* Table */}
              <motion.div
                className="table-responsive rounded-4 border"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <Table striped hover className="align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="small fw-bold d-flex">
                        S.No
                      </th>
                      <th className="small fw-bold">Name</th>
                      <th className="small fw-bold">E-Mail ID</th>
                      <th className="small fw-bold">Phone No</th>
                      <th className="small fw-bold">Address</th>
                      <th className="small fw-bold">Is Active</th>
                      <th className="small fw-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {acListLoading ? (
                      <tr>
                        <td colSpan={7} className="text-center py-4">
                          Loading...
                        </td>
                      </tr>
                    ) : acList && acList.length ? (
                      acList.map((ac, i) => (
                        <motion.tr
                          key={ac._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                        >
                          <td className="px-3 py-2 align-middle">
                            <div className="d-flex align-items-center gap-2">
                              <span>{(currentPage - 1) * 10 + i + 1}</span>
                            </div>
                          </td>

                          <td className="px-3 py-2">{ac.teacher_name}</td>
                          <td className="px-3 py-2">{ac.teacher_email}</td>
                          <td className="px-3 py-2">+91 {ac.teacher_mobile}</td>
                          <td className="px-3 py-2">{ac.address}</td>
                          <td className="px-3 py-2">
                            <span
                              className="badge px-3 py-2 rounded-pill"
                              style={{
                                backgroundColor: "#c8ffb9",
                                color: "#065D11",
                                fontSize: "12px",
                              }}
                            >
                              {ac.status === 1 ? "Yes" : "No"}
                            </span>
                          </td>
                          <td className="px-3 py-2">
                            <div className="d-flex gap-2">
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => {
                                  setCurrentUser(ac);
                                  handleViewShow();
                                }}
                              >
                                <FaEye />
                              </Button>
                              <Link to={`/superadmin/teacher/usermanagement/edit/${ac._id}`}>
                                <Button size="sm" variant="outline-warning">
                                  <FaEdit />
                                </Button>
                              </Link>
                              <Button size="sm" variant="outline-danger" onClick={() => { setCurrentUser(ac);
                                handleDeleteShow()}}>
                                <FaTrash />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="text-center py-4">
                          No Data Found
                        </td>
                      </tr>
                    )}
                  </tbody>

                </Table>
              </motion.div>

              <Pagination totalPages={acListTotalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
              

                  {/* Delete Confirmation Modal */}
              <Modal show={showDelete} onHide={handleDeleteClose} centered>
                <Modal.Header closeButton>
                  <Modal.Title>User Detail</Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">
                  <p>Are you sure wanna delete?</p>
                  <h5 style={{ fontWeight: "bold" }}>"{currentUser?.teacher_name}"</h5>
                  <div className="alert alert-danger mt-3" role="alert">
                    You cannot recover the data after you deleting
                  </div>
                </Modal.Body>
                <Modal.Footer className="justify-content-center mt-0">
                  <Button
                    className="btn btn-custom-cancel"
                    onClick={handleDeleteClose}
                  >
                    Delete
                  </Button>
                  <Button
                    variant="outline-secondary"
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
                    onClick={handleDeleteClose}
                  >
                    Cancel
                  </Button>
                </Modal.Footer>
              </Modal>

              {/* View User Details Modal */}
              <Modal show={showView} onHide={handleViewClose} centered>
                <Modal.Header closeButton>
                  <Modal.Title>User Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <div className="text-center mb-3">
                    <div
                      className="border-0 shadow-sm rounded-2 p-1 bg-light"
                      style={{ height: "100px", width: "100px" }}
                    >
                      <Image
                        src={`${import.meta.env.VITE_BUCKET_URL}/coordinatorProfile/${currentUser?.profileImage}`}
                        alt="Cover"
                        width={70}
                        height={90}
                        
                        style={{ borderRadius: "4px", objectFit: "cover" }}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-6">
                      
                      <p>
                        <p className="fw-bold mb-0 small text-muted">Name</p>
                        <span className="small">{currentUser?.teacher_name}</span>
                      </p>
                      <p>
                        <p className="fw-bold mb-0 small text-muted">
                          E-mail ID
                        </p>
                        <span className="small">{currentUser?.teacher_email}</span>
                      </p>
                      <p>
                        <p className="fw-bold mb-0 small text-muted">
                          Phone Number
                        </p>
                        <span className="small">+91 {currentUser?.teacher_mobile}</span>
                      </p>
                     
                    </div>
                    <div className="col-6">
                      <p>
                        <p className="fw-bold mb-0 small text-muted">Address</p>
                        <span className="small">
                          {currentUser?.address}
                        </span>
                        
                      </p>
                      
                      <p>
                        <p className="fw-bold mb-0 small text-muted">Board</p>
                        <span className="small">{currentUser?.board?.board_name || ""}</span>
                      </p>
                    </div>
                  </div>
                </Modal.Body>
              </Modal>
            
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default Teacher_Usermanagement;
