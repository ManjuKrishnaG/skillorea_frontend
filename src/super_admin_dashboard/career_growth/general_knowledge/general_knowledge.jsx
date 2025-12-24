import React, { useState, useEffect } from "react";
import { Modal, Table, Form, Button, Row, Col, Pagination } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash, FaFilter, FaSearch, FaBars } from "react-icons/fa";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useDebounce } from "../../../hooks/useDebounce.js";
import Sidebar from "../../../layouts/sidebar.jsx";
import { 
  listAllGk, 
  RemoveOldGeneralKnowledge,  
  updateGkStatus,
} from "../../../redux/super_admin/generakKnowlegeSlice.js";

const Career_General_Knowledge = () => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showView, setShowView] = useState(false);
  const [showEditView, setEditView] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [detail_view, set_detail_view] = useState(null);
  const [del_btn_loading, set_del_btn_loading] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState({});
  const [editFormData, setEditFormData] = useState({
    gk_title: "",
    skill_type: "",
    status: "1",
  });
  const [editLoading, setEditLoading] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const limit = 10; 

  const { 
    gkList: getAllGk = [], 
    totalPage, 
    totalCount, 
    loading, 
    error 
  } = useSelector((state) => state.gkList || {});

  useEffect(() => {
    dispatch(listAllGk({ page: currentPage, limit, search: debouncedSearchTerm }));
  }, [dispatch, currentPage, debouncedSearchTerm, limit]);

  const handleViewShow = (item) => {
    setShowView(true);
    set_detail_view(item);
  };

  const handleViewClose = () => setShowView(false);

  const handleEditShow = (item) => {
    setEditView(true);
    set_detail_view(item);
    
    // Pre-fill the form with current data (only the fields we're keeping)
    setEditFormData({
      gk_title: item.gk_title || "",
      skill_type: item.skill_type || "",
      status: item.status || "1",
    });
  };

  const handleEditClose = () => {
    setEditView(false);
    setEditFormData({
      gk_title: "",
      skill_type: "",
      status: "1",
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
      const formData = new FormData();
      formData.append("id", detail_view._id);
      formData.append("gk_title", editFormData.gk_title);
      formData.append("skill_type", editFormData.skill_type);
      formData.append("status", editFormData.status);
      
      const response = await dispatch(updateGkStatus(formData));
      
      if (response.payload && (response.payload.statusCode === 200 || response.payload.statusCode === 201)) {
        toast.success("General Knowledge updated successfully");
        setEditView(false);
        dispatch(listAllGk({ page: currentPage, limit, search: searchTerm }));
      } else {
        toast.error(response.payload?.message || "Failed to update General Knowledge");
      }
    } catch (error) {
      toast.error("An error occurred while updating");
      console.error("Update error:", error);
    } finally {
      setEditLoading(false);
    }
  };

  const gkDelete = async (id) => {
    try {
      set_del_btn_loading(true);
      const formData = new FormData();
      formData.append("gk_delete_id", id);

      const response = await dispatch(RemoveOldGeneralKnowledge(formData));
      
      if (response) {
        if (response.payload) {
          if (response.payload.statusCode === 200 || response.payload.statusCode === 201) {
            toast.success(response.payload.message || "GK deleted successfully");
            setShowDelete(false);
            dispatch(listAllGk({ page: currentPage, limit, search: searchTerm }));
          } else if (response.payload.success) {
            toast.success(response.payload.message || "GK deleted successfully");
            setShowDelete(false);
            dispatch(listAllGk({ page: currentPage, limit, search: searchTerm }));
          } else if (response.payload.error) {
            toast.error(response.payload.message || response.payload.error || "Failed to delete GK!");
          } else {
            toast.error(response.payload.message || "Failed to delete GK!");
          }
        } else if (response.data) {
          if (response.data.statusCode === 200 || response.data.statusCode === 201) {
            toast.success(response.data.message || "GK deleted successfully");
            setShowDelete(false);
            dispatch(listAllGk({ page: currentPage, limit, search: searchTerm }));
          } else {
            toast.error(response.data.message || "Failed to delete GK!");
          }
        } else if (response.meta && response.meta.requestStatus === 'fulfilled') {
          toast.success("GK deleted successfully");
          setShowDelete(false);
          dispatch(listAllGk({ page: currentPage, limit, search: searchTerm }));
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
      totalPage,
      totalCount,
      currentPage,
      limit,
      getAllGkLength: getAllGk.length
    });
  }, [totalPage, totalCount, currentPage, getAllGk]);

  const handlePageChange = (page) => {
    console.log('Page change requested:', page, 'Current:', currentPage, 'Total:', totalPage);
    if (page >= 1 && page <= (totalPage || Math.ceil(totalCount / limit))) {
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
    const totalPages = totalPage || Math.ceil(totalCount / limit);

    if (!totalPages || totalPages <= 1) return null;

    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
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

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      
      pages.push(
        <Pagination.Item 
          key={totalPages} 
          active={currentPage === totalPages}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }
    
    return pages;
  };

  // Calculate starting index for serial numbers
  const startIndex = (currentPage - 1) * limit + 1;
  
  const calculatedTotalPages = totalPage || Math.ceil(totalCount / limit);
  const showPagination = calculatedTotalPages > 1 && (getAllGk.length > 0 || totalCount > 0);

  return (
    <>
      <div className="dashboard">
        <SuperAdminNavBar />
        <div id="wrapper">
          <Sidebar />
          <div id="page-content-wrapper">
            <div className="container-fluid p-3">
              <div className="d-flex justify-content-between w-100 mt-3 mb-3">
                <p className="fw-semibold fs-5 mb-0">General Knowledge</p>
                <div>
                  <a
                    href="/superadmin/gk/add"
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
                  <h6 className="mb-0 text-white">GK Details</h6>
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="d-flex align-items-center px-2 rounded-4"
                      style={{ backgroundColor: "#f1efff", height: "36px" }}
                    >
                      <FaSearch className="me-2 text-muted" />
                      <input
                        type="search"
                        placeholder="Search"
                        className="form-control p-0 search-input-custom"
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
                  ) : getAllGk.length === 0 ? (
                    <div className="p-3 text-center">No General Knowledge items found</div>
                  ) : (
                    <Table striped bordered hover responsive className="mb-0">
                      <thead className="text-center">
                        <tr>
                          <th className="p-2 text-dark small" style={{ width: '5%' }}>S.No</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Cover Image</th>
                          <th className="p-2 text-dark small" style={{ width: '20%' }}>General Knowledge Title</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Skill Type</th>
                          <th className="p-2 text-dark small" style={{ width: '15%' }}>Status</th>
                          <th className="p-2 text-dark small" style={{ width: '10%' }}>Actions</th>
                        </tr>
                      </thead>

                      <tbody className="text-center">
                        {getAllGk.map((item, index) => (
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

                            <td className="text-start ps-3 text-truncate" title={item.gk_title}>
                              {item.gk_title}
                            </td>
                            <td className="text-truncate" title={item.skill_type}>
                              {item.skill_type}
                            </td>

                            <td>
                              <span 
                                className={`badge rounded-pill ${item.status === "1" ? "bg-success" : "bg-danger"}`}
                              >
                                {item.status === "1" ? "Active" : "Inactive"}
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
                    Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, totalCount || getAllGk.length)} of {totalCount || getAllGk.length} entries
                  </div>
                  <Pagination className="mb-0 custom-pagination">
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
          /* Custom Switch CSS */
          .checkbox {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .checkbox input[type=checkbox] {
            display: none;
          }

          .checkbox-container {
            position: relative;
            width: 50px;
            height: 25px;
            border-radius: 12.5px;
            background-color: #ccc;
            transition: background-color 0.3s ease-in-out;
            box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);
            cursor: pointer;
            display: flex;
            align-items: center;
          }

          .checkbox input[type=checkbox]:checked + .checkbox-container {
            background-color: #170645;
          }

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

          .checkbox input[type=checkbox]:checked + .checkbox-container .mark {
            left: 27px;
          }

          /* Enhanced Pagination Styles */
          .custom-pagination {
            gap: 3px;
            margin: 0;
          }
          
          .custom-pagination .page-item .page-link {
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
          
          .custom-pagination .page-item.active .page-link {
            background-color: #170645;
            border-color: #170645;
            color: white;
            font-weight: 600;
            box-shadow: 0 2px 8px rgba(23, 6, 69, 0.3);
            transform: translateY(-1px);
          }
          
          .custom-pagination .page-item:not(.active):not(.disabled) .page-link:hover {
            background-color: #f8f9fa;
            border-color: #170645;
            color: #170645;
            transform: translateY(-1px);
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          }
          
          .custom-pagination .page-item.disabled .page-link {
            color: #6c757d;
            background-color: #f8f9fa;
            border-color: #dee2e6;
            cursor: not-allowed;
            opacity: 0.6;
          }

          .custom-pagination .page-item:first-child .page-link,
          .custom-pagination .page-item:last-child .page-link {
            font-weight: 600;
            background-color: #f8f9fa;
          }

          .custom-pagination .page-item:first-child .page-link:hover,
          .custom-pagination .page-item:last-child .page-link:hover {
            background-color: #170645;
            color: white;
          }

          /* Pagination info styles */
          .pagination-info {
            font-size: 14px;
            font-weight: 500;
            color: #6c757d;
          }

          /* Search input focus styles */
          .search-input-custom:focus {
            outline: none;
            box-shadow: none;
          }

          /* Responsive pagination */
          @media (max-width: 768px) {
            .custom-pagination .page-item .page-link {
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
            <Modal.Title>General Knowledge Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {detail_view && (
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Title:</strong>
                    <p>{detail_view.gk_title}</p>
                  </div>
                  <div className="mb-3">
                    <strong>Skill Type:</strong>
                    <p>{detail_view.skill_type}</p>
                  </div>
                  <div className="mb-3">
                    <strong>Status:</strong>
                    <p>{detail_view.status === "1" ? "Active" : "Inactive"}</p>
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
            <Modal.Title>Edit General Knowledge</Modal.Title>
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
                        name="gk_title"
                        value={editFormData.gk_title}
                        onChange={handleEditInputChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  
                  <Col md={6}>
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
                        <option value="1">Active</option>
                        <option value="0">Inactive</option>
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
              "{detail_view?.gk_title || 'Untitled GK'}"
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
                onClick={() => gkDelete(detail_view?._id)}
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

export default Career_General_Knowledge;