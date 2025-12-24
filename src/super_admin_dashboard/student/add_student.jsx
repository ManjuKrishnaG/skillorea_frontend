import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/super_admin_layouts/sidebar.jsx";

import {
    registerAdmin
} from "../../redux/student/adminSlice.js";
import { useDispatch, useSelector } from "react-redux";

import {
    admin_registration_Validation_Schema
} from "../../utils/admin/adminValidationSchema.js";
import { useFormik } from "formik";
import useFetchData from "../../hooks/useFetchData.js";

import {
    country_list,
    state_list,
    city_list,
    school_filter,
} from "../../api_services/apiService.js";

import { toastSuccess, toastError } from "../../utils/toastUtils.js"



const Add_Student = () => {
 
    const [isToggled, setIsToggled] = useState(false);
    const [states, setStates] = useState([]);
    const [city, setCities] = useState([]);

    

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const { data: country } = useFetchData(country_list);
   

    const dispatch = useDispatch();
    


    // Formik Initialization
    const formik = useFormik({
        initialValues: {
            adminname: "",
            email: "",
            phone_number: "",
            country_id: "101",
            country_name: "India",
            state_id: "35",
            state_name: "Tamil Nadu",
            city_id: "",
            city_name: "",
            address: "",
            password: "",
            confirm_password: "",
            role_id: "",
            status: "",
        },
        admin_registration_Validation_Schema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const result = await dispatch(registerAdmin(values));
                
                
                if (registerAdmin.fulfilled.match(result)) {
                    const { statusCode, message } = result.payload;
                    if (statusCode === 201) {
                        toastSuccess(message || "Admin registered successfully!");
                        resetForm();
                    } else {
                        toastError(message || "Failed to register admin.");
                    }
                } else {
                    toastError("Something went wrong. Please try again.");
                }
            } catch (error) {
                console.error("Unexpected Error:", error);
                toastError("Something went wrong. Please try again.");
            }
        },
    });
    

    // Fetch States
    useEffect(() => {
        const fetchStates = async () => {
            const response = await state_list({ country_id: formik.values.country_id });
            setStates(response.data.data || []);
        };
        fetchStates();
    }, [formik.values.country_id]);
  

    // Fetch Cities
    useEffect(() => {
        const fetchCities = async () => {
            const response = await city_list({ state_id: formik.values.state_id });
            setCities(response.data.data || []);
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
                            <p className="fw-semibold fs-5">Add Student</p>
                            <div className="text-center">
                                <a
                                    href="/superadmin/student_list"
                                    className="btn px-3 me-2 py-2"
                                    style={{ background: "#170645", color: "#fff", fontSize: "14px" }}
                                >
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                                </a>
                            </div>
                        </div>

                        {/* Registration Form */}
                        <form className="mt-4">
                            <div class="row g-3">
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Student ID</label>
                                        <input type="text" class="form-control col-5 w-75" value="ST-SltEZO" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Student Name</label>
                                        <input type="text" class="form-control col-5 w-75" value="Barnika .P" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Email</label>
                                        <input type="email" class="form-control col-5 w-75" value="sowbarnika@cogniitec.com" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Mobile Number</label>
                                        <input type="text" class="form-control col-5 w-75" value="9942149038" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Parent Mobile Number</label>
                                        <input type="text" class="form-control col-5 w-75" value="9500600913" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Grade</label>
                                        <input type="text" class="form-control col-5 w-75" value="12th standard" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Board</label>
                                        <input type="text" class="form-control col-5 w-75" value="MATRICULATION" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Gender</label>
                                        <input type="text" class="form-control col-5 w-75" value="Female" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">Country</label>
                                        <input type="text" class="form-control col-5 w-75" value="India" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">State</label>
                                        <input type="text" class="form-control col-5 w-75" value="Tamil Nadu" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">City</label>
                                        <input type="text" class="form-control col-5 w-75" value="Coimbatore" />
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <div class="d-flex align-items-center">
                                        <label class="form-label col-3">School</label>
                                        <input type="text" class="form-control col-5 w-75" value="THE CAMFORD INTERNATIONAL SCHOOL" />
                                    </div>
                                </div>
                            </div>
                        </form>
                        <div className="d-flex">
                        <div className="text-start mt-5">
                                <button type="submit" className="btn px-4" style={{ background: "#170645", color: "#fff", fontSize: "14px",
                                                    padding: "10px 35px", }}>Save</button>
                            </div>
                            {/* <div className="text-start ms-4 mt-5">
                                <button
                                type="submit"
                                
                                href="#"
                                className="btn"
                                style={{
                                    border: "1px solid #170645",
                                    color: "#000",
                                    fontSize: "15px",
                                    padding: "10px 35px",
                                }}
                                >
                                    Cancel
                                </button>
                            </div> */}
                        </div>
                            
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

export default Add_Student;
// import React, { useEffect, useState } from "react";
// import Navbar from "../layouts/navbar.jsx";
// import Sidebar from "../layouts/sidebar.jsx";
// import "../styles/dashboard.css";
// import { get_student_profile_data_api } from "../api_services/apiService.js";

// const Add_Admin = () => {
//     const [isToggled, setIsToggled] = useState(false);
//     const [profileData, setProfileData] = useState(null); // State for student profile data
//     const [loading, setLoading] = useState(true); // Loading state
//     const [error, setError] = useState(null); // Error state
//     const [imageSrc, setImageSrc] = useState("");

//     const handleViewClick = (src) => {
//         setImageSrc(src);
//     };

//     const toggleSidebar = () => {
//         setIsToggled((prev) => !prev);
//     };

//         // register form
//         const formik = useFormik({
//             initialValues: {
//                 adminname: "",
//                 email: "",
//                 phone_number: "",
//                 country_id: "",
//                 country_name: "",
//                 state_id: "",
//                 state_name: "",
//                 city_id: "",
//                 city_name: "",
//                 address:"",
//                 password: "",
//                 confirm_password: "",
//                 role_id:"",
//                 status:""
//             },
//             validationSchema: student_registration_Validation_Schema,
//             onSubmit: async (values, { resetForm }) => {
//                 try {
//                     const result = await dispatch(registerAdmin(values));
//                     if (registerAdmin.fulfilled.match(result)) {
//                         const { statusCode, message } = result.payload;
//                         if (statusCode === 201) {
//                             toastSuccess(message || "Student registered successfully!");
//                             resetForm();
//                             // Close modal on success
//                             // Fetch the modal element using its ID
//                             const modalElement = document.getElementById("registerModal");
//                             // Use Bootstrap's Modal API to close the modal
//                             const modalInstance = Modal.getInstance(modalElement); // Using the imported Modal class
//                             if (modalInstance) {
//                                 modalInstance.hide(); // Close the modal
//                                 modalInstance.hide();
//                             }
//                             if (modalInstance) {
//                                 modalInstance.hide();
//                             }
//                         } else if (statusCode === 400) {
//                             // Handle specific errors for fields
//                             if (message.includes("Email already exists")) {
//                                 toastError("Email already exists.");
//                                 formik.setFieldValue("student_email", ""); // Clear the email field
//                             } else if (message.includes("Mobile number is already exists")) {
//                                 toastError("Mobile number already exists.");
//                                 formik.setFieldValue("student_mobile_number", ""); // Clear the mobile number field
//                             } else {
//                                 toastError(message || "Something went wrong. Please try again.");
//                             }
//                         } else if (statusCode === 200) {
//                             // toastError(message || 'Failed to register student.');
//                             triggerModal();
//                         } else if (statusCode === 500) {
//                             toastError(message || "Something went wrong. Please try again.");
//                         } else {
//                             toastError(message || "Failed to register student.");
//                         }
//                     } else if (registerAdmin.rejected.match(result)) {
//                         const { statusCode, message } = result.payload;
//                         if (statusCode && statusCode !== 201) {
//                             toastError(message || "Failed to register student.");
//                         }
//                     }
//                 } catch (error) {
//                     console.error("Unexpected Error:", error);
//                     //toastError('Something went wrong. Please try again.');
//                 }
//             },
//         });
    
//         useEffect(() => {
//             if (!formik.values.country_id) {
//                 formik.setFieldValue("country_id", "101"); // Set default country_id to 101 (India)
//                 formik.setFieldValue("country_name", "India"); // Set default country_name to India
    
//                 formic.setFieldValue("country_id", "101"); // Set default country_id to 101 (India)
//                 school_formik.setFieldValue("country_name", "India"); // Set default country_name to India
//             }
//         }, [formik.values.country_id, formik]);
    
//         const [states, setStates] = useState([]);
//         const [city, setCities] = useState([]);
//         const [school, setSchool] = useState([]);
    
//         useEffect(() => {
//             if (!formik.values.state_id) {
//                 formik.setFieldValue("state_id", "35"); // Set default country_id to 101 (India)
//                 formik.setFieldValue("state_name", "Tamil Nadu"); // Set default country_name to India
    
//                 school_formik.setFieldValue("state_id", "35"); // Set default country_id to 101 (India)
//                 school_formik.setFieldValue("state_name", "Tamil Nadu"); // Set default country_name to India
//             }
//         }, [formik.values.state_id, formik]);
    
//         useEffect(() => {
//             // Fetch the states when the country_id is set or changes
//             const fetchStates = async () => {
//                 if (formik.values.country_id) {
//                     const state_data = {
//                         country_id: formik.values.country_id,
//                     };
//                     const response = await state_list(state_data); // Fetch states based on selected country
//                     setStates(response.data.data || []); // Set states in the local state
//                 }
//             };
    
//             fetchStates(); // Call the function to fetch states
//         }, [formik.values.state_id]); // Re-run when the country_id changes
    
//         useEffect(() => {
//             // Fetch the cities when the country_id is set or changes
//             const fetchCities = async () => {
//                 if (formik.values.state_id) {
//                     const city_data = {
//                         state_id: formik.values.state_id,
//                     };
//                     const response = await city_list(city_data); // Fetch states based on selected country
//                     setCities(response.data.data || []); // Set states in the local state
//                 }
//             };
    
//             fetchCities(); // Call the function to fetch cities
//         }, [formik.values.state_id]); // Re-run when the country_id changes
    


//     // useEffect(() => {
//     //     // Fetch student profile data
//     //     const fetchProfileData = async () => {
//     //         try {
//     //             const response = await get_student_profile_data_api();
//     //             if (response.data.statusCode == 201) {
//     //                 setProfileData(response.data.student_data);
//     //             }
//     //             else {
//     //                 // setError("Failed to fetch profile data.");

//     //             }
//     //         } catch (err) {
//     //             // setError("An error occurred while fetching profile data.");                    

//     //         } finally {
//     //             setLoading(false);
//     //         }
//     //     };

//     //     fetchProfileData();
//     // }, []);

//     // if (loading) {
//     //     // return <div>Loading...</div>;
//     //     return <div></div>;
//     // }

//     // if (error) {
//     //     return <div>Error: {error}</div>;
//     // }


//     return (

//         <div className="dashboard">
//             <Navbar toggleSidebar={toggleSidebar} />

//             <div id="wrapper" className={isToggled ? "toggled" : ""}>
//                 <Sidebar isToggled={isToggled} />
//                 <div id="page-content-wrapper">
//                 <div className="container mt-5">
//                     <div className="d-flex justify-content-between w-100 mt-2">
//                         <p className="fw-semibold fs-5">Add Admin</p>
//                         <div className="text-center">
//                             <a
//                                 href="/admin-management"
//                                 className="btn px-3 me-2 py-2"
//                                 style={{ background: "#170645", color: "#fff", fontSize: "14px" }}
//                             >
//                                 <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
//                             </a>
//                         </div>
//                     </div>

//                         <div className="row">
//                             <div className="col-7">
//                                 <form className="px-4 py-2">
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Name :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Email Address :</label>
//                                         <div class="col-sm-8">
//                                             <input type="email" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Phone number :</label>
//                                         <div class="col-sm-8">
//                                             <input type="tel" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Password :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>
//                                     {/* <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Role :</label>
//                                         <div class="col-sm-8">
//                                             <select class="form-select" style={{ border: '1px solid black' }}>
//                                                 <option selected>Select Role</option>
//                                                 <option value="Admin">Admin</option>
//                                                 <option value="User">User</option>
//                                                 <option value="Guest">Guest</option>
//                                             </select>
//                                         </div>
//                                     </div> */}

//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Role :</label>
//                                         <div class="col-sm-8">
//                                             <select class="form-control">
//                                                 <option value="">Select Role</option>
//                                                 <option value="100001">Parent</option>
//                                                 <option value="100002">Teacher</option>
//                                                 <option value="100003">Finance</option>
//                                             </select>
//                                         </div>
//                                     </div>


//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Pin code :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">City :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">State :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>
//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Country :</label>
//                                         <div class="col-sm-8">
//                                             <input type="text" class="form-control" />
//                                         </div>
//                                     </div>

//                                     <div class="mb-3 row">
//                                         <label class="col-sm-3 col-form-label small">Address :</label>
//                                         <div class="col-sm-8">
//                                             <textarea class="form-control" rows="3"></textarea>
//                                         </div>
//                                     </div>

//                                 </form>
//                             </div>
//                         </div>
//                         <div className="w-100 text-center mt-2">
//                             <div class="text-start">
//                                 <button type="submit" class="btn rounded-2 ms-4" style={{ backgroundColor: ' #170645', color: '#fff', fontSize: '15px', padding: '10px 35px' }}>Submit</button>
//                             </div>
//                         </div>
//                     </div>
//                     {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

//                     </a>
//                     <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
//                         <i class="fas fa-headset"></i>
//                     </button> */}
//                 </div>
//             </div>

//         </div >
//     );
// };

// export default Add_Admin;
