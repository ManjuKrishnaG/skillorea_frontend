import { useState, useEffect } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import { get_categories_list } from "../../redux/super_admin/wellnessSlice.js";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../../layouts/sidebar";
import { useFormik } from "formik";
// import { create_sub_categorie } from "../../redux/super_admin/wellnessSlice.js";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Add_Category_List = ({ onClose }) => {
  const [isToggled, setIsToggled] = useState(false);
  const [coverPreview, setCoverPreview] = useState(null);
  const [bannerPreviews, setBannerPreviews] = useState([]);
  const [formData, setFormData] = useState({
    mainCategory: "",
    subCategory: "",
    coverImage: null,
    bannerImages: [],
  });

  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.wellness);

  useEffect(() => {
    dispatch(get_categories_list());
  }, [dispatch]);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const handleCoverImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result);
        setFormData((prev) => ({ ...prev, coverImage: file }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerImagesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      // Create previews for new images
      const newPreviews = [];
      const newImages = [];

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result);
          newImages.push(file);

          // When all files are processed
          if (newPreviews.length === files.length) {
            setBannerPreviews((prev) => [...prev, ...newPreviews]);
            setFormData((prev) => ({
              ...prev,
              bannerImages: [...prev.bannerImages, ...newImages]
            }));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeBannerImage = (index) => {
    setBannerPreviews((prev) => prev.filter((_, i) => i !== index));
    setFormData((prev) => ({
      ...prev,
      bannerImages: prev.bannerImages.filter((_, i) => i !== index),
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBackClick = () => {
    onClose(); // Call the parent's close function
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Here you would typically handle form submission
    console.log("Form data:", formData);
    // You would dispatch an action to save the category with images
  };

    const formik = useFormik({
      initialValues: {
        subcategory_image: "",
        banner_image: "",
        category_id: "India",
        subcategory_name: "101",
      },
      onSubmit: async (values) => {
        try {
          const result = await dispatch(schoolcreate(values));
          if (result.error) {
            const errorMessage =
              result.error?.message || "Failed to create grade!";
            toastError(errorMessage);
            return;
          }
   
          const { statusCode, message } = result.payload || {}; // Default to empty object to avoid destructuring error
          if (statusCode === 201) {
            toastSuccess(message || "School created successfully!");
            setTimeout(() => {
              navigate("/superadmin/school_management#");
              dispatch(setLoading(false));
            }, 2000);
          } else if (statusCode === 401) {
            toastError(message || "Access denied. No token provided.");
          } else if (statusCode === 400) {
            toastError(message || "School Name required.");
          }
        } catch (error) {
          console.error("Unexpected Error:", error);
          toastError("Something went wrong. Please try again.");
        }
      },
    });

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="mt-5">
            <div className="d-flex justify-content-between w-100 mt-4 mb-2">
              <p className="fw-semibold fs-5 mb-3">Add Sports and wellness</p>
              <div className="text-center">
                <a
                  href="/superadmin/category-list"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left me-1"></i>Back
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-xl-9 col-lg-12 col-12">
                  <div className="row">
                    <div className="col-3 small fw-semibold">Cover Image</div>
                    <div className="col-1">:</div>
                    <div className="col-4 d-flex align-items-center gap-3">
                      <div
                        className="border rounded-2 p-1"
                        style={{ height: "100px", width: "100px" }}
                      >
                        {coverPreview ? (
                          <img
                            src={coverPreview}
                            alt="Preview"
                            style={{
                              borderRadius: "4px",
                              objectFit: "cover",
                              width: "100%",
                              height: "100%",
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "#ccc",
                            }}
                          >
                            No Image
                          </div>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="coverUpload"
                          className="text-decoration-underline small fw-semibold"
                          style={{ color: "#170645", cursor: "pointer" }}
                        >
                          + Upload Image
                        </label>
                        <input
                          type="file"
                          id="coverUpload"
                          accept="image/*"
                          style={{ display: "none" }}
                          onChange={handleCoverImageChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row g-2 mt-1">
                    <div className="col-3 small fw-semibold">Main Category</div>
                    <div className="col-1">:</div>
                    <div className="col-4">
                      <select
                        className="form-control"
                        name="mainCategory"
                        value={formData.mainCategory}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Category</option>
                        {categories &&
                          categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                              {cat.category_name}
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div className="row g-2 mt-1">
                    <div className="col-3 small fw-semibold">Sub Category</div>
                    <div className="col-1">:</div>
                    <div className="col-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder=""
                        name="subCategory"
                        value={formData.subCategory}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row g-2 mt-3">
                <div className="col-2 me-lg-4  small fw-semibold">Banner  Images</div>
                <div className="col-1">:</div>
                <div className="col-7 ms-md-2 ps-lg-0" >
                  <div className="d-flex   gap-3 mb-3" style={{marginLeft: "-20px"}}>
                    {bannerPreviews.map((preview, index) => (
                      <div key={index} className="position-relative" style={{ width: "100px", height: "100px" }}>
                        <div
                          className="border rounded-2 p-1 h-100"
                        >
                          <img
                            src={preview}
                            alt={`Banner preview ${index + 1}`}
                            style={{
                              borderRadius: "4px",
                              objectFit: "cover",
                              width: "100%",
                              height: "100%",
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          className="position-absolute top-0 end-0 btn btn-sm btn-danger"
                          style={{ transform: "translate(30%, -30%)" }}
                          onClick={() => removeBannerImage(index)}
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    {bannerPreviews.length === 0 && (
                      <div
                        className="border rounded-2 p-1 d-flex align-items-center justify-content-center"
                        style={{ height: "100px", width: "100px", color: "#ccc" }}
                      >
                        No Images
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="bannerUpload"
                      className="text-decoration-underline small fw-semibold"
                      style={{ color: "#170645", cursor: "pointer" }}
                    >
                      + Upload Images
                    </label>
                    <input
                      type="file"
                      id="bannerUpload"
                      accept="image/*"
                      multiple
                      style={{ display: "none" }}
                      onChange={handleBannerImagesChange}
                    />
                    <div className="form-text">You can select multiple images</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 mb-2">
                <button
                  type="submit"
                  className="btn btn-custom"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    padding: "8px 20px",
                  }}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Add_Category_List;