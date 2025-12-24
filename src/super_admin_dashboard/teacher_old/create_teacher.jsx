import React, { useEffect, useState, useRef } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import useFetchData from "../../hooks/useFetchData.js";
import { registerTeacher } from "../../redux/super_admin/teacherSlice.js"
import {
    country_list,
    state_list,
    city_list
} from "../../api_services/apiService.js";

import { teacher_registration_Validation_Schema } from "../../utils/super_admin/super_admin_ValidationSchema.js"
import { getStudentGradeApi, getStudentBoardApi } from "../../api_services/apiService.js";
import { chapterCreate, getfilterSubjects } from "../../redux/super_admin/subject_syllabus_Slice";
import Sidebar from "../../layouts/sidebar.jsx";


const Create_Teacher = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [subMenus, setSubMenus] = useState([{ title: "", route: "", icon: "", branches: [] }]);
    const [states, setStates] = useState([]);
    const [city, setCities] = useState([]);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const dispatch = useDispatch();

    const { data: country } = useFetchData(country_list);

    const { data: student_boards } = useFetchData(getStudentBoardApi);
    const { data: grades } = useFetchData(getStudentGradeApi);

    const [subjects, setSubjects] = useState([])

    const fetchAllSubjects = async () => {
        try {
            const response = await dispatch(getfilterSubjects({
                boardId: formik.values.board,
                gradeId: formik.values.grade
            })).unwrap();

            if (response.statusCode === 201) {
                setSubjects(response.data);
            }
            else {
                setSubjects([]);
                toastError("Failed to fetch subjects");
                formik.setFieldValue("subjectName", '');
            }

        } catch (err) {
            console.error("Error fetching subjects:", err);
        } finally {
            // setLoading(false);
        }
    }

    const formik = useFormik({
        initialValues: {
            teacher_name: "",
            gender: "",
            email: "",
            date_of_birth: "",
            date_of_joining: "",
            department: "",
            designation: "",
            address: "",
            phone_number: "",
            // slot_time: "",
            // grade: "",
            // subject: "",
            // board: "",
            // board_name: "",
            // country_id: "101",
            // country_name: "India",
            // state_id: "35",
            // state_name: "Tamil Nadu",
            // city_id: "",
            // city_name: "",           
            // pincode: "",
            // status: "1",
            // profile_image: ""
        },
        validationSchema: teacher_registration_Validation_Schema,
        onSubmit: async (values, { resetForm }) => {

            try {
                const formData = new FormData();
                formData.append("name", values.teacher_name);
                formData.append("gender", values.gender);
                formData.append("date_of_birth", values.date_of_birth);
                formData.append("date_of_joining", values.date_of_joining);
                formData.append("department", values.department);
                formData.append("designation", values.designation);
                formData.append("email", values.email);
                formData.append("phone_number", values.phone_number);
                // formData.append("slot_time", values.slot_time);
                // formData.append("subject", values.subject);
                // formData.append("board", values.board_name);
                // formData.append("class_name", values.grade_name);
                // formData.append("country_id", values.country_id);
                // formData.append("country_name", values.country_name);
                // formData.append("state_id", values.state_id);
                // formData.append("state_name", values.state_name);
                // formData.append("city_id", values.city_id);
                // formData.append("city_name", values.city_name);
                formData.append("address", values.address);
                // formData.append("pincode", values.pincode);
                // formData.append("status", values.status);
                // formData.append("teacher_profile_image", values.profile_image);
                const result = await dispatch(registerTeacher(formData));
                if (result.error) {
                    const errorMessage =
                        result.error?.message || "Failed to update Admin!";
                    toastError(errorMessage);
                    return;
                }

                const { statusCode, message, token } = result.payload;
                if (statusCode === 201) {
                    toastSuccess(message || "Admin registered successfully!");
                    resetForm();
                    // Redirect to dashboard after a delay
                    setTimeout(() => {
                        navigate("/superadmin/teacher");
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


    // State for image preview
    const [preview, setPreview] = useState(null);
    const fileInputRef = useRef(null);

    // Allowed file types
    const allowedTypes = ['image/jpeg', 'image/png', 'image/svg+xml'];

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            // Check if file type is allowed
            if (!allowedTypes.includes(file.type)) {
                formik.setFieldError('profile_image', 'Only JPEG, PNG, and SVG formats are allowed');
                // Clear the file input
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                setPreview(null);
                return;
            }

            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setPreview(previewUrl);

            // Update formik value
            formik.setFieldValue('profile_image', file);
        }
    };

    const handleDeleteImage = () => {
        setPreview(null);
        // Clear the file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        // Clear formik value
        formik.setFieldValue('profile_image', null);
    };


    const isBoardAndGradeSelected = formik.values.board && formik.values.grade;

    // Call API when both board and grade are selected
    useEffect(() => {
        if (isBoardAndGradeSelected) {
            fetchAllSubjects();
        }
    }, [formik.values.board, formik.values.grade]);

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



    // Function to add more submenu fields
    const addSubMenu = () => {
        setSubMenus([...subMenus, { title: "", route: "", icon: "", branches: [] }]);
    };

    // Function to add branch menu inside submenu
    const addBranchMenu = (index) => {
        const updatedSubMenus = [...subMenus];
        const branchCount = updatedSubMenus[index].branches.length + 1;
        updatedSubMenus[index].branches.push({ title: `Branch Menu ${branchCount}`, route: "" });
        setSubMenus(updatedSubMenus);
    };


     const handlePhoneNumberChange = (e) => {
        // Remove all non-numeric characters
        let value = e.target.value.replace(/\D/g, '');

        // Enforce max length of 10 digits
        if (value.length > 10) {
            value = value.slice(0, 10);
        }

        // Only allow if first digit is 6-9 or empty
        if (value === '' || /^[6-9]/.test(value)) {
            formik.setFieldValue('phone_number', value);
        }
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">Create Teacher</p>
                            <div className="text-center">
                                <a
                                    href="/superadmin/teacher"
                                    className="btn px-3 me-2 py-2"
                                    style={{ background: "#170645", color: "#fff", fontSize: "14px" }}
                                >
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                                </a>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-8">
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Name <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                placeholder="Enter Name"
                                                className="form-control"
                                                {...formik.getFieldProps("teacher_name")}
                                                maxLength="50"
                                                onChange={(e) => {
                                                    const onlyLetters = e.target.value.replace(/[^a-zA-Z\s]/g, ""); // Allow only letters and spaces
                                                    formik.setFieldValue("teacher_name", onlyLetters);
                                                }}
                                            />

                                            {formik.touched.teacher_name && formik.errors.teacher_name ? (
                                                <div className="invalid-feedback-error">{formik.errors.teacher_name}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Email <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="email"
                                                placeholder="Enter Email"
                                                className="form-control"
                                                {...formik.getFieldProps("email")}
                                                maxLength={100}
                                                onChange={(e) => {
                                                    const lowerCaseEmail = e.target.value.toLowerCase(); // force lowercase
                                                    formik.setFieldValue("email", lowerCaseEmail);
                                                }}
                                            />
                                            {formik.touched.email && formik.errors.email ? (
                                                <div className="invalid-feedback-error">{formik.errors.email}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Phone Number <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter Phone Number"
                                                {...formik.getFieldProps("phone_number")}
                                                onChange={handlePhoneNumberChange}
                                                maxLength={10}
                                            />
                                            {formik.touched.phone_number && formik.errors.phone_number ? (
                                                <div className="invalid-feedback-error">{formik.errors.phone_number}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Date of Birth<span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="date"
                                                className="form-control"                                                
                                                placeholder="Enter Date of Birth"
                                                {...formik.getFieldProps("date_of_birth")}
                                                
                                            />
                                            {formik.touched.date_of_birth && formik.errors.date_of_birth ? (
                                                <div className="invalid-feedback-error">{formik.errors.date_of_birth}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Date of Joining<span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="date"
                                                className="form-control"
                                                placeholder="Enter Date of Joining"
                                                {...formik.getFieldProps("date_of_joining")}
                                            />
                                            {formik.touched.date_of_joining && formik.errors.date_of_joining ? (
                                                <div className="invalid-feedback-error">{formik.errors.date_of_joining}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Designation<span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                className="form-control"
                                                maxLength="200"
                                                placeholder="Enter the designation"
                                                {...formik.getFieldProps("designation")}
                                                onInput={(e) => {
                                                    // Allow only letters, numbers, space, hyphen
                                                    e.target.value = e.target.value.replace(/[^a-zA-Z0-9\s-]/g, '');
                                                    setDesignation(e.target.value);
                                                }}
                                            />
                                            {formik.touched.designation && formik.errors.designation ? (
                                                <div className="invalid-feedback-error">{formik.errors.designation}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Department<span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                className="form-control"
                                                maxLength={200}
                                                placeholder="Enter the department"
                                                {...formik.getFieldProps("department")}
                                                onInput={(e) => {
                                                    // Allow only letters, numbers, space, hyphen
                                                    e.target.value = e.target.value.replace(/[^a-zA-Z0-9\s-]/g, '');
                                                    setDepartment(e.target.value);
                                                }}
                                            />
                                            {formik.touched.department && formik.errors.department ? (
                                                <div className="invalid-feedback-error">{formik.errors.department}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Gender <span style={{ color: 'red' }}>*</span>:</label>
                                        <div className="col-sm-8">
                                            <div className="d-flex align-items-center">
                                                <div className="form-check me-3">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="gender"
                                                        id="male"
                                                        value="male"
                                                        onChange={() => formik.setFieldValue("gender", "male")}
                                                        checked={formik.values.gender === "male"}
                                                    />
                                                    <label className="form-check-label" htmlFor="male">Male</label>
                                                </div>
                                                <div className="form-check me-3">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="gender"
                                                        id="female"
                                                        value="female"
                                                        onChange={() => formik.setFieldValue("gender", "female")}
                                                        checked={formik.values.gender === "female"}
                                                    />
                                                    <label className="form-check-label" htmlFor="female">Female</label>
                                                </div>
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="gender"
                                                        id="other"
                                                        value="other"
                                                        onChange={() => formik.setFieldValue("gender", "other")}
                                                        checked={formik.values.gender === "other"}
                                                    />
                                                    <label className="form-check-label" htmlFor="other">Other</label>
                                                </div>
                                            </div>
                                            {formik.touched.gender && formik.errors.gender && (
                                                <div className="invalid-feedback-error mt-1">
                                                    {formik.errors.gender}
                                                </div>
                                            )}
                                        </div>
                                    </div>



                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Subject:</label>
                                        <div className="col-sm-8">
                                            <select className="form-select" 
                                            {...formik.getFieldProps("subject")}
                                             value={formik.values.subject || ""}>
                                                <option value="">Select a subject</option>
                                                <option value="tamil">Tamil</option>
                                                <option value="english">English</option>
                                                <option value="maths">Maths</option>
                                            </select>
                                        </div>
                                    </div> */}





                                    {/* board */}
                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Board <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                id="board"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...formik.getFieldProps("board")}
                                                value={formik.values.student_board_id}
                                                onChange={(e) => {
                                                    const selectedStudentBoardId = e.target.value; // Board ID  
                                                    const selected_boards = student_boards.find((sb) => sb._id === selectedStudentBoardId);
                                                    formik.setFieldValue(
                                                        "board",
                                                        selectedStudentBoardId
                                                    );
                                                    formik.setFieldValue(
                                                        "board_name",
                                                        selected_boards.board_name
                                                    ); // Set Board ID


                                                }}
                                            >
                                                <option value="" disabled selected>Select Board</option>
                                                {Array.isArray(student_boards) &&
                                                    student_boards.length > 0 ? (
                                                    student_boards.map((sb) => (
                                                        <option key={sb._id} value={sb._id}>
                                                            {sb.board_name}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>
                                                        No Student Boards available
                                                    </option>
                                                )}

                                            </select>
                                            {formik.touched.board &&
                                                formik.errors.board && (
                                                    <div className="invalid-feedback-error">
                                                        {formik.errors.board}
                                                    </div>
                                                )}
                                        </div>
                                    </div> */}

                                    {/* grade */}
                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Grade <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select
                                                id="grade"
                                                className="form-select"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...formik.getFieldProps("grade")}
                                                value={formik.values.student_grade_id} // Bind to the grade ID value
                                                onChange={(e) => {
                                                    const selectedGradeId = e.target.value; // Get the selected grade ID
                                                    const selected_grades_details = grades.find(g => g._id === selectedGradeId);                                                    
                                                    formik.setFieldValue(
                                                        "grade",
                                                        selectedGradeId
                                                    ); // Set the grade ID                                                      
                                                    formik.setFieldValue(
                                                        "grade_name",
                                                        selected_grades_details.grade_name
                                                    ); // Set the grade ID                                                      
                                                }}
                                                disabled={!formik.values.board}

                                            >
                                                <option value="" disabled selected>
                                                    Select Student Grade
                                                </option>
                                                {grades?.length > 0 ? (
                                                    grades.map((grade) => (
                                                        <option key={grade._id} value={grade._id}>
                                                            {grade.grade_name}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>
                                                        No grades available
                                                    </option>
                                                )}
                                            </select>
                                            {formik.touched.grade &&
                                                formik.errors.grade && (
                                                    <div className="invalid-feedback-error">
                                                        {formik.errors.grade}
                                                    </div>
                                                )}
                                        </div>
                                    </div> */}







                                    {/* Subject Selection Dropdown */}
                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Subject Name <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                id="subject"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...formik.getFieldProps("subject")}
                                                onChange={(e) => {
                                                    const selectedSubjectName = e.target.value; // Get the selected grade ID
                                                    formik.setFieldValue(
                                                        "subject",
                                                        selectedSubjectName
                                                    ); // Set the grade ID                                                      
                                                }}
                                                disabled={!isBoardAndGradeSelected || subjects.length === 0}
                                            >
                                                <option value="" disabled selected>Select Subject</option>
                                                {subjects.length > 0 ? (
                                                    subjects.map((subject) => (
                                                        <option key={subject._id} value={subject.title}>
                                                            {subject.title}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>No subjects available</option>
                                                )}
                                            </select>
                                            {formik.touched.subject && formik.errors.subject && (
                                                <div className="invalid-feedback-error">
                                                    {formik.errors.subject}
                                                </div>
                                            )}
                                        </div>
                                    </div> */}

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Slot Time <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                {...formik.getFieldProps("slot_time")}
                                                value={formik.values.slot_time || ""}>
                                                <option value="">Select a slot time</option>
                                                <option value="08:00 AM - 01:30 PM">08:00 AM - 01:30 PM</option>
                                                <option value="01:30 PM - 09:30 PM">01:30 PM - 09:30 PM</option>
                                            </select>
                                             {formik.touched.slot_time && formik.errors.slot_time && (
                                            <div className="invalid-feedback-error">
                                                {formik.errors.slot_time}
                                            </div>
                                        )}
                                        </div>
                                    </div> */}

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Country <span style={{ color: 'red' }}>*</span> :</label>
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
                                    </div> */}

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">State <span style={{ color: 'red' }}>*</span> :</label>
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
                                    </div> */}

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">City <span style={{ color: 'red' }}>*</span> :</label>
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
                                            {formik.touched.city_name && formik.errors.city_name && (
                                            <div className="invalid-feedback-error">
                                                {formik.errors.city_name}
                                            </div>
                                        )}
                                        </div>
                                        
                                    </div> */}

                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Address <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <textarea
                                                maxLength={100}
                                                className="form-control"
                                                placeholder="Enter Address"
                                                {...formik.getFieldProps("address")}
                                                rows="3"
                                            ></textarea>
                                            <p className="text-muted small my-2">
                                            {100 - formik.values.address.length} characters remaining
                                            </p>
                                            {formik.touched.address && formik.errors.address ? (
                                                <div className="invalid-feedback-error">{formik.errors.address}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Pincode <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input
                                                type="text"
                                                placeholder="Enter Pincode"
                                                className="form-control"
                                                maxLength="6"
                                                {...formik.getFieldProps("pincode")}
                                                onInput={(e) => {
                                                    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                                                }}
                                            />
                                            {formik.touched.pincode && formik.errors.pincode ? (
                                                <div className="invalid-feedback-error">{formik.errors.pincode}</div>
                                            ) : null}
                                        </div>
                                    </div> */}

                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            Profile Image <span style={{ color: 'red' }}>*</span> :
                                        </label>
                                        <div className="col-sm-8">
                                            <input
                                                type="file"
                                                className="form-control"
                                                accept="image/jpeg,image/png,image/svg+xml"
                                                onChange={handleImageChange}
                                                ref={fileInputRef}
                                            />
                                            
                                            {formik.touched.profile_image && formik.errors.profile_image && (
                                                <div className="invalid-feedback-error">
                                                    {formik.errors.profile_image}
                                                </div>
                                            )}
                                            
                                         
                                            {preview && (
                                                <div className="mt-2 position-relative">
                                                    <img 
                                                        src={preview} 
                                                        alt="Profile Preview" 
                                                        className="img-thumbnail" 
                                                        style={{ maxHeight: '150px' }} 
                                                    />
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger position-absolute"
                                                        style={{ top: '5px', right: '5px' }}
                                                        onClick={handleDeleteImage}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </div>
                                            )}
                                            
                                            <small className="form-text text-muted">
                                                Accepted formats: JPEG, PNG, SVG
                                            </small>
                                        </div>
                                     </div> */}



                                    <div className="text-start mt-4">
                                        <button
                                            type="submit"
                                            className="btn px-4"
                                            style={{
                                                background: "#170645",
                                                color: "#fff",
                                                fontSize: "14px",
                                            }}
                                        >Submit</button>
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

export default Create_Teacher;
