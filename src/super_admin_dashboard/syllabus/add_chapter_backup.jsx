import React, { useEffect, useState, useRef } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { getStudentGradeApi, getStudentBoardApi } from "../../api_services/apiService.js";
// Api call
import useFetchData from "../../hooks/useFetchData.js";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { chapterCreate, getfilterSubjects } from "../../redux/super_admin/subject_syllabus_Slice.js";
import { chapter_create_Validation_Schema } from "../../utils/super_admin/super_admin_ValidationSchema.js";
import { toastSuccess, toastError } from "../../utils/toastUtils.js";
import { useNavigate } from "react-router-dom";
import { country_list, state_list, city_list, locality_list, school_filter } from "../../api_services/apiService.js";
import { schoolcreate } from "../../redux/student/studentSlice.js";
import { add_school_validation_Schema } from "../../utils/validationSchemas.js";
import Sidebar from "../../layouts/sidebar.jsx";



const Add_Syllabus = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading } = useSelector((state) => state.subject);
    const [isToggled, setIsToggled] = useState(false);
    const [subjects, setSubjects] = useState([])
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    // subject
    const { data: student_boards } = useFetchData(getStudentBoardApi);
    const { data: grades } = useFetchData(getStudentGradeApi);

    const fieldStyle = {
        border: "1px solid #3c3c84",
        borderRadius: "6px",
        padding: "8px",
        fontSize: "14px",
    };


    // fetchAllSubjects()
    const [chapter_cover_image, setChapterCoverImage] = useState("/assets/images/pdf.png");

    const [countries, setCountries] = useState([]);
    const [localities, setLocality] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [school, setSchool] = useState([]);


    // Handle dropdown selections with name update
    const handleCountryChange = (e) => {
        const countryId = e.target.value;
        const country = countries.find(c => c.id === parseInt(countryId));
        chapter_formik.setFieldValue('country_id', countryId);
        chapter_formik.setFieldValue('country_name', country ? country.name : '');
    };

    const handleStateChange = (e) => {
        const stateId = e.target.value;
        const state = states.find(s => s.id === parseInt(stateId));
        chapter_formik.setFieldValue('state_id', stateId);
        chapter_formik.setFieldValue('state_name', state ? state.name : '');
    };

    const handleCityChange = async (e) => {
        const cityId = e.target.value;
        const city = cities.find(c => c._id === cityId);
        chapter_formik.setFieldValue('city_id', cityId);
        chapter_formik.setFieldValue('city_name', city ? city.name : '');
        chapter_formik.setFieldValue('`city_name`', city ? city.name : '');
        const cities_data = cities.find((c) => c._id === cityId);
        const selectedCountryId = chapter_formik.values.country_id;
        const selectedStateId = chapter_formik.values.state_id;
        const selectedCityID = cities_data.id;
        const selected_board_name = chapter_formik.values.board_name;
        setSchool([]); // Clear school list
        chapter_formik.setFieldValue("school_id", ""); // Reset school_id field
        chapter_formik.setFieldValue("school_name", ""); // Reset school_name field
        try {
            // Call the API to get the school data
            await fetchSchools(
                selectedCountryId,
                selectedStateId,
                selectedCityID,
                selected_board_name
            );
        } catch (error) {
            console.error("Error fetching school data:", error);
        }
    };

    const handleLocalityChange = async (e) => {
        const localityId = e.target.value;
        const locality = localities.find(l => l._id === localityId);
        chapter_formik.setFieldValue('locality', localityId);
        chapter_formik.setFieldValue('locality_name', locality ? locality.locality_name : '');
        // Fetch country and state ids from Formik
        const selectedCountryId = chapter_formik.values.country_id;
        const selectedStateId = chapter_formik.values.state_id;
        const selectedCityID = chapter_formik.values.city_id;
        const selectedLocality = chapter_formik.values.locality;
        try {
            // Call the API to get the school data
            await fetchSchools(
                selectedCountryId,
                selectedStateId,
                selectedCityID,
                selectedLocality,
            );
        } catch (error) {
            console.error("Error fetching school data:", error);
        }
    };

    const chapter_formik = useFormik({
        initialValues: {
            subjectName: "",
            chapterNumber: "",
            chapterName: "",
            sub_heading: "",
            sub_title: "",
            grade: "",
            board: "",
            board_name: "",
            file: "",
            question_answerFiles: "",
            mind_2_matter_Files: "",
            book_back_Files: "",
            country_id: "101",
            country_name: "India",
            state_id: "35",
            state_name: "Tamilnadu",
            city_id: "",
            city_name: "",
            school_id: "",
            school_name: "",
        },
        validationSchema: chapter_create_Validation_Schema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const formData = new FormData();
                formData.append("subjectName", values.subjectName);
                formData.append("chapterNumber", values.chapterNumber);
                formData.append("chapterName", values.chapterName);
                formData.append("sub_heading", values.sub_heading);
                formData.append("sub_title", values.sub_title);
                formData.append("grade", values.grade);
                formData.append("board", values.board);
                formData.append("country_id", values.school_id);
                formData.append("country_name", values.school_name);
                formData.append("state_id", values.school_id);
                formData.append("state_name", values.school_name);
                formData.append("school_id", values.school_id);
                formData.append("school_name", values.school_name);
                formData.append("school_id", values.school_id);
                formData.append("school_name", values.school_name);
                formData.append("file", values.file);
                formData.append("question_answerFiles", values.question_answerFiles);
                formData.append("mind_2_matter", values.mind_2_matter_Files);
                formData.append("book_back_files", values.book_back_Files);
                const result = await dispatch(chapterCreate(formData));
                if (chapterCreate.fulfilled.match(result)) {
                    const { statusCode, message, token, student } = result.payload;
                    if (statusCode === 201) {
                        toastSuccess(message);
                        // resetForm();
                        // Redirect to dashboard after a delay
                        setTimeout(() => {
                            navigate("/superadmin/syllabus_management");
                            dispatch(setLoading(false));
                        }, 2000); // 2-second delay for the toast to display
                    } else if (statusCode === 400) {
                        toastError(message || "Something went wrong. Please try again.");
                    } else if (statusCode === 500) {
                        toastError(message || "Something went wrong. Please try again.");
                    } else {
                        toastError(message || "Something went wrong. Please try again.");
                    }
                } else if (chapterCreate.rejected.match(result)) {
                    const { statusCode, message } = result.payload;
                    if (statusCode && statusCode !== 201) {
                        toastError(message || "Something went wrong. Please try again.");
                    }
                }
            } catch (error) {
                console.error("Unexpected Error:", error);
                //toastError('Something went wrong. Please try again.');
            }
        },
    });

    useEffect(() => {
        const fetchValues = async () => {
            try {
                const country = await country_list({ country_id: 101 });
                setCountries(country.data);
            } catch (error) {
                console.error("Error fetching country:", error);
            }
        };

        fetchValues();
    }, []);

    useEffect(() => {
        const fetchValues = async () => {
            try {
                const state = await state_list({ country_id: 101 });
                setStates(state.data);
            } catch (error) {
                console.error("Error fetching state:", error);
            }
        };

        fetchValues();
    }, []);

    useEffect(() => {
        const fetchValues = async () => {
            try {
                const state = await city_list({ state_id: 35 });
                setCities(state.data);
            } catch (error) {
                console.error("Error fetching city:", error);
            }
        };

        fetchValues();
    }, []);

    // Define once at the component level
    const fetchLocalities = async (cityId) => {
        try {
            const locality = await locality_list({ city_id: cityId });
            setLocality(locality.data);
        } catch (error) {
            console.error("Error fetching localities:", error);
        }
    };

    // Call in useEffect for automatic changes
    useEffect(() => {
        if (chapter_formik.values.city_id) {
            fetchLocalities(chapter_formik.values.city_id);
        }
    }, [chapter_formik.values.city_id]);

    // Function to check if both board and grade are selected
    const isBoardAndGradeSelected = chapter_formik.values.board && chapter_formik.values.grade;


    // Call API when both board and grade are selected
    useEffect(() => {
        if (isBoardAndGradeSelected) {
            fetchAllSubjects();
        }
    }, [chapter_formik.values.board, chapter_formik.values.grade]);

    const fetchAllSubjects = async () => {
        try {
            const response = await dispatch(getfilterSubjects({
                boardId: chapter_formik.values.board,
                gradeId: chapter_formik.values.grade
            })).unwrap();

            if (response.statusCode === 201) {
                setSubjects(response.data);
            }
            else {
                setSubjects([]);
                toastError("Failed to fetch subjects");
                chapter_formik.setFieldValue("subjectName", '');
            }

        } catch (err) {
            console.error("Error fetching subjects:", err);
        } finally {
            // setLoading(false);
        }
    }

    const chapterFileInputRef = useRef(null);
    const questionFileInputRef = useRef(null);
    const mind2matterFileInputRef = useRef(null);
    const bookbackFileInputRef = useRef(null);

    const [chapterFileName, setChapterFileName] = useState("");
    const [questionFileName, setQuestionFileName] = useState("");
    const [mind_2_matter_FileName, set_mind_2_matter_FileName] = useState("");
    const [book_back_FileName, set_book_back_FileName] = useState("");

    const clearFile = (inputRef, setFileName, fieldName) => {
        if (inputRef.current) {
            inputRef.current.value = "";
            setFileName("");
            chapter_formik.setFieldValue(fieldName, null);
        }
    };

    // handlefileChange
    const handlefileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                toastError("Only PDF files are allowed!");
                return;
            }
            chapter_formik.setFieldValue("file", file);
            setChapterFileName(file.name);
        }
    };
    // question_answerFiles
    const handleQuestionFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                toastError("Only PDF files are allowed!");
                return;
            }
            chapter_formik.setFieldValue("question_answerFiles", file);
            setQuestionFileName(file.name);
        }
    };

    // mind 2 matter files
    const handle_mind2matter_FileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                toastError("Only PDF files are allowed!");
                return;
            }
            chapter_formik.setFieldValue("mind_2_matter_Files", file);
            set_mind_2_matter_FileName(file.name);
        }
    }

    // book back files
    const handle_book_back_FileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            if (file.type !== "application/pdf") {
                toastError("Only PDF files are allowed!");
                return;
            }
            chapter_formik.setFieldValue("book_back_Files", file);
            set_book_back_FileName(file.name);
        }
    }

    const fetchSchools = async (countryId, stateId, cityId, board) => {
        try {

            const response = await school_filter({
                country_id: countryId,
                state_id: stateId,
                city_id: cityId,
                board: board
            });

            if (response) {
                if (response.statusCode == 201) {
                    setSchool(response.schools); // Store school data in state
                } else {
                    setSchool([]); // Clear school list
                    chapter_formik.setFieldValue("school_id", ""); // Reset school_id field
                    chapter_formik.setFieldValue("school_name", ""); // Reset school_name field
                }
            } else {
                setSchool([]); // Ensure schools array is empty if no response data
                chapter_formik.setFieldValue("school_id", "");
                chapter_formik.setFieldValue("school_name", "");
            }
        } catch (error) {
            console.error("Error fetching school data:", error);
        }
    };



    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-2">
                            <p className="fw-semibold fs-5">Add Chapter1</p>
                            <div className="text-center">
                                <a href="/superadmin/syllabus_management" className="btn px-3 me-2 py-2" style={{ background: "#170645", color: "#fff", fontSize: "14px" }}>
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i> Back
                                </a>
                            </div>
                        </div>
                        <form className="px-0 py-2" onSubmit={chapter_formik.handleSubmit}>
                            <div className="row">
                                <div className="col-7">
                                    {/* board */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Board <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                id="studentBoarded"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...chapter_formik.getFieldProps("board")}
                                                value={chapter_formik.values.student_board_id}
                                                onChange={(e) => {
                                                    const selectedStudentBoardId = e.target.value; // Board ID  
                                                    const selected_boards = student_boards.find((sb) => sb._id === selectedStudentBoardId);
                                                    chapter_formik.setFieldValue(
                                                        "board",
                                                        selectedStudentBoardId
                                                    );
                                                    chapter_formik.setFieldValue(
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
                                            {chapter_formik.touched.board &&
                                                chapter_formik.errors.board && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.board}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* grade */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Grade <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select
                                                id="studentGrade"
                                                className="form-select"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...chapter_formik.getFieldProps("grade")}
                                                value={chapter_formik.values.student_grade_id} // Bind to the grade ID value
                                                onChange={(e) => {
                                                    const selectedGradeId = e.target.value; // Get the selected grade ID
                                                    chapter_formik.setFieldValue(
                                                        "grade",
                                                        selectedGradeId
                                                    ); // Set the grade ID                                                      
                                                }}
                                                disabled={!chapter_formik.values.board}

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
                                            {chapter_formik.touched.grade &&
                                                chapter_formik.errors.grade && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.grade}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* subject name */}
                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Subject Name :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="subjectName"
                                                placeholder="Enter Subject Name"
                                                {...chapter_formik.getFieldProps("subjectName")} />

                                            {chapter_formik.touched.subjectName &&
                                                chapter_formik.errors.subjectName && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.subjectName}
                                                    </div>
                                                )}
                                        </div>
                                    </div> */}

                                    {/* Subject Selection Dropdown */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Subject Name <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                id="subjectName"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...chapter_formik.getFieldProps("subjectName")}
                                                onChange={(e) => {
                                                    const selectedSubjectName = e.target.value; // Get the selected grade ID
                                                    chapter_formik.setFieldValue(
                                                        "subjectName",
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
                                            {chapter_formik.touched.subjectName && chapter_formik.errors.subjectName && (
                                                <div className="invalid-feedback-error">
                                                    {chapter_formik.errors.subjectName}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Country */}
                                    <div className="row mb-3">

                                        <label className="col-sm-3 col-form-label small">Country <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select
                                                className={`form-select ${chapter_formik.touched.country_id && chapter_formik.errors.country_id ? 'is-invalid' : ''}`}
                                                style={fieldStyle}
                                                name="country_id"
                                                value={chapter_formik.values.country_id}
                                                onChange={handleCountryChange}
                                                onBlur={chapter_formik.handleBlur}
                                                disabled={true}
                                            >
                                                <option value="101">India</option>
                                            </select>
                                            {chapter_formik.touched.country_id && chapter_formik.errors.country_id && (
                                                <div className="invalid-feedback">{chapter_formik.errors.country_id}</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* State */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">State <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select
                                                className={`form-select ${chapter_formik.touched.state_id && chapter_formik.errors.state_id ? 'is-invalid' : ''}`}
                                                style={fieldStyle}
                                                name="state_id"
                                                value={chapter_formik.values.state_id}
                                                onChange={handleStateChange}
                                                onBlur={chapter_formik.handleBlur}
                                                disabled={chapter_formik.values.country_id}
                                            >
                                                <option value="">Select State</option>
                                                {states.map(state => (
                                                    <option key={state.id} value={state.id}>{state.name}</option>
                                                ))}
                                            </select>
                                            {chapter_formik.touched.state_id && chapter_formik.errors.state_id && (
                                                <div className="invalid-feedback">{chapter_formik.errors.state_id}</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* City */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">City <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <select
                                                className={`form-select ${chapter_formik.touched.city_id && chapter_formik.errors.city_id ? 'is-invalid' : ''}`}
                                                style={fieldStyle}
                                                name="city_id"
                                                value={chapter_formik.values.city_id}
                                                onChange={handleCityChange}
                                                onBlur={chapter_formik.handleBlur}
                                                disabled={!chapter_formik.values.state_id || !chapter_formik.values.grade || !chapter_formik.values.board}
                                            >
                                                <option value="">Select City</option>
                                                {cities.map(city => (
                                                    <option key={city._id} value={city._id}>{city.name}</option>
                                                ))}
                                            </select>
                                            {chapter_formik.touched.city_id && chapter_formik.errors.city_id && (
                                                <div className="invalid-feedback">{chapter_formik.errors.city_id}</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Locality */}
                                    {/* <div className="row mb-3">                                       
                                        <label className="col-sm-3 col-form-label small">Locality</label>                                       
                                        <div className="col-sm-8">
                                            <select
                                                className={`form-select ${chapter_formik.touched.locality && chapter_formik.errors.locality ? 'is-invalid' : ''}`}
                                                style={fieldStyle}
                                                name="locality"
                                                value={chapter_formik.values.locality}
                                                onChange={handleLocalityChange}
                                                onBlur={chapter_formik.handleBlur}
                                                disabled={!chapter_formik.values.city_id}

                                                
                                            >
                                                <option value="">Select Locality</option>
                                                {localities.map(locality => (
                                                    <option key={locality._id} value={locality._id}>{locality.locality_name}</option>
                                                ))}




                                                
                                            </select>
                                            {chapter_formik.touched.locality && chapter_formik.errors.locality ? (
                                                <div className="invalid-feedback">{chapter_formik.errors.locality}</div>
                                            ) : chapter_formik.touched.locality_name && chapter_formik.errors.locality_name ? (
                                                <div className="invalid-feedback">{chapter_formik.errors.locality_name}</div>
                                            ) : null}
                                        </div>
                                    </div> */}

                                    {/* school */}
                                    <div className="row mb-3">
                                        <label
                                            className="col-sm-3 col-form-label small">
                                            School Name <span style={{ color: 'red' }}>*</span> :
                                        </label>

                                        <div className="col-sm-8">
                                            <select
                                                id="school_name"
                                                className="form-select"
                                                style={fieldStyle}
                                                {...chapter_formik.getFieldProps("school_name")}
                                                value={chapter_formik.values.school_id}
                                                disabled={!chapter_formik.values.grade || !chapter_formik.values.board || !chapter_formik.values.city_id} // Disable until city is selected
                                                onChange={(e) => {
                                                    const selectedValue = e.target.value;
                                                    chapter_formik.setFieldValue("school_id", selectedValue);
                                                    chapter_formik.setFieldValue(
                                                        "school_name",
                                                        e.target.options[e.target.selectedIndex].text
                                                    );
                                                }}
                                            >
                                                <option value="" disabled selected>
                                                    Select School Name
                                                </option>
                                                {Array.isArray(school) && school.length > 0 ? (
                                                    school.map((s) => (
                                                        <option key={s._id} value={s._id}>
                                                            {s.school_name}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>
                                                        No Schools available
                                                    </option>
                                                )}
                                            </select>
                                            {chapter_formik.touched.school_name &&
                                                chapter_formik.errors.school_name && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.school_name}
                                                    </div>
                                                )}
                                        </div>


                                    </div>

                                    {/* chapter Number */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Chapter Number <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="chapterNumber"
                                                placeholder="Enter Chapter Number"
                                                {...chapter_formik.getFieldProps("chapterNumber")} />

                                            {chapter_formik.touched.chapterNumber &&
                                                chapter_formik.errors.chapterNumber && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.chapterNumber}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* chapter Name */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Chapter Name <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="chapterName"
                                                placeholder="Enter Chapter Name"
                                                {...chapter_formik.getFieldProps("chapterName")} />

                                            {chapter_formik.touched.chapterName &&
                                                chapter_formik.errors.chapterName && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.chapterName}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* Sub Heading */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Sub Heading <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="sub_heading"
                                                placeholder="Enter Sub Heading"
                                                {...chapter_formik.getFieldProps("sub_heading")} />

                                            {chapter_formik.touched.sub_heading &&
                                                chapter_formik.errors.sub_heading && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.sub_heading}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* Sub title */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Sub Title <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="sub_title"
                                                placeholder="Enter Subject Title"
                                                {...chapter_formik.getFieldProps("sub_title")} />

                                            {chapter_formik.touched.sub_title &&
                                                chapter_formik.errors.sub_title && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.sub_title}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* /chapter file */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Chapter File <span style={{ color: 'red' }}>*</span> :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "5px" }}></i>
                                                <span className="mb-3">Upload Chapter Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handlefileChange}
                                                    ref={chapterFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(chapterFileInputRef, setChapterFileName, "file")} className="btn btn-danger btn-sm ms-2">
                                                Clear
                                            </button>
                                            {chapterFileName && <p className="text-muted mt-2">{chapterFileName}</p>}
                                            {chapter_formik.touched.file &&
                                                chapter_formik.errors.file && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.file}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                    {/* question file */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Question File <span style={{ color: 'red' }}>*</span> :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "5px" }}></i>
                                                <span className="mb-3">Upload Question Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handleQuestionFileChange}
                                                    ref={questionFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(questionFileInputRef, setQuestionFileName, "question_answerFiles")} className="btn btn-danger btn-sm ms-2">
                                                Clear
                                            </button>
                                            {questionFileName && <p className="text-muted mt-2">{questionFileName}</p>}
                                            {chapter_formik.touched.question_answerFiles &&
                                                chapter_formik.errors.question_answerFiles && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.question_answerFiles}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                    {/* mind 2 matter file */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Mind 2 Matter :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "5px" }}></i>
                                                <span className="mb-3">Upload mind 2 matter Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handle_mind2matter_FileChange}
                                                    ref={mind2matterFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(mind2matterFileInputRef, set_mind_2_matter_FileName, "mind_2_matter_Files")} className="btn btn-danger btn-sm ms-2">
                                                Clear
                                            </button>
                                            {mind_2_matter_FileName && <p className="text-muted mt-2">{mind_2_matter_FileName}</p>}
                                            {/* {chapter_formik.touched.question_answerFiles &&
                                                    chapter_formik.errors.question_answerFiles && (
                                                        <div className="invalid-feedback-error">
                                                            {chapter_formik.errors.question_answerFiles}
                                                        </div>
                                            )} */}
                                        </div>
                                    </div>

                                    {/* book back file */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Book back :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "5px" }}></i>
                                                <span className="mb-3">Upload book back Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handle_book_back_FileChange}
                                                    ref={bookbackFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(bookbackFileInputRef, set_book_back_FileName, "book_back_Files")} className="btn btn-danger btn-sm ms-2">
                                                Clear
                                            </button>
                                            {book_back_FileName && <p className="text-muted mt-2">{book_back_FileName}</p>}
                                            {/* {chapter_formik.touched.question_answerFiles &&
                                                    chapter_formik.errors.question_answerFiles && (
                                                        <div className="invalid-feedback-error">
                                                            {chapter_formik.errors.question_answerFiles}
                                                        </div>
                                            )} */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* End Lessons Upload Section */}
                            <div className="d-flex w-75 text-center justify-content-center mt-5">
                                <div className="text-start">
                                    {/* <button type="submit" className="btn rounded-2 ms-4" style={{ backgroundColor: '#170645', color: '#fff', fontSize   : '15px', padding: '10px 35px' }}>Submit</button> */}
                                    <button
                                        type="submit"
                                        className="btn rounded-2 ms-4"
                                        disabled={loading}
                                        style={{ backgroundColor: '#170645', color: '#fff', fontSize: '15px', padding: '10px 35px' }}
                                    >
                                        {loading ? "Submitting..." : "Add Chapter"}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Add_Syllabus;
