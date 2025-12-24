import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
// import Sidebar from "../../layouts/super_admin_layouts/sidebar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { FaEye,FaEyeSlash } from "react-icons/fa";

import { registerAdmin } from "../../redux/student/adminSlice.js";
import { useDispatch, useSelector } from "react-redux";

import  {admin_registration_Validation_Schema}  from "../../utils/admin/adminValidationSchema.js";
import { useFormik } from "formik";
import useFetchData from "../../hooks/useFetchData.js";

import {
  country_list,
  state_list,
  city_list
} from "../../api_services/apiService.js";

import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { useNavigate } from "react-router-dom";

const Add_Admin = () => {
    const navigate=useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const[showConfirmPassword,setShowConfirmPassword]=useState(false)
  const [isToggled, setIsToggled] = useState(false);
  const [states, setStates] = useState([]);
  const [city, setCities] = useState([]);
  

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const { data: country } = useFetchData(country_list);

  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      admin_name: "",
          email: "",
          phone_number: "",
          country_id: "101",
          country_name: "India",
          state_id: "35",
          state_name: "Tamil Nadu",
          city_id: "",
          city_name: "",
          address: "",
          pincode:"",
          password: "",
          confirm_password: "",
          role_id: "",
          status: "1",
        },
    validationSchema:admin_registration_Validation_Schema,
    onSubmit: async (values, { resetForm }) => {

        try {
            // const formData = new FormData();
            // formData.append("adminname", values.admin_name);
            // formData.append("email", values.email);
            // formData.append("phone_number", values.phone_number);
            // formData.append("country_id", values.country_id);
            // formData.append("country_name", values.country_name);
            // formData.append("state_id", values.state_id);
            // formData.append("state_name", values.state_name);
            // formData.append("city_id", values.city_id);
            // formData.append("city_name", values.city_name);
            // formData.append("address", values.address);
            // formData.append("pincode", values.pincode);
            // formData.append("password", values.password);
            // formData.append("confirm_password", values.confirm_password);            
            // formData.append("role_id", values.role_id);    
            // formData.append("status", values.status);          
            const payload = {
              adminname: values.admin_name,
              email: values.email,
              phone_number: values.phone_number,
              country_id: values.country_id,
              country_name: values.country_name,
              state_id: values.state_id,
              state_name: values.state_name,
              city_id: values.city_id,
              city_name: values.city_name,
              address: values.address,
              pincode: values.pincode,
              password: values.password,
              confirm_password: values.confirm_password,
              role_id: values.role_id,
              status: values.status,
            };
            const result = await dispatch(registerAdmin(payload));
             if (result.error) {
                      const errorMessage =
                        result.error?.message || "Failed to update Admin!";
                      toastError(errorMessage);
                      return;
                    }
              
                const { statusCode, message } = result.payload;
                if (statusCode === 201) {
                    toastSuccess(message || "Admin registered successfully!");
                    resetForm();
                    // Redirect to dashboard after a delay
                    setTimeout(() => {
                        navigate("/superadmin/admin_management");
                        dispatch(setLoading(false));
                    }, 2000); // 2-second delay for the toast to display
                } else if (statusCode === 400) {
                    toastError(message || "Something went wrong. Please try again.");
                } else if (statusCode === 500) {
                    toastError(message || "Something went wrong. Please try again.");
                } else {
                    toastError(message || "Something went wrong. Please try again.");
                }
             
        } catch (error) {
            console.error("Unexpected Error:", error);
            //toastError('Something went wrong. Please try again.');
        }
    },
});

  // Fetch States
  useEffect(() => {
    const fetchStates = async () => {
      const response = await state_list({
        country_id: formik.values.country_id,
      });
      setStates(response.data || []);
    };
    fetchStates();
  }, [formik.values.country_id]);

  // Fetch Cities
  useEffect(() => {
    const fetchCities = async () => {
      const response = await city_list({ state_id: formik.values.state_id });
      setCities(response.data || []);
    };
    fetchCities();
  }, [formik.values.state_id]);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-2">
              <p className="fw-semibold fs-5">Add Admin</p>
              <div className="text-center">
                <a
                  href="/superadmin/admin-management"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                </a>
              </div>
            </div>

            {/* Registration Form */}
            <form onSubmit={formik.handleSubmit} className="col-8 py-2">
              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">Name :</label>
                <div className="col-sm-8">
                <input
                      type="text"
                      className="form-control"
                      {...formik.getFieldProps("admin_name")}
                      onChange={(e) => {
                        const onlyLetters = e.target.value.replace(/[^a-zA-Z\s]/g, ""); // Allow only letters and spaces
                        formik.setFieldValue("admin_name", onlyLetters);
                      }}
                    />

                  {formik.touched.admin_name && formik.errors.admin_name ? (
                    <div className="text-danger">{formik.errors.admin_name}</div>
                  ) : null}
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">
                  Email Address :
                </label>
                <div className="col-sm-8">
                  <input
                    type="email"
                    className="form-control"
                    {...formik.getFieldProps("email")}
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <div className="text-danger">{formik.errors.email}</div>
                  ) : null}
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">
                  Phone number :
                </label>
                <div className="col-sm-8">
                <input
                    type="text" 
                    className="form-control"
                    maxLength="10"
                    {...formik.getFieldProps("phone_number")}
                    onInput={(e) => {
                    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); 
                  }}
                />
                {formik.touched.phone_number && formik.errors.phone_number ? (
                  <div className="text-danger">{formik.errors.phone_number}</div>
                ) : null}
                </div>
              </div>
              <div className="mb-3 row">
                <label
                  htmlFor="country"
                  className="col-sm-3 col-form-label small"
                >
                  Country
                </label>
                <div className="col-sm-8">
                  <select
                    id="country_name"
                    className="form-select form-select-lg"
                    style={{
                      border: "1px solid #170645 ",
                      borderRadius: "10px",
                      fontSize: "15px",
                      padding: "10px",
                    }}
                    {...formik.getFieldProps("country_name")}
                    value={formik.values.country_id || 101} // Set default value to 101 (India)
                    onChange={(e) => {
                      const selectedCountryId = e.target.value; // Country ID
                      const selectedCountryName =
                        e.target.options[e.target.selectedIndex].text; // Country Name

                      formik.setFieldValue("country_id", selectedCountryId); // Set Country ID
                      formik.setFieldValue("country_name", selectedCountryName); // Set Country Name
                    }}
                    disabled
                  >
                    <option value="" disabled selected>
                      Select Country
                    </option>
                    {Array.isArray(country) && country.length > 0 ? (
                      country.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        No Country available
                      </option>
                    )}
                  </select>
                </div>
                {formik.touched.country_name && formik.errors.country_name && (
                  <div className="invalid-feedback-error">
                    {formik.errors.country_name}
                  </div>
                )}
              </div>
              <div className="mb-3 row">
                <label
                  htmlFor="state_name"
                  className="col-sm-3 col-form-label small"
                >
                  State
                </label>
                <div className="col-sm-8">
                  <select
                    id="state_name"
                    className="form-select form-select-lg"
                    style={{
                      border: "1px solid #170645 ",
                      borderRadius: "10px",
                      fontSize: "15px",
                      padding: "10px",
                    }}
                    {...formik.getFieldProps("state_name")}
                    value={formik.values.state_id || 35} // Set default value to 35 (Tamilnadu)
                    onChange={(e) => {
                      const selectedStateId = e.target.value; // Country ID
                      const selectedStateName =
                        e.target.options[e.target.selectedIndex].text; // Country Name

                      formik.setFieldValue("country_id", selectedStateId); // Set State ID
                      formik.setFieldValue("state_name", selectedStateName); // Set State Name
                    }}
                    disabled
                  >
                    {Array.isArray(states) && states.length > 0 ? (
                      states.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        No State available
                      </option>
                    )}
                    ,
                  </select>
                </div>
                {formik.touched.state_name && formik.errors.state_name && (
                  <div className="invalid-feedback-error">
                    {formik.errors.state_name}
                  </div>
                )}
              </div>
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

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">
                  Address :
                </label>
                <div className="col-sm-8">
                  <textarea
                    className="form-control"
                    {...formik.getFieldProps("address")}
                    rows="3"
                  ></textarea>
                  {formik.touched.address && formik.errors.address ? (
                    <div className="text-danger">{formik.errors.address}</div>
                  ) : null}
                </div>
              </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">
                  Pincode :
                </label>
                <div className="col-sm-8">
                  <input
                    type="text"
                    className="form-control"
                     maxLength="6"
                    {...formik.getFieldProps("pincode")}
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10); 
                    }}
                  />
                  {formik.touched.pincode && formik.errors.pincode ? (
                    <div className="text-danger">{formik.errors.pincode}</div>
                  ) : null}
                </div>
              </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">Password :</label>
                    <div className="col-sm-8 position-relative">  {/* Add position-relative here */}
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control pe-5" // Add padding to avoid overlap
                        maxLength={15}
                        {...formik.getFieldProps("password")}
                      />
                      <span
                        className="position-absolute top-50 end-0 translate-middle-y me-3"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </span>
                      {formik.touched.password && formik.errors.password ? (
                        <div className="text-danger">{formik.errors.password}</div>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-3 row">
                    <label className="col-sm-3 col-form-label small">Confirm Password :</label>
                    <div className="col-sm-8 position-relative"> {/* Add position-relative */}
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        className="form-control pe-5" // Add padding to prevent text overlap
                        maxLength={15}
                        {...formik.getFieldProps("confirm_password")}
                      />
                      <span
                        className="position-absolute top-50 end-0 translate-middle-y me-3"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </span>
                      {formik.touched.confirm_password && formik.errors.confirm_password ? (
                        <div className="text-danger">{formik.errors.confirm_password}</div>
                      ) : null}
                    </div>
                  </div>

              <div className="mb-3 row">
                <label className="col-sm-3 col-form-label small">Role :</label>
                <div className="col-sm-8">
                  <select
                    className="form-select"
                    style={{
                      border: "1px solid #000",
                      borderRadius: "10px",
                      fontSize: "14px",  // Fixed typo
                    }}
                    {...formik.getFieldProps("role_id")}
                  >
                    <option value="">Select Role</option>
                    <option value="676ea0ba9e2a3eab192ea82c">Admin</option>
                  </select>
                  {formik.touched.role_id && formik.errors.role_id ? (
                    <div className="text-danger small">{formik.errors.role_id}</div>
                  ) : null}
                </div>
              </div>


              <div className="text-center mt-5">
                <button
                  type="submit"
                  className="btn px-4"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <style>
        {`
            input[type="password"] {
                border-right: 1px solid #000 !important;
                padding: 7px;
            }
            `}
      </style>
    </div>
  );
};

export default Add_Admin;
