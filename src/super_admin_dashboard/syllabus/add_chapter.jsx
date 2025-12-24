import React, { useEffect, useState, useRef } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Select from 'react-select'
import useFetchData from "../../hooks/useFetchData";
import { getStudentBoardApi, getStudentGradeApi, locality_list } from "../../api_services/apiService";
import { chapterCreate, getAllSubjects } from "../../redux/super_admin/subject_syllabus_Slice";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../layouts/sidebar";
import { chapter_create_Validation_Schema } from "../../utils/super_admin/super_admin_ValidationSchema";


const Add_chapter = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const [selectedSubjects, setSelectedSubjects] = useState([]);
    const { subjects, subjectsLoading, subjectsFilteredError } = useSelector((state) => state.subject)


    const subjectOptions =
        subjects?.length > 0
            ? subjects.map((subject) => ({
                value: subject._id,
                label: `${subject.title}${subject.streamId
                    ? ` (${subject.groupName} / ${subject.streamName})`
                    : ""
                    }`,
            }))
            : [];

    // Handle selection change

    // Handle selection change - sync state and formik
    const handleSubjectChange = (selectedOptions) => {
        // Update state
        setSelectedSubjects(selectedOptions || []);

        // Extract IDs from current selection (or empty array if cleared)
        const subjectIds = selectedOptions ? selectedOptions.map((opt) => opt.value) : [];

        // Update Formik field - replace, don't append
        chapter_formik.setFieldValue("subjectName", subjectIds);

        console.log("Selected subjects:", subjectIds);
    };


    const { data: student_boards } = useFetchData(getStudentBoardApi);
    const { data: grades } = useFetchData(getStudentGradeApi);
    const [locality, setLocality] = useState([])

    const [chapter_cover_image, setChapterCoverImage] = useState("/assets/images/pdf.png");
    const { createChapterLoading, createChapter, createChapterError } = useSelector((state) => state.subject)

    const chapter_formik = useFormik({
        initialValues: {
            subjectName: [],
            chapterNumber: "",
            chapterName: "",
            sub_heading: "",
            // sub_title: "",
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
                // formData.append("sub_title", values.sub_title);
                formData.append("grade", values.grade);
                formData.append("board", values.board);
                formData.append("file", values.file);
                formData.append("question_answerFiles", values.question_answerFiles);
                formData.append("mind_2_matter", values.mind_2_matter_Files);
                formData.append("book_back_files", values.book_back_Files);
                const result = await dispatch(chapterCreate(formData));
                console.log("rsult", result)
                if (chapterCreate.fulfilled.match(result)) {
                    toastSuccess("Chapter Uploaded Successfully!")
                    setSelectedSubjects([]);
                    resetForm({
                        values: {
                            subjectName: [],
                            chapterNumber: "",
                            chapterName: "",
                            sub_heading: "",
                            // sub_title: "",
                            grade: "",
                            board: "",
                            file: null,
                            question_answerFiles: null,
                            mind_2_matter_Files: null,
                            book_back_Files: null,
                        },
                    });
                    clearFile(bookbackFileInputRef, set_book_back_FileName, "book_back_Files")
                    clearFile(mind2matterFileInputRef, set_mind_2_matter_FileName, "mind_2_matter_Files")
                    clearFile(questionFileInputRef, setQuestionFileName, "question_answerFiles")
                    clearFile(chapterFileInputRef, setChapterFileName, "file")

                } else if (chapterCreate.rejected.match(result)) {
                    toastError(result.payload || "Something went wrong")
                }
            } catch (error) {
                console.error("Unexpected Error:", error);
            }
        },
    });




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


    useEffect(() => {
        if (isBoardAndGradeSelected) {
            dispatch(getAllSubjects({
                boardId: chapter_formik.values.board,
                gradeId: chapter_formik.values.grade
            }))
        }
    }, [chapter_formik.values.board, chapter_formik.values.grade])




    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-2">
                            <p className="fw-semibold fs-5">Add Chapter</p>
                            <div className="text-center">
                                <Link to="/superadmin/syllabus_management" className="btn px-3 me-2 py-2" style={{ background: "#170645", color: "#fff", fontSize: "14px" }}>
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i> Back
                                </Link>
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
                                                value={chapter_formik.values.board}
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
                                                value={chapter_formik.values.grade} // Bind to the grade ID value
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


                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Subject Name <span style={{ color: 'red' }}>*</span> :</label>
                                        <div className="col-sm-8">
                                            <Select
                                                id="subjectName"
                                                options={subjectOptions}
                                                value={selectedSubjects}
                                                onChange={handleSubjectChange}
                                                isMulti
                                                placeholder={
                                                    subjectsLoading ? "Loading..." : "Select Subject"
                                                }
                                                isDisabled={!isBoardAndGradeSelected || subjects.length === 0}
                                                classNamePrefix="select"
                                                isClearable={true}  // Enable clear all button
                                                styles={{
                                                    control: (base) => ({
                                                        ...base,
                                                        border: "1px solid #170645",
                                                        borderRadius: "10px",
                                                        fontSize: "15px",
                                                        padding: "2px",
                                                    }),
                                                    placeholder: (base) => ({
                                                        ...base,
                                                        color: "#999",
                                                    }),
                                                }}
                                            />

                                            {chapter_formik.touched.subjectName &&
                                                chapter_formik.errors.subjectName && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.subjectName}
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
                                    {/* <div className="mb-3 row">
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
                                    </div> */}

                                    {/* /chapter file */}
                                    {/* <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Chapter File <span style={{ color: 'red' }}>*</span> :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-0 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "2px" }}></i>
                                                <span className="mb-3">Upload Chapter Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handlefileChange}
                                                    ref={chapterFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(chapterFileInputRef, setChapterFileName, "file")} className="btn btn-sm ms-2 px-3 py-2 text-white fw-light" style={{ fontSize: "14px", backgroundColor: '#D10000' }}>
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
                                    </div> */}

                                    {/* question file */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            <p className="small">Question File <span style={{ color: 'red' }}>*</span> :</p>
                                            <img src={chapter_cover_image} alt="Book Cover" className="image img-fluid" />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i className="fas fa-plus fs-5 rounded-0 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "2px" }}></i>
                                                <span className="mb-3">Upload Question Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handleQuestionFileChange}
                                                    ref={questionFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(questionFileInputRef, setQuestionFileName, "question_answerFiles")} className="btn btn-sm ms-2 px-3 py-2 text-white fw-light" style={{ fontSize: "14px", backgroundColor: '#D10000' }}>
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
                                                <i className="fas fa-plus fs-5 rounded-0 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "2px" }}></i>
                                                <span className="mb-3">Upload mind 2 matter Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handle_mind2matter_FileChange}
                                                    ref={mind2matterFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(mind2matterFileInputRef, set_mind_2_matter_FileName, "mind_2_matter_Files")} className="btn btn-sm ms-2 px-3 py-2 text-white fw-light" style={{ fontSize: "14px", backgroundColor: '#D10000' }}>
                                                Clear
                                            </button>
                                            {mind_2_matter_FileName && <p className="text-muted mt-2">{mind_2_matter_FileName}</p>}
                                            {chapter_formik.touched.mind_2_matter_Files &&
                                                chapter_formik.errors.mind_2_matter_Files && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.mind_2_matter_Files}
                                                    </div>
                                                )}
                                                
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
                                                <i className="fas fa-plus fs-5 rounded-0 me-2" style={{ backgroundColor: "#170645", color: "#fff", padding: "2px" }}></i>
                                                <span className="mb-3">Upload book back Pdf</span>
                                                <input
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handle_book_back_FileChange}
                                                    ref={bookbackFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </label>
                                            <button type="button" onClick={() => clearFile(bookbackFileInputRef, set_book_back_FileName, "book_back_Files")} className="btn btn-sm ms-2 px-3 py-2 text-white fw-light" style={{ fontSize: "14px", backgroundColor: '#D10000' }}>
                                                Clear
                                            </button>
                                            {book_back_FileName && <p className="text-muted mt-2">{book_back_FileName}</p>}
                                            {chapter_formik.touched.book_back_Files &&
                                                chapter_formik.errors.book_back_Files && (
                                                    <div className="invalid-feedback-error">
                                                        {chapter_formik.errors.book_back_Files}
                                                    </div>
                                                )}
                                                
                                       

                                        </div>
                                        {/* error common */}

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
                                        disabled={createChapterLoading}
                                        style={{ backgroundColor: '#170645', color: '#fff', fontSize: '15px', padding: '10px 35px' }}
                                    >
                                        {createChapterLoading ? "Submitting..." : "Add Chapter"}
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

export default Add_chapter;
