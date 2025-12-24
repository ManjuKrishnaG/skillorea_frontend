import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import { useFormik } from "formik";
import "../../styles/dashboard.css";
import {
  city_list,
  country_list,
  get_student_profile_data_api,
  getStudentBoardApi,
  school_create,
} from "../../api_services/apiService.js";
import {
  add_school_validation_Schema,
  schoolvalidationSchema,
} from "../../utils/validationSchemas.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { useDispatch } from "react-redux";
import { schoolcreate } from "../../redux/student/studentSlice.js";
import { useNavigate } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
 
 
const Add_School = () => {
  const navigate =useNavigate();
  const dispatch = useDispatch()
  const [isToggled, setIsToggled] = useState(false);
  const [profileData, setProfileData] = useState(null); // State for student profile data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [city, setCities] = useState([]);
  const [imageSrc, setImageSrc] = useState("");
  const handleViewClick = (src) => {
    setImageSrc(src);
  };
  const { user } = useAuth()
 
  const { data: school_boards } = useFetchData(getStudentBoardApi);
  const formik = useFormik({
    initialValues: {
      school_name: "",
      school_address: "",
      country_name: "India",
      country_id: "101",
      state_name: "Tamil Nadu",
      state_id: "35",
      city_name: "",
      city_id: "",
      board_name:"",
      school_type: "default"
    },
    validationSchema: schoolvalidationSchema,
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
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
 
  const [fetchCountries, setFetchCountries] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCountryId, setSelectedCountryId] = useState("");
 
  const [citieslist, setCitiesList] = useState([]);
  const [selectedCityName, setSelectedCityName] = useState("");
  const [selectedCityId, setSelectedCityId] = useState("");
 
  const handleCountryChange = (event) => {
    const selectedId = event.target.value;
    const selectedCountry = fetchCountries.find(
      (country) => country.id === selectedId
    );
    setSelectedCountryId(selectedCountry ? selectedCountry.id : "");
    setSelectedCountryName(selectedCountry ? selectedCountry.name : "");
  };
 
  useEffect(() => {
    const fetchCities = async () => {
      const response = await city_list({ state_id: formik.values.state_id });
      setCities(response.data || []);
    };
    fetchCities();
  }, [formik.values.state_id]);
 
  useEffect(() => {
    const fetchCityData = async () => {
      try {
        const data = await city_list({ state_id: 35 });
        setCitiesList(data.data.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
 
    fetchCityData();
  }, []);
 
  const handleCityChange = (e) => {
    const selectedCityId = e.target.value;
    const selectedCity = citieslist.find((city) => city.id === selectedCityId);
 
    formik.setFieldValue("city_name", selectedCity?.name || "");
    formik.setFieldValue("city_id", selectedCityId);
  };
 
  // useEffect(() => {
  //   // Fetch student profile data
  //   const fetchProfileData = async () => {
  //     try {
  //       alert("hit")
  //       const response = await get_student_profile_data_api();
  //       if (response.data.statusCode == 201) {
  //         setProfileData(response.data.student_data);
  //       } else {
  //         // setError("Failed to fetch profile data.");
  //       }
  //     } catch (err) {
  //       // setError("An error occurred while fetching profile data.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
 
  //   fetchProfileData();
  // }, [user]);
 
  // if (loading) {
  //   // return <div>Loading...</div>;
  //   return <div></div>;
  // }
 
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
              <p className="fw-semibold fs-5">Add School</p>
              <div className="text-center">
                <a
                  href="/superadmin/school_management"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left text-white me-2"></i>back
                </a>
              </div>
            </div>
            <div className="row">
              <div className="col-7">
                <form onSubmit={formik.handleSubmit} className="px-4 py-2">
                  {/* School Name */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      School Name:
                    </label>
                    <div className="col-sm-8">
                      <input
                        type="text"
                        className="form-control"
                        name="school_name"
                        value={formik.values.school_name}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (/^[A-Za-z\s]+$/.test(value) || value === "") {  
                            // Allows only letters and spaces, prevents numbers & special characters
                            formik.handleChange(e);
                          }
                        }}
                      />
                      {formik.touched.school_name &&
                        formik.errors.school_name && (
                          <div className="small">
                            {formik.errors.school_name}
                          </div>
                        )}
                    </div>
                  </div>
 
                  {/* State Name */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Country Name:
                    </label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        defaultValue="101"
                        disabled
                      >
                        <option value="101">India</option>
                        <option value="102">USA</option>
                        <option value="103">UK</option>
                        <option value="104">Canada</option>
                      </select>
                    </div>
                  </div>
 
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      State Name:
                    </label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        defaultValue="35"
                        disabled
                      >
                        <option value="101">Tamil Nadu</option>
                        <option value="102">Kerala</option>
                        <option value="103">Goa</option>
                        <option value="104">Karnataka</option>
                      </select>
                    </div>
                  </div>
 
                  {/* City Name */}
                  <div className="mb-3 row">
                <label
                  htmlFor="studentGrade"
                  className="col-sm-3 col-form-label small"
                >
                  City
                </label>
                <div className="col-sm-8">
                  <select
                    id="city_name"
                    className="form-select form-select-lg"
                    style={{
                      border: "1px solid #170645 ",
                      borderRadius: "10px",
                      fontSize: "15px",
                      padding: "10px",
                    }}
                    {...formik.getFieldProps("city_name")}
                    value={formik.values.city_id}
                    onChange={(e) => {
                      const selectedCityId = e.target.value; // City ID
                      const selectedCityName =
                        e.target.options[e.target.selectedIndex].text; // City Name
 
                      // Set city_id and city_name in Formik
                      formik.setFieldValue("city_id", selectedCityId);
                      formik.setFieldValue("city_name", selectedCityName);
                    }}
                  >
                    <option value="" disabled selected>
                      Select City
                    </option>
                    {Array.isArray(city) && city.length > 0 ? (
                      city.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.name}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        No City available
                      </option>
                    )}
                  </select>
                </div>
                {formik.touched.city_name && formik.errors.city_name && (
                  <div className="invalid-feedback-error">
                    {formik.errors.city_name}
                  </div>
                )}
              </div>
 
                  {/* /* grade name */  }
 
                   <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      Board :
                    </label>
                    <div className="col-sm-8">
                      <select
                        className="form-select"
                        name="board_name"
                        value={formik.values.board_name}
                        onChange={formik.handleChange}
                      >
                        <option value="">Select Board</option>
                        {school_boards.map((board) => (
                          <option key={board._id} value={board.id}>
                            {board.board_name}
                          </option>
                        ))}
                      </select>
                      {formik.touched.board_name && formik.errors.board_name && (
                        <div className="small">
                          {formik.errors.board_name}
                        </div>
                      )}
                    </div>
                  </div>
 
                  {/* School Address */}
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">
                      School Address:
                    </label>
                    <div className="col-sm-8">
                      <textarea
                        className="form-control"
                        name="school_address"
                        value={formik.values.school_address}
                        onChange={formik.handleChange}
                        rows="3" style={{ border: '1px solid #000' }} // You can adjust the number of rows as needed
                      />
                      {formik.touched.school_address && formik.errors.school_address && (
                        <div className="small">
                          {formik.errors.school_address}
                        </div>
                      )}
                    </div>
                  </div>
 
 
                  {/* Submit Button */}
                  <div className="w-100 text-center mt-2">
                    <button
                      type="submit"
                      className="btn rounded-2 ms-4"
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
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default Add_School;