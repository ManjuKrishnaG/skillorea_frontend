import React, { useState, useEffect, useCallback } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { get_all_vendor_mou_category_details, update_vendor_mou_category_detail, delete_vendor_mou_category_detail } from "../../redux/super_admin/skill_developmentSlice";
import Pagination from "../../components/pagination";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import { useDebounce } from "../../hooks/useDebounce.js";
import Add_Category_List from "./add_category_list";

// Validation Schema
const vendorMouCategoryUpdateValidationSchema = Yup.object({
  subcategory_name: Yup.string().required("Subcategory name is required"),
});

const CategoryList = () => {
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editVenderMouCategoryDetail, setEditVenderMouCategoryDetail] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [subcategoryFile, setSubcategoryFile] = useState(null);
  const [bannerImageFiles, setBannerImageFiles] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);

  const {
    vendorMouCategoryData,
    totalPages,
    loading,
    error,
  } = useSelector((state) => state.skills);

  // File size validation function
  const validateFileSize = (file, maxSizeMB) => {
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`File size must be less than ${maxSizeMB}MB`);
      return false;
    }
    return true;
  };

  // Debounce function
  const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  const debouncedSearch = useDebounce(searchTerm, 500);

  const editFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      id: editVenderMouCategoryDetail?._id || "",
      category_id: editVenderMouCategoryDetail?.category_id || "",
      subcategory_name: editVenderMouCategoryDetail?.subcategory_name || "",
    },

    validationSchema: vendorMouCategoryUpdateValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setIsProcessing(true);
        setUploadProgress(0);

        // Create FormData for file upload
        const formData = new FormData();
        formData.append("id", values.id);
        formData.append("category_id", values.category_id);
        formData.append("subcategory_name", values.subcategory_name);

        // Add subcategory image file
        if (subcategoryFile) {
          formData.append("subcategory_image", subcategoryFile);
        }

        // Add banner image files (multiple)
        if (bannerImageFiles.length > 0) {
          bannerImageFiles.forEach((file) => {
            formData.append("banner_image", file);
          });
        }

        // Dispatch the update action
        const result = await dispatch(update_vendor_mou_category_detail({
          id: values.id,
          data: formData,
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(percentCompleted);
            }
          }
        })).unwrap();

        if (result.statusCode === 200) {
          toastSuccess(result.message || "vendor mou category detail updated successfully");

          // Reset states and close modal
          setUploadProgress(0);
          setShowEditModal(false);
          setSubcategoryFile(null);
          setBannerImageFiles([]);

          // Refresh the list
          dispatch(get_all_vendor_mou_category_details({
            page: currentPage,
            limit: limit,
            search: searchTerm
          }));
        } else {
          toastError(result.message || "Failed to update vendor mou category detail");
        }
      } catch (error) {


        let errorMessage = "Something went wrong while updating";
        if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.message) {
          errorMessage = error.message;
        }

        toastError(errorMessage);
      } finally {
        setSubmitting(false);
        setIsProcessing(false);
        setUploadProgress(0);
      }
    }
  });

  const handleSubCategoryImageChange = (e) => {
    const file = e.target.files[0];
    if (file && validateFileSize(file, 5)) {
      setSubcategoryFile(file);
    } else {
      e.target.value = "";
    }
  };

  const handleBannerImageChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => validateFileSize(file, 5));

    if (validFiles.length > 0) {
      setBannerImageFiles(validFiles);
    } else {
      e.target.value = "";
    }
  };

  const closeEditModal = () => {
    setShowEditModal(false);
    setEditVenderMouCategoryDetail(null);
    editFormik.resetForm();
    setSubcategoryFile(null);
    setBannerImageFiles([]);
    setUploadProgress(0);
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Fetch data when page or search term changes
  useEffect(() => {
    dispatch(get_all_vendor_mou_category_details({
      page: currentPage,
      limit,
      search: searchTerm
    }));
  }, [dispatch, currentPage, limit, searchTerm]);

  // Handle search with debounce
  const handleSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
      setCurrentPage(1);
    }, 500),
    []
  );

  const onSearchChange = (e) => {
    handleSearch(e.target.value);
  };

  const handleEditClick = (category) => {
    setEditVenderMouCategoryDetail(category);
    setSubcategoryFile(null);
    setBannerImageFiles([]);
    setUploadProgress(0);
    setShowEditModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedCategory) return;

    try {
      const result = await dispatch(delete_vendor_mou_category_detail(selectedCategory._id)).unwrap();

      if (result.statusCode === 201) {
        toastSuccess(result.message || "vendor mou category detail deleted successfully");

        // Close the modal
        setShowDeleteModal(false);

        // Refresh the list
        dispatch(get_all_vendor_mou_category_details({
          page: currentPage,
          limit: 10,
          search: debouncedSearch
        }));
      } else {
        toastError(result.message || "Failed to delete vendor mou category detail");
      }
    } catch (error) {
      toastError(error.message || "Something went wrong while deleting");
    } finally {
      setSelectedCategory(null);
    }
  };

  // Close modals
  const closeViewModal = () => {
    setSelectedCategory(null);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedCategory(null);
  };

  const openDeleteModal = (category) => {
    setSelectedCategory(category);
    setShowDeleteModal(true);
  };

  const handleCloseAddForm = () => {
    setShowAddForm(false);
    // Refresh the list when closing the add form
    dispatch(get_all_vendor_mou_category_details({
      page: currentPage,
      limit: limit,
      search: searchTerm
    }));
  };

  const handleOpenAddForm = () => {
    setShowAddForm(true);
  };

  if (showAddForm) {
    return <Add_Category_List onClose={handleCloseAddForm} />;
  }


  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />

        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Category List</p>

              <div className="text-center">
                <button
                  onClick={handleOpenAddForm}
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i> Add Category
                </button>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Category Details</p>

                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search categories..."
                    value={searchTerm}
                    onChange={onSearchChange}
                  />
                  {/* <button className="btn btn-light me-2">
                    <i className="fas fa-search"></i>
                  </button> */}
                  {/* <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button> */}
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 small text-dark">S.No</th>
                      <th className="p-2 small text-dark">Main Category</th>
                      <th className="p-2 small text-dark">Sub Category</th>
                      <th className="p-2 small text-dark">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <p className="mt-2 small">Loading categories...</p>
                        </td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="4" className="text-center py-4 text-danger">
                          Error loading data: {error}
                        </td>
                      </tr>
                    ) : vendorMouCategoryData && vendorMouCategoryData.length > 0 ? (
                      vendorMouCategoryData.map((category, index) => (
                        <tr key={category._id}>
                          <td className="small">{(currentPage - 1) * limit + index + 1}</td>
                          <td className="small">{category.category_name || "N/A"}</td>
                          <td className="small">{category.subcategory_name || "N/A"}</td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm me-1"
                              onClick={() => setSelectedCategory(category)}
                              title="View details"
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <button
                              className="btn btn-warning btn-sm me-1 text-white"
                              onClick={() => handleEditClick(category)}
                              title="Edit category"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => openDeleteModal(category)}
                              title="Delete category"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-4">
                          No categories found. {searchTerm && "Try adjusting your search."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Pagination Component */}
                {vendorMouCategoryData && vendorMouCategoryData.length > 0 && totalPages > 1 && (
                  <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    loading={loading}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      {selectedCategory && !showDeleteModal && (
        <div
          className="modal fade show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h6 className="mb-4 fw-bold">Category details</h6>

              {/* Main Category */}
              <div className="row mb-3">
                <div className="col-5 fw-semibold small">Main Category</div>
                <div className="col-1 text-center">:</div>
                <div className="col-6 small">
                  {selectedCategory.category_name}
                </div>
              </div>

              {/* Sub Category */}
              <div className="row mb-3">
                <div className="col-5 fw-semibold small">Sub Category</div>
                <div className="col-1 text-center">:</div>
                <div className="col-6 small">
                  {selectedCategory.subcategory_name}
                </div>
              </div>

              {/* Sub Category Image */}
              <div className="row mb-3">
                <div className="col-5 fw-semibold small">Sub Category Image</div>
                <div className="col-1 text-center">:</div>
                <div className="col-6 small">
                  {selectedCategory.subcategory_image ? (
                    <img
                      src={selectedCategory.subcategory_image}
                      alt="Sub Category"
                      style={{ width: "80px", height: "80px", objectFit: "cover" }}
                      className="rounded"
                    />
                  ) : (
                    "No image"
                  )}
                </div>
              </div>

              {/* Banner Images */}
              <div className="row mb-3">
                <div className="col-5 fw-semibold small">Banner Images</div>
                <div className="col-1 text-center">:</div>
                <div className="col-6 small">
                  {selectedCategory.banner_image && selectedCategory.banner_image.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {selectedCategory.banner_image.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`Banner ${index + 1}`}
                          style={{ width: "80px", height: "80px", objectFit: "cover" }}
                          className="rounded"
                        />
                      ))}
                    </div>
                  ) : (
                    "No banner images"
                  )}
                </div>
              </div>

              {/* Created Date */}
              {selectedCategory.createdAt && (
                <div className="row mb-3">
                  <div className="col-5 fw-semibold small">Created Date</div>
                  <div className="col-1 text-center">:</div>
                  <div className="col-6 small">
                    {new Date(selectedCategory.createdAt).toLocaleDateString()}
                  </div>
                </div>
              )}

              {/* Close Button */}
              <button
                className="btn btn-custom"
                onClick={closeViewModal}
                style={{
                  background: "#170645",
                  color: "#fff",
                  border: "none",
                  padding: "8px 20px",
                  borderRadius: "4px"
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Edit Modal */}
      {showEditModal && editVenderMouCategoryDetail && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Vendor MOU Category Detail</h5>
                <button type="button" className="btn-close" onClick={closeEditModal}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={editFormik.handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Main Category:</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editVenderMouCategoryDetail.category_name || "N/A"}
                        disabled
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Sub Category Name:</label>
                      <input
                        type="text"
                        className={`form-control ${editFormik.touched.subcategory_name && editFormik.errors.subcategory_name ? 'is-invalid' : ''}`}
                        name="subcategory_name"
                        value={editFormik.values.subcategory_name}
                        onChange={editFormik.handleChange}
                        onBlur={editFormik.handleBlur}
                      />
                      {editFormik.touched.subcategory_name && editFormik.errors.subcategory_name && (
                        <div className="invalid-feedback">
                          {editFormik.errors.subcategory_name}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Update Sub Category Image:</label>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={handleSubCategoryImageChange}
                      />
                      <small className="text-muted">Leave empty to keep current image (Max: 5MB)</small>
                      {subcategoryFile && (
                        <div className="mt-1 small text-success">
                          Selected: {subcategoryFile.name} ({(subcategoryFile.size / 1024 / 1024).toFixed(2)}MB)
                        </div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Current Sub Category Image:</label>
                      {editVenderMouCategoryDetail.subcategory_image ? (
                        <img
                          src={editVenderMouCategoryDetail.subcategory_image}
                          alt="Current subcategory"
                          className="img-fluid rounded"
                          style={{ maxHeight: "150px", width: "auto" }}
                        />
                      ) : (
                        <p className="small text-muted">No image available</p>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Update Banner Images:</label>
                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        multiple
                        onChange={handleBannerImageChange}
                      />
                      <small className="text-muted">Select multiple images (Max: 5MB each)</small>
                      {bannerImageFiles.length > 0 && (
                        <div className="mt-1 small text-success">
                          Selected {bannerImageFiles.length} file(s)
                        </div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-bold">Current Banner Images:</label>
                      {editVenderMouCategoryDetail.banner_image && editVenderMouCategoryDetail.banner_image.length > 0 ? (
                        <div className="d-flex flex-wrap gap-2">
                          {editVenderMouCategoryDetail.banner_image.map((img, index) => (
                            <img
                              key={index}
                              src={img}
                              alt={`Banner ${index + 1}`}
                              style={{ width: "80px", height: "80px", objectFit: "cover" }}
                              className="rounded"
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="small text-muted">No banner images available</p>
                      )}
                    </div>

                    {/* Upload Progress Bar */}
                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <div className="col-12 mt-3">
                        <div className="progress">
                          <div
                            className="progress-bar progress-bar-striped progress-bar-animated"
                            role="progressbar"
                            style={{ width: `${uploadProgress}%` }}
                            aria-valuenow={uploadProgress}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          >
                            {uploadProgress}%
                          </div>
                        </div>
                        <small className="text-muted">Uploading files... Please wait.</small>
                      </div>
                    )}
                  </div>

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn"
                      onClick={closeEditModal}
                      disabled={isProcessing}
                      style={{
                        border: "1px solid #170645",
                        color: "#000",
                        fontSize: "15px",
                        padding: "10px 35px",
                      }}
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={editFormik.isSubmitting || isProcessing}
                      style={{
                        background: "#170645",
                        border: "none",
                        fontSize: "15px",
                        padding: "10px 35px",
                      }}
                    >
                      {isProcessing ? "Processing..." : "Update Category"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedCategory && (
        <div
          className="modal fade show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <h6 className="fw-semibold mb-4">Delete Category</h6>
              <p className="text-center mb-4">
                Are you sure you want to delete "{selectedCategory?.subcategory_name || selectedCategory?.category_name}"?
              </p>
              <div className="w-100 d-flex justify-content-center mb-4">
                <div
                  className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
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
              <div className="modal-footer d-flex justify-content-center">

                <button
                  onClick={confirmDelete}
                  type="button"
                  className="btn btn-custom"
                  disabled={deleteLoading}
                >
                  {deleteLoading ? "Deleting..." : "Delete"}
                </button>
                <button
                  type="button"
                  className="btn border border-2"
                  data-bs-dismiss="modal"
                  onClick={closeDeleteModal}
                  disabled={deleteLoading}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryList;