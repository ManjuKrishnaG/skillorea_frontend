import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { get_student_profile_data_api } from "../../api_services/apiService.js";
import { useFormik } from "formik";
import { gradeValidationSchema } from "../../utils/validationSchemas.js";
import { gradeCreate } from "../../redux/super_admin/gradesuperadminSlice.js";
import { useDispatch } from "react-redux";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../layouts/sidebar.jsx";


const Add_Grade = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [profileData, setProfileData] = useState(null); // State for student profile data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [imageSrc, setImageSrc] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const addGrade_formik = useFormik({
    initialValues: { grade_name: "", description: "" },
    validationSchema: gradeValidationSchema,
    onSubmit: async (values) => {
        try {
          const result = await dispatch(gradeCreate(values));
          if (result.error) {
            const errorMessage = result.error?.message || "Failed to create grade!";
            toastError(errorMessage);
            return;
          }
      
          const { statusCode, message } = result.payload || {}; // Default to empty object to avoid destructuring error
          if (statusCode === 201) {
            toastSuccess(message || "Grade created successfully!");
            setTimeout(() => {
              navigate("/superadmin/grade/list");
              dispatch(setLoading(false));
            }, 2000);
          } else if (statusCode === 401) {
            toastError(message || "Access denied. No token provided.");
          } else if (statusCode === 400) {
            toastError(message || "Grade Name required.");
          }
        } catch (error) {
          console.error("Unexpected Error:", error);
          toastError("Something went wrong. Please try again.");
        }
      },
      
    
  });

  const handleViewClick = (src) => {
    setImageSrc(src);
  };

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  useEffect(() => {
    // Fetch student profile data
    const fetchProfileData = async () => {
      try {
        const response = await get_student_profile_data_api();
        if (response.data.statusCode == 201) {
          setProfileData(response.data.student_data);
        } else {
          // setError("Failed to fetch profile data.");
        }
      } catch (err) {
        // setError("An error occurred while fetching profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  if (loading) {
    // return <div>Loading...</div>;
    return <div></div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-2">
              <p className="fw-semibold fs-5">Add Grade</p>
              <div className="text-center">
                <a
                  href="/superadmin/grade/list"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i class="fa-solid fa-arrow-left text-white me-2"></i>back
                </a>
              </div>
            </div>
            <form onSubmit={addGrade_formik.handleSubmit} className="px-0 py-2">
              <div className="row">
                <div className="col-7">
                  {/* <div class="mb-3 row">
                                        <label class="col-sm-3 col-form-label small">Board :</label>
                                        <div class="col-sm-8">
                                            <select class="form-control">
                                                <option value="">Select Board</option>
                                                <option value="100001">CBSE</option>
                                                <option value="100002">Matriculation</option>
                                                <option value="100003">Stateboard</option>
                                            </select>
                                        </div>
                                    </div> */}

                  <div class="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Grade :
                    </label>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className={`form-control ${
                          addGrade_formik.touched.grade_name &&
                          addGrade_formik.errors.grade_name
                            ? "is-invalid"
                            : ""
                        }`}
                        id="grade_name"
                        {...addGrade_formik.getFieldProps("grade_name")}
                      />
                      {addGrade_formik.touched.grade_name &&
                        addGrade_formik.errors.grade_name && (
                          <div className="invalid-feedback-error">
                            {addGrade_formik.errors.grade_name}
                          </div>
                        )}
                    </div>
                  </div>

                  {/* <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Description :
                    </label>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className={`form-control ${
                          addGrade_formik.touched.description &&
                          addGrade_formik.errors.description
                            ? "is-invalid"
                            : ""
                        }`}
                        id="description"
                        {...addGrade_formik.getFieldProps("description")}
                      />
                      {addGrade_formik.touched.description &&
                        addGrade_formik.errors.description && (
                          <div className="invalid-feedback-error">
                            {addGrade_formik.errors.description}
                          </div>
                        )}
                    </div>
                  </div> */}
                </div>
              </div>
              <div className="w-100 text-center mt-2">
                <div class="text-start">
                  <button
                    type="submit"
                    class="btn rounded-2 ms-4"
                    style={{
                      backgroundColor: "#170645",
                      color: "#fff",
                      fontSize: "15px",
                      padding: "10px 35px",
                    }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
          {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
                        <i class="fas fa-headset"></i>
                    </button> */}
        </div>
      </div>
    </div>
  );
};

export default Add_Grade;
