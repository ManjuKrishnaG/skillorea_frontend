import React, { useState, useEffect } from "react";
import { Modal, Table, Form, Button, Row, Col, Pagination } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash, FaFilter, FaSearch, FaBars } from "react-icons/fa";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar.jsx";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useDebounce } from "../../../hooks/useDebounce.js";
import Sidebar from "../../../layouts/sidebar.jsx";
import { 
  governmentExams_list, 
  RemoveOldGovernmentExam,  
  updateGovernmentExamStatus,
} from "../../../redux/super_admin/governmentExamSlice.js";

const SuperAdminGovernmentExam = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showView, setShowView] = useState(false);
  const [showEditView, setEditView] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [detail_view, set_detail_view] = useState(null);
  const [del_btn_loading, set_del_btn_loading] = useState(false);
  const [editFormData, setEditFormData] = useState({
    topic_title: "",
    skill_type: "",
    status: 1
  });
  const [editLoading, setEditLoading] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const limit = 10; 

  // Redux state selector
  const governmentListData = useSelector((state) => {
    console.log("Full Redux State:", state);
    
    // Check all possible paths where government data might be stored
    const possiblePaths = [
      state.governmentExam,
      state.superAdmin?.governmentExam,
      state.governmentList,
      state.superAdmin?.governmentList,
      state
    ];
    
    for (const path of possiblePaths) {
      if (path && path.governmentList !== undefined) {
        console.log("Found government data at:", path);
        return path;
      }
    }
    
    console.log("No government data found in state");
    return {
      governmentList: [],
      totalPages: 0,
      totalCount: 0,
      loading: false,
      error: null
    };
  });
  
  // Extract values with proper fallbacks
  const getAllExams = governmentListData.governmentList || [];
  const totalPages = governmentListData.totalPages || 0;
  const totalCount = governmentListData.totalCount || 0;
  const loading = governmentListData.loading || false;
  const error = governmentListData.error || null;

  useEffect(() => {
    console.log("Government List Data:", governmentListData);
    console.log("Get All Exams:", getAllExams);
  }, [governmentListData, getAllExams]);

  useEffect(() => {
    dispatch(governmentExams_list({ page: currentPage, limit, search: debouncedSearchTerm }));
  }, [dispatch, currentPage, debouncedSearchTerm, limit]);

  const handleViewShow = (item) => {
    setShowView(true);
    set_detail_view(item);
  };

  const handleViewClose = () => setShowView(false);

  const handleEditShow = (item) => {
    setEditView(true);
    set_detail_view(item);
    
    // Pre-fill the form with current data using correct field names
    setEditFormData({
      topic_title: item.topic_title || "",
      skill_type: item.skill_type || "",
      status: item.status || 1
    });
  };

  const handleEditClose = () => {
    setEditView(false);
    setEditFormData({
      topic_title: "",
      skill_type: "",
      status: 1
    });
  };

  const handleDeleteShow = (item) => {
    setShowDelete(true);
    set_detail_view(item);
  };

  const handleDeleteClose = () => setShowDelete(false);

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });
  };

