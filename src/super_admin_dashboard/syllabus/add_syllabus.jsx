import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import useFetchData from "../../hooks/useFetchData";
import { get_group, get_stream, getStudentBoardApi, getStudentGradeApi } from "../../api_services/apiService";
import { subjectCreate } from "../../redux/super_admin/subject_syllabus_Slice";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import { useFormik } from "formik";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../layouts/sidebar";
import { subject_create_Validation_Schema } from "../../utils/validationSchemas";


const Add_Syllabus = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isToggled, setIsToggled] = useState(false);
    const [lessons, setLessons] = useState([{ title: "", file: "" }]);

    const [stream, setStream] = useState([])
    const [group, setGroup] = useState([])
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const [showStream, setShowStream] = useState(false)

    const addLesson = () => {
        setLessons([...lessons, { title: "", file: "" }]);
    };

    // subject
    const { data: student_boards } = useFetchData(getStudentBoardApi);
    const { data: grades } = useFetchData(getStudentGradeApi);
    const [subject_cover_image, setSubjectCoverImage] = useState("/assets/images/book_cover_image.jpg");
    const {  createSubjectLoading } = useSelector((state) => state.subject)

    const subject_formik = useFormik({
        initialValues: {
            fileUploadImg: "",
            title: "",
            studentBoarded: "",
            studentGrade: "",
            streamId : "",
            groupId : ""
        },
        validationSchema: subject_create_Validation_Schema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const formData = new FormData();
                formData.append("fileUploadImg", values.fileUploadImg);
                formData.append("title", values.title);
                formData.append("studentBoarded", values.studentBoarded);
                formData.append("studentGrade", values.studentGrade);
                formData.append("streamId", values.streamId)
                formData.append("groupId", values.groupId)
                const result = await dispatch(subjectCreate(formData));
                console.log("result", result)
                if (subjectCreate.fulfilled.match(result)) {
                        toastSuccess("Subject uploaded successfully!");
                        setSubjectCoverImage("/assets/images/book_cover_image.jpg")
                        resetForm();
                } else if (subjectCreate.rejected.match(result)) {
                   toastError(result.payload || "Somethign went wrong")
                }
            } catch (error) {
                console.error("Unexpected Error:", error);
                toastError(error || 'Something went wrong. Please try again.');
            }
        },
    });

  
    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setSubjectCoverImage(imageUrl);
            subject_formik.setFieldValue("fileUploadImg", file);
        }
    };

   useEffect(() => {
  if (!subject_formik.values.studentGrade || !grades) return;

  const isHigherSecondary = grades.some(grade => 
    grade._id === subject_formik.values.studentGrade &&
    (grade.grade_name === "11th standard" || grade.grade_name === "12th standard")
  );

  setShowStream(isHigherSecondary);
}, [subject_formik.values.studentGrade, grades]);


    
  useEffect(() => {
    if (!subject_formik.values.studentGrade) return
    const getStream = async () => {
      const response = await get_stream()
      setStream(response.data || [])
    }
    getStream()


  }, [subject_formik.values.studentGrade])

  useEffect(() => {
    if (!subject_formik.values.streamId) return
    const getGroup = async () => {
      const response = await get_group({ stream_id: subject_formik.values.streamId })
      setGroup(response.data || [])
    }
    getGroup()

  }, [subject_formik.values.streamId])

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-2">
                            <p className="fw-semibold fs-5">Add Subject</p>
                            <div className="text-center">
                                <Link to="/superadmin/syllabus_management" className="btn px-3 me-2 py-2" style={{ background: "#170645", color: "#fff", fontSize: "14px" }}>
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i> Back
                                </Link>
                            </div>
                        </div>
                        <form className="px-0 py-2" onSubmit={subject_formik.handleSubmit}>
                            <div className="row">
                                <div className="col-7">
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">
                                            {/* <p className="small">Book Cover Image <span style={{ color: 'red' }}>*</span> :</p> */}
                                             <label className="col-form-label small">Book Cover <span style={{ color: 'red' }}> *</span> :</label>
                                            <img
                                                src={subject_cover_image}
                                                alt="Book Cover"
                                                className="image img-fluid"
                                                style={{ width: '100%', height: '190px' }}

                                            />
                                        </label>
                                        <div className="col-sm-8 align-content-center">
                                            {/* <a className="text-dark col-9" style={{ cursor: 'pointer' }}>
                                                    <i className="fas fa-plus fs-5 rounded-1 me-2" style={{ backgroundColor: '#170645', color: '#fff', padding: '5px', cursor: 'pointer ' }}></i><span className="mb-3"> Upload Image</span>
                                                </a> */}
                                            <label className="text-dark col-9" style={{ cursor: "pointer" }}>
                                                <i
                                                    className="fas fa-plus fs-5 rounded-1 me-2"
                                                    style={{
                                                        backgroundColor: "#170645",
                                                        color: "#fff",
                                                        padding: "5px",
                                                        cursor: "pointer",
                                                    }}
                                                ></i>
                                                <span className="mb-3"> Upload Image</span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    style={{ display: "none" }}

                                                />
                                                {subject_formik.touched.fileUploadImg &&
                                                    subject_formik.errors.fileUploadImg && (
                                                        <div className="invalid-feedback-error">
                                                            {subject_formik.errors.fileUploadImg}
                                                        </div>
                                                    )}
                                            </label>

                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Book Title <span style={{ color: 'red' }}> *</span>  :</label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control"
                                                id="title"
                                                placeholder="Enter Title"
                                                {...subject_formik.getFieldProps("title")} />

                                            {subject_formik.touched.title &&
                                                subject_formik.errors.title && (
                                                    <div className="invalid-feedback-error">
                                                        {subject_formik.errors.title}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Board <span style={{ color: 'red' }}> *</span> :</label>
                                        <div className="col-sm-8">
                                            <select className="form-select"
                                                id="studentBoarded"
                                                style={{
                                                    border: "1px solid #170645",
                                                    borderRadius: "10px",
                                                    fontSize: "15px",
                                                    padding: "10px",
                                                }}
                                                {...subject_formik.getFieldProps("studentBoarded")}
                                                value={subject_formik.values.studentBoarded}
                                                onChange={(e) => {
                                                    const selectedStudentBoardId = e.target.value; // Board ID  
                                                    subject_formik.setFieldValue(
                                                        "studentBoarded",
                                                        selectedStudentBoardId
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
                                            {subject_formik.touched.studentBoarded &&
                                                subject_formik.errors.studentBoarded && (
                                                    <div className="invalid-feedback-error">
                                                        {subject_formik.errors.studentBoarded}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Grade <span style={{ color: 'red' }}> *</span> :</label>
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
                                                {...subject_formik.getFieldProps("studentGrade")}
                                                value={subject_formik.values.studentGrade} // Bind to the grade ID value
                                                onChange={(e) => {
                                                    const selectedGradeId = e.target.value; // Get the selected grade ID
                                                    subject_formik.setFieldValue(
                                                        "studentGrade",
                                                        selectedGradeId
                                                    );                
                                                    
                                                }}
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
                                            {subject_formik.touched.studentGrade &&
                                                subject_formik.errors.studentGrade && (
                                                    <div className="invalid-feedback-error">
                                                        {subject_formik.errors.studentGrade}
                                                    </div>
                                                )}
                                        </div>
                                    </div>

                                                {showStream && 
                                                
                                                      <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Stream <span style={{ color: 'red' }}> *</span> :</label>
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
                                                value={subject_formik.values.streamId}
                                                onChange={(e) => {
                                                    const selectedStreamId = e.target.value; 
                                                    subject_formik.setFieldValue(
                                                        "streamId",
                                                        selectedStreamId
                                                    );                                                   
                                                }}
                                            >
                                                <option value="" disabled selected>
                                                    Select Student Stream
                                                </option>
                                                {stream?.length > 0 ? (
                                                    stream.map((s) => (
                                                        <option key={s._id} value={s._id}>
                                                            {s.stream_name}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>
                                                        No grades available
                                                    </option>
                                                )}
                                            </select>
                                            {subject_formik.touched.streamId &&
                                                subject_formik.errors.streamId && (
                                                    <div className="invalid-feedback-error">
                                                        {subject_formik.errors.streamId}
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                    
                                
                                                }
                                    {/* 11th and 12th Stream and group */}
                                   


                                                {showStream && 
                                                
                                                   <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label small">Group <span style={{ color: 'red' }}> *</span> :</label>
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
                                                {...subject_formik.getFieldProps("studentGrade")}
                                                value={subject_formik.values.groupId}
                                                onChange={(e) => {
                                                    const selectedGroupId = e.target.value; // Get the selected grade ID
                                                    subject_formik.setFieldValue(
                                                        "groupId",
                                                        selectedGroupId
                                                    );                                                   
                                                }}
                                            >
                                                <option value="" disabled selected>
                                                    Select Student Grade
                                                </option>
                                                {group?.length > 0 ? (
                                                    group.map((g) => (
                                                        <option key={g._id} value={g._id}>
                                                            {g.group_name}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>
                                                        No group available
                                                    </option>
                                                )}
                                            </select>
                                            {subject_formik.touched.groupId &&
                                                subject_formik.errors.groupId && (
                                                    <div className="invalid-feedback-error">
                                                        {subject_formik.errors.groupId}
                                                    </div>
                                                )}
                                        </div>
                                    </div>}
                                    


                                    {/* End of 11th and 12th */}
                                </div>
                            </div>
                            <div className="d-flex w-75 text-center justify-content-center mt-5">
                                <div className="text-start">
                                    <button
                                        type="submit"
                                        className="btn rounded-2 ms-4"
                                        disabled={createSubjectLoading}
                                        style={{ backgroundColor: '#170645', color: '#fff', fontSize: '15px', padding: '10px 35px' }}
                                    >
                                        {createSubjectLoading ? "Submitting..." : "Add Subject"}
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