const handleEditSubmit = async (e) => {
  e.preventDefault();
  setEditLoading(true);
  
  try {
    // Create the payload in the format your backend expects
    const payload = {
      id: detail_view._id, // This should match what your backend expects
      topic_title: editFormData.topic_title,
      skill_type: editFormData.skill_type,
      status: editFormData.status
    };
    
    console.log("Sending update payload:", payload);
    
    const response = await dispatch(updateGovernmentExamStatus(payload));
    
    console.log("Update response:", response);
    
    // Check if the action was fulfilled and has a successful status code
    if (response.meta.requestStatus === 'fulfilled') {
      if (response.payload && (response.payload.statusCode === 200 || response.payload.statusCode === 201)) {
        toast.success(response.payload.message || "Government exam updated successfully");
        setEditView(false);
        dispatch(governmentExams_list({ page: currentPage, limit, search: searchTerm }));
      } else {
        toast.error(response.payload?.message || "Failed to update government exam");
      }
    } else if (response.meta.requestStatus === 'rejected') {
      toast.error(response.payload?.message || "Failed to update government exam");
    }
  } catch (error) {
    console.error("Update error:", error);
    toast.error(error.message || "An error occurred while updating");
  } finally {
    setEditLoading(false);
  }
};

  const examDelete = async (id) => {
    try {
      set_del_btn_loading(true);
      const formData = new FormData();
      // FIXED: Changed parameter name to match backend expectation
      formData.append("gov_exams_delete_id", id);

      const response = await dispatch(RemoveOldGovernmentExam(formData));
      
      if (response) {
        if (response.payload) {
          if (response.payload.statusCode === 200 || response.payload.statusCode === 201) {
            toast.success(response.payload.message || "Exam deleted successfully");
            setShowDelete(false);
            dispatch(governmentExams_list({ page: currentPage, limit, search: searchTerm }));
          } else if (response.payload.success) {
            toast.success(response.payload.message || "Exam deleted successfully");
            setShowDelete(false);
            dispatch(governmentExams_list({ page: currentPage, limit, search: searchTerm }));
          } else if (response.payload.error) {
            toast.error(response.payload.message || response.payload.error || "Failed to delete exam!");
          } else {
            toast.error(response.payload.message || "Failed to delete exam!");
          }
        } else if (response.data) {
          if (response.data.statusCode === 200 || response.data.statusCode === 201) {
            toast.success(response.data.message || "Exam deleted successfully");
            setShowDelete(false);
            dispatch(governmentExams_list({ page: currentPage, limit, search: searchTerm }));
          } else {
            toast.error(response.data.message || "Failed to delete exam!");
          }
        } else if (response.meta && response.meta.requestStatus === 'fulfilled') {
          toast.success("Exam deleted successfully");
          setShowDelete(false);
          dispatch(governmentExams_list({ page: currentPage, limit, search: searchTerm }));
        } else {
          toast.error("No valid response received from server");
        }
      } else {
        toast.error("No response received from delete action");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data?.message || `Server error: ${error.response.status}`);
      } else if (error.request) {
        toast.error("No response from server. Please check your connection.");
      } else {
        toast.error(error.message || "Something went wrong during deletion!");
      }
    } finally {
      set_del_btn_loading(false);
    }
  };

  useEffect(() => {
    console.log('Pagination Values:', {
      totalPages,
      totalCount,
      currentPage,
      limit,
      getAllExamsLength: getAllExams.length
    });
  }, [totalPages, totalCount, currentPage, getAllExams]);

  const handlePageChange = (page) => {
    console.log('Page change requested:', page, 'Current:', currentPage, 'Total:', totalPages);
    if (page >= 1 && page <= (totalPages || Math.ceil(totalCount / limit))) {
      setCurrentPage(page);
      console.log('Page changed to:', page);
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const renderPageNumbers = () => {
    const pages = [];
    const totalPagesCount = totalPages || Math.ceil(totalCount / limit);

    if (!totalPagesCount || totalPagesCount <= 1) return null;

    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPagesCount, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      pages.push(
        <Pagination.Item 
          key={1} 
          active={currentPage === 1}
          onClick={() => handlePageChange(1)}
        >
          1
        </Pagination.Item>
      );

      if (startPage > 2) {
        pages.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Pagination.Item 
          key={i} 
          active={currentPage === i}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </Pagination.Item>
      );
    }

    if (endPage < totalPagesCount) {
      if (endPage < totalPagesCount - 1) {
        pages.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      
      pages.push(
        <Pagination.Item 
          key={totalPagesCount} 
          active={currentPage === totalPagesCount}
          onClick={() => handlePageChange(totalPagesCount)}
        >
          {totalPagesCount}
        </Pagination.Item>
      );
    }
    
    return pages;
  };

  // Calculate starting index for serial numbers
  const startIndex = (currentPage - 1) * limit + 1;
  
  const calculatedTotalPages = totalPages || Math.ceil(totalCount / limit);
  const showPagination = calculatedTotalPages > 1 && (getAllExams.length > 0 || totalCount > 0);

  return (
    <>
      <div className="dashboard">
        <SuperAdminNavBar />
        <div id="wrapper">
          <Sidebar />
          <div id="page-content-wrapper">
            <div className="container-fluid p-3">
              <div className="d-flex justify-content-between w-100 mt-3 mb-3">
                <p className="fw-semibold fs-5 mb-0">Government Exams</p>
                <div>
                  <a
                    href="/superadmin/career/add_government_exam"
                    className="btn px-3 py-2"
                    style={{
                      background: "#170645",
                      color: "#fff",
                      fontSize: "14px",
                    }}
                  >
                    <i className="fa-solid fa-plus text-white"></i> Add New
                  </a>
                </div>
              </div>

              <div className="card shadow-sm">
                <div
                  className="card-header d-flex justify-content-between align-items-center"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1,10,67,1) 0%, rgba(1,10,122,1) 90%)",
                    padding: "0.5rem 1rem",
                  }}
                >
                  <h6 className="mb-0 text-white">Government Exam Details</h6>
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="d-flex align-items-center px-2 rounded-4"
                      style={{ backgroundColor: "#f1efff", height: "36px" }}
                    >
                      <FaSearch className="me-2 text-muted" />
                      <input
                        type="search"
                        placeholder="Search"
                        className="form-control p-0 gov-exam-search-input"
                        style={{
                          backgroundColor: "#f1efff",
                          border: "none",
                          height: "28px",
                          width: "180px",
                        }}
                        value={searchTerm}
                        onChange={handleSearchInputChange}
                      />
                    </div>
                    <Button variant="light" size="sm" className="p-1">
                      <FaFilter />
                    </Button>
                    <Button variant="light" size="sm" className="p-1">
                      <FaBars />
                    </Button>
                  </div>
                </div>

                <div className="card-body p-0">
                  {loading ? (
                    <div className="p-3 text-center">Loading...</div>
                  ) : error ? (
                    <div className="p-3 text-danger text-center">Error: {error}</div>
                  ) : getAllExams.length === 0 ? (
                    <div className="p-3 text-center">No Government Exams found</div>
                  ) : (
                    <Table striped bordered hover responsive className="mb-0">
                      <thead className="text-center">
                        <tr>
                          <th className="p-2 text-dark small" style={{ width: '5%' }}>S.No</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Cover Image</th>
                          <th className="p-2 text-dark small" style={{ width: '20%' }}>Exam Title</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Skill Type</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Status</th>
                          <th className="p-2 text-dark small" style={{ width: '10%' }}>Actions</th>
                        </tr>
                      </thead>

                      <tbody className="text-center">
                        {getAllExams.map((item, index) => (
                          <tr key={item._id}>
                            <td>{startIndex + index}</td>
                            <td>
                              {item.cover_image ? (
                                <img 
                                  src={item.cover_image} 
                                  alt="Cover" 
                                  style={{ 
                                    width: '60px', 
                                    height: '60px', 
                                    objectFit: 'cover',
                                    borderRadius: '5px'
                                  }} 
                                />
                              ) : (
                                <div 
                                  style={{ 
                                    width: '60px', 
                                    height: '60px', 
                                    backgroundColor: '#f0f0f0',
                                    borderRadius: '5px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}
                                >
                                  <span className="text-muted small">No Image</span>
                                </div>
                              )}
                            </td>

                            <td className="text-start ps-3 text-truncate" title={item.topic_title}>
                              {item.topic_title}
                            </td>
                            <td className="text-truncate" title={item.skill_type}>
                              {item.skill_type}
                            </td>

                            <td>
                              <span className={`badge rounded-pill ${item.status === 1 ? "bg-success" : "bg-danger"}`}>
                                {item.status === 1 ? "Active" : "Inactive"}
                              </span>
                            </td>

                            <td>
                              <Button
                                onClick={() => handleViewShow(item)}
                                variant="primary"
                                size="sm"
                                className="me-1"
                                title="View"
                              >
                                <FaEye />
                              </Button>
                              <Button
                                onClick={() => handleEditShow(item)}
                                variant="warning"
                                size="sm"
                                className="me-1 text-white"
                                title="Edit"
                              >
                                <FaEdit />
                              </Button>
                              <Button
                                onClick={() => handleDeleteShow(item)}
                                variant="danger"
                                size="sm"
                                title="Delete"
                              >
                                <FaTrash />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  )}
                </div>
              </div>

              {/* Fixed Pagination */}
              {showPagination && (
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <div className="pagination-info text-muted">
                    Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, totalCount || getAllExams.length)} of {totalCount || getAllExams.length} entries
                  </div>
                  <Pagination className="mb-0 gov-exam-pagination">
                    <Pagination.First 
                      disabled={currentPage === 1} 
                      onClick={() => handlePageChange(1)} 
                    />
                    <Pagination.Prev 
                      disabled={currentPage === 1} 
                      onClick={() => handlePageChange(currentPage - 1)} 
                    />
                    {renderPageNumbers()}
                    <Pagination.Next 
                      disabled={currentPage === calculatedTotalPages} 
                      onClick={() => handlePageChange(currentPage + 1)} 
                    />
                    <Pagination.Last 
                      disabled={currentPage === calculatedTotalPages} 
                      onClick={() => handlePageChange(calculatedTotalPages)} 
                    />
                  </Pagination>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced CSS Styles */}
        <style>{`
          .gov-exam-pagination {
            gap: 3px;
            margin: 0;
          }
          
          .gov-exam-pagination .page-item .page-link {
            border-radius: 6px;
            margin: 0 1px;
            border: 1px solid #dee2e6;
            color: #495057;
            padding: 10px 14px;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.3s ease-in-out;
            background-color: #fff;
            min-width: 44px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .gov-exam-pagination .page-item.active .page-link {
            background-color: #170645;
            border-color: #170645;
            color: white;
            font-weight: 600;
            box-shadow: 0 2px 8px rgba(23, 6, 69, 0.3);
            transform: translateY(-1px);
          }
          
          .gov-exam-pagination .page-item:not(.active):not(.disabled) .page-link:hover {
            background-color: #f8f9fa;
            border-color: #170645;
            color: #170645;
            transform: translateY(-1px);
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          }
          
          .gov-exam-pagination .page-item.disabled .page-link {
            color: #6c757d;
            background-color: #f8f9fa;
            border-color: #dee2e6;
            cursor: not-allowed;
            opacity: 0.6;
          }

          .pagination-info {
            font-size: 14px;
            font-weight: 500;
            color: #6c757d;
          }

          .gov-exam-search-input:focus {
            outline: none;
            box-shadow: none;
          }

          @media (max-width: 768px) {
            .gov-exam-pagination .page-item .page-link {
              padding: 8px 10px;
              font-size: 12px;
              min-width: 36px;
            }
            
            .pagination-info {
              font-size: 12px;
            }
            
            .d-flex.justify-content-between {
              flex-direction: column;
              gap: 15px;
              align-items: center;
            }
          }
        `}</style>

        {/* View Modal */}
        <Modal show={showView} onHide={handleViewClose} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>Government Exam Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {detail_view && (
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Title:</strong>
                    <p>{detail_view.topic_title}</p>
                  </div>
                  <div className="mb-3">
                    <strong>Skill Type:</strong>
                    <p>{detail_view.skill_type}</p>
                  </div>
                  <div className="mb-3">
                    <strong>Status:</strong>
                    <p>{detail_view.status === 1 ? "Active" : "Inactive"}</p>
                  </div>
                </Col>
                <Col md={6}>
                  {detail_view.cover_image && (
                    <div className="mb-3">
                      <strong>Cover Image:</strong>
                      <img
                        src={detail_view.cover_image}
                        alt="Cover"
                        className="img-fluid rounded"
                        style={{ maxHeight: "200px" }}
                      />
                    </div>
                  )}
                </Col>
              </Row>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleViewClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Edit Modal */}
        <Modal show={showEditView} onHide={handleEditClose} size="lg" centered>
          <Modal.Header closeButton>
            <Modal.Title>Edit Government Exam</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleEditSubmit}>
            <Modal.Body>
              {detail_view && (
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Title *</Form.Label>
                      <Form.Control
                        type="text"
                        name="topic_title"
                        value={editFormData.topic_title}
                        onChange={handleEditInputChange}
                        required
                      />
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Skill Type *</Form.Label>
                      <Form.Control
                        type="text"
                        name="skill_type"
                        value={editFormData.skill_type}
                        onChange={handleEditInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Status</Form.Label>
                      <Form.Select
                        name="status"
                        value={editFormData.status}
                        onChange={handleEditInputChange}
                      >
                        <option value={1}>Active</option>
                        <option value={2}>Inactive</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleEditClose} disabled={editLoading}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={editLoading}>
                {editLoading ? "Updating..." : "Save Changes"}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>

        {/* Delete Modal */}
        <Modal show={showDelete} onHide={handleDeleteClose} centered>
          <Modal.Body className="p-4 text-center">
            <p className="fw-semibold mb-3">Are you sure you want to delete?</p>
            <p className="text-dark fw-bold mb-4">
              "{detail_view?.topic_title || 'Untitled Exam'}"
            </p>

            <div className="w-100 d-flex justify-content-center mb-4">
              <div
                className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
                role="alert"
              >
                <p className="text-center text-danger mb-0 small">
                  <i
                    className="fas fa-exclamation-triangle text-danger"
                    style={{ backgroundColor: "transparent" }}
                  ></i>{" "}
                  You cannot recover the data after deleting.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Button
                onClick={() => examDelete(detail_view?._id)}
                style={{
                  padding: '10px 0',
                  width: '120px',
                  backgroundColor: '#170645',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
                disabled={del_btn_loading}
              >
                {del_btn_loading ? "Processing..." : "Delete"}
              </Button>

              <Button
                onClick={handleDeleteClose}
                style={{
                  padding: '10px 0',
                  width: '120px',
                  backgroundColor: 'white',
                  color: '#111',
                  border: '1px solid #170645',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                Close
              </Button>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </>
  );
};

export default SuperAdminGovernmentExam;