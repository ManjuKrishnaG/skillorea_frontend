import { useEffect, useState, useCallback } from "react";
import Sidebar from "../../layouts/sidebar";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import useFetchData from "../../hooks/useFetchData";
import { get_syllabus_superadmin, getStudentBoardApi, getStudentGradeApi } from "../../api_services/apiService";
import { check_for_question_collection, clone_QC, getfilterSubjects } from "../../redux/super_admin/subject_syllabus_Slice";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { toastError, toastSuccess } from "../../utils/toastUtils";

const Question_Answer_Clone = () => {
  const [isToggled, setIsToggled] = useState(false);
  const { data: student_boards } = useFetchData(getStudentBoardApi);
  const { data: grades } = useFetchData(getStudentGradeApi);
  
  // From section state
  const [fromSubjects, setFromSubjects] = useState([]);
  const [fromChapters, setFromChapters] = useState([]);
  
  // To section state
  const [toSubjects, setToSubjects] = useState([]);
  const [toChapters, setToChapters] = useState([]);
  
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Validation Schema
  const cloneValidationSchema = Yup.object({
    from: Yup.object({
      boardId: Yup.string().required("Board is required"),
      gradeId: Yup.string().required("Grade is required"),
      subjectId: Yup.string().required("Subject is required"),
      chapterId: Yup.string().required("Chapter is required"),
    }),
    to: Yup.object({
      boardId: Yup.string().required("Board is required"),
      gradeId: Yup.string().required("Grade is required"),
      subjectId: Yup.string().required("Subject is required"),
      chapterId: Yup.string().required("Chapter is required"),
    }),
  });

  const clone_formik = useFormik({
    initialValues: {
      from: {
        boardId: "",
        boardName: "",
        gradeId: "",
        gradeLevel: "",
        subjectId: "",
        subjectName: "",
        chapterId: "",
        chapterName: "",
      },
      to: {
        boardId: "",
        boardName: "",
        gradeId: "",
        gradeLevel: "",
        subjectId: "",
        subjectName: "",
        chapterId: "",
        chapterName: "",
      },
    },
    validationSchema: cloneValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        
        const cloneData = {
          fromChapterId: values.from.chapterId,
          toChapterId: values.to.chapterId,
        };

        console.log("Clone Data to be sent:", cloneData);
        
        // TODO: Dispatch your clone action here
        const result = await dispatch(clone_QC(cloneData));
        if(clone_QC.fulfilled.match(result)){
          toastSuccess("Question Collection Cloned Successfully")
          resetForm();
          setFromSubjects([]);
          setFromChapters([]);
          setToSubjects([]);
          setToChapters([]);
        }else if(clone_QC.rejected.match(result)){
          toastError( result?.payload || "Something wnet wrong!")
        }
        // if (result.statusCode === 200 || result.statusCode === 201) {
        //   toastSuccess("Questions cloned successfully!");
        //   resetForm();
        //   setFromSubjects([]);
        //   setFromChapters([]);
        //   setToSubjects([]);
        //   setToChapters([]);
        // } else {
        //   toastError("Failed to clone questions");
        // }
        
      } catch (error) {
        console.error("Clone Error:", error);
        // toastError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  // Check selections for "From" section
  const isFromBoardAndGradeSelected = 
    clone_formik.values.from.boardId && clone_formik.values.from.gradeId;
  
  const isFromBoardGradeSubjectSelected = 
    clone_formik.values.from.boardId && 
    clone_formik.values.from.gradeId && 
    clone_formik.values.from.subjectId;

  // Check selections for "To" section
  const isToBoardAndGradeSelected = 
    clone_formik.values.to.boardId && clone_formik.values.to.gradeId;
  
  const isToBoardGradeSubjectSelected = 
    clone_formik.values.to.boardId && 
    clone_formik.values.to.gradeId && 
    clone_formik.values.to.subjectId;

  // Fetch subjects for "From" section
  const fetchFromSubjects = useCallback(async () => {
    if (!clone_formik.values.from.boardId || !clone_formik.values.from.gradeId) {
      return;
    }

    try {
      const response = await dispatch(getfilterSubjects({
        boardId: clone_formik.values.from.boardId,
        gradeId: clone_formik.values.from.gradeId
      })).unwrap();

      if (response?.statusCode === 201 && response?.data) {
        setFromSubjects(response.data);
      } else {
        setFromSubjects([]);
      }
    } catch (err) {
      console.error("Error fetching from subjects:", err);
      setFromSubjects([]);
    }
  }, [clone_formik.values.from.boardId, clone_formik.values.from.gradeId, dispatch]);

  // Fetch chapters for "From" section
  const fetchFromChapters = useCallback(async () => {
    if (!clone_formik.values.from.boardId || 
        !clone_formik.values.from.gradeId || 
        !clone_formik.values.from.subjectId) {
      return;
    }
    
    setLoading(true);
    try {
      const studentData = {
        boardId: clone_formik.values.from.boardId,
        gradeId: clone_formik.values.from.gradeId,
        subjectId: clone_formik.values.from.subjectId,
      };

      const response = await get_syllabus_superadmin(studentData);

      if (response?.statusCode === 201 && response?.data && Array.isArray(response.data)) {
        setFromChapters(response.data);
      } else {
        setFromChapters([]);
      }
    } catch (error) {
      console.error("Error fetching from chapters:", error);
      setFromChapters([]);
    } finally {
      setLoading(false);
    }
  }, [
    clone_formik.values.from.boardId,
    clone_formik.values.from.gradeId,
    clone_formik.values.from.subjectId
  ]);

  // Fetch subjects for "To" section
  const fetchToSubjects = useCallback(async () => {
    if (!clone_formik.values.to.boardId || !clone_formik.values.to.gradeId) {
      return;
    }

    try {
      const response = await dispatch(getfilterSubjects({
        boardId: clone_formik.values.to.boardId,
        gradeId: clone_formik.values.to.gradeId
      })).unwrap();

      if (response?.statusCode === 201 && response?.data) {
        setToSubjects(response.data);
      } else {
        setToSubjects([]);
      }
    } catch (err) {
      console.error("Error fetching to subjects:", err);
      setToSubjects([]);
    }
  }, [clone_formik.values.to.boardId, clone_formik.values.to.gradeId, dispatch]);

  // Fetch chapters for "To" section
  const fetchToChapters = useCallback(async () => {
    if (!clone_formik.values.to.boardId || 
        !clone_formik.values.to.gradeId || 
        !clone_formik.values.to.subjectId) {
      return;
    }

    setLoading(true);
    try {
      const studentData = {
        boardId: clone_formik.values.to.boardId,
        gradeId: clone_formik.values.to.gradeId,
        subjectId: clone_formik.values.to.subjectId,
      };

      const response = await get_syllabus_superadmin(studentData);

      if (response?.statusCode === 201 && response?.data && Array.isArray(response.data)) {
        setToChapters(response.data);
      } else {
        setToChapters([]);
      }
    } catch (error) {
      console.error("Error fetching to chapters:", error);
      setToChapters([]);
    } finally {
      setLoading(false);
    }
  }, [
    clone_formik.values.to.boardId,
    clone_formik.values.to.gradeId,
    clone_formik.values.to.subjectId
  ]);

  // Effects for fetching data
  useEffect(() => {
    if (isFromBoardAndGradeSelected) {
      fetchFromSubjects();
    } else {
      setFromSubjects([]);
      setFromChapters([]);
      clone_formik.setFieldValue("from.subjectId", "");
      clone_formik.setFieldValue("from.subjectName", "");
      clone_formik.setFieldValue("from.chapterId", "");
      clone_formik.setFieldValue("from.chapterName", "");
    }
  }, [isFromBoardAndGradeSelected]);

  useEffect(() => {
    if (isFromBoardGradeSubjectSelected) {
      fetchFromChapters();
    } else {
      setFromChapters([]);
      clone_formik.setFieldValue("from.chapterId", "");
      clone_formik.setFieldValue("from.chapterName", "");
    }
  }, [isFromBoardGradeSubjectSelected]);

  useEffect(() => {
    if (isToBoardAndGradeSelected) {
      fetchToSubjects();
    } else {
      setToSubjects([]);
      setToChapters([]);
      clone_formik.setFieldValue("to.subjectId", "");
      clone_formik.setFieldValue("to.subjectName", "");
      clone_formik.setFieldValue("to.chapterId", "");
      clone_formik.setFieldValue("to.chapterName", "");
    }
  }, [isToBoardAndGradeSelected]);

  useEffect(() => {
    if (isToBoardGradeSubjectSelected) {
      fetchToChapters();
    } else {
      setToChapters([]);
      clone_formik.setFieldValue("to.chapterId", "");
      clone_formik.setFieldValue("to.chapterName", "");
    }
  }, [isToBoardGradeSubjectSelected]);

  const [fromChapterValidQC, setFromChapterValidQC] = useState({})
  const [toChapterValidQC, setToChapterValidQC] = useState({})

  useEffect(() => {
    const fetchValidQuestionCollection = async () => {
      const formData = new FormData()
      formData.append("chapterId", clone_formik.values.from.chapterId)
      const response = await dispatch(check_for_question_collection(formData))
      if(check_for_question_collection.fulfilled.match(response)){
        const { fiveMarkCount, fourMarkCount, oneMarkCount, threeMarkCount, twoMarkCount } = response?.payload
        setFromChapterValidQC({
          oneMarkCount,
          twoMarkCount, threeMarkCount, fourMarkCount, fiveMarkCount,
          error : ""
        })
      }else if(check_for_question_collection.rejected.match(response)){
        setFromChapterValidQC({
          error : response.payload || "Something Went Wrong"
        })
      }
    }

    if(clone_formik.values.from.chapterId){
      fetchValidQuestionCollection()
    }
  }, [clone_formik.values.from.chapterId])

    useEffect(() => {
    const fetchValidQuestionCollection = async () => {
      const formData = new FormData()
      formData.append("chapterId", clone_formik.values.to.chapterId)
      const response = await dispatch(check_for_question_collection(formData))
      if(check_for_question_collection.fulfilled.match(response)){
        const { fiveMarkCount, fourMarkCount, oneMarkCount, threeMarkCount, twoMarkCount } = response?.payload
        setToChapterValidQC({
          oneMarkCount,
          twoMarkCount, threeMarkCount, fourMarkCount, fiveMarkCount,
          error : ""
        })
      }else if(check_for_question_collection.rejected.match(response)){
        setToChapterValidQC({
          error : response.payload || "Something Went Wrong"
        })
      }
    }

    if(clone_formik.values.to.chapterId){
      fetchValidQuestionCollection()
    }
  }, [clone_formik.values.to.chapterId])



  
  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-2">
              <p className="fw-semibold fs-5">Clone Questions Between Chapters</p>
              <div className="text-center">
                <Link
                  to="/superadmin/Q&a/add_q&a"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <span className="me-2">←</span>back
                </Link>
              </div>
            </div>

            <form onSubmit={clone_formik.handleSubmit}>
              <div className="row mt-4">
                {/* FROM Section */}
                <div className="col-md-6">
                  <div className="card shadow-sm">
                    <div className="card-header" style={{ background: "#4a90e2", color: "#fff" }}>
                      <h5 className="mb-0">
                        <span className="me-2">→</span>
                        FROM (Source Chapter)
                      </h5>
                    </div>
                    <div className="card-body">
                      {/* From Board */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Student Board
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.from.boardId}
                          onChange={(e) => {
                            const selectedBoard = student_boards?.find(sb => sb._id === e.target.value);
                            clone_formik.setFieldValue("from.boardId", selectedBoard?._id || "");
                            clone_formik.setFieldValue("from.boardName", selectedBoard?.board_name || "");
                          }}
                        >
                          <option value="">Select Board</option>
                          {student_boards?.length > 0 ? (
                            student_boards.map((sb) => (
                              <option key={sb._id} value={sb._id}>
                                {sb.board_name}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No Student Boards available</option>
                          )}
                        </select>
                        {clone_formik.touched.from?.boardId && clone_formik.errors.from?.boardId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.from.boardId}
                          </div>
                        )}
                      </div>

                      {/* From Grade */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Student Grade
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.from.gradeId}
                          onChange={(e) => {
                            const selectedGrade = grades?.find(grade => grade._id === e.target.value);
                            clone_formik.setFieldValue("from.gradeId", selectedGrade?._id || "");
                            clone_formik.setFieldValue("from.gradeLevel", selectedGrade?.grade_name || "");
                          }}
                        >
                          <option value="">Select Grade</option>
                          {grades?.length > 0 ? (
                            grades.map((grade) => (
                              <option key={grade._id} value={grade._id}>
                                {grade.grade_name}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No grades available</option>
                          )}
                        </select>
                        {clone_formik.touched.from?.gradeId && clone_formik.errors.from?.gradeId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.from.gradeId}
                          </div>
                        )}
                      </div>

                      {/* From Subject */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Subject
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.from.subjectId}
                          onChange={(e) => {
                            const selectedSubject = fromSubjects.find(subject => subject._id === e.target.value);
                            clone_formik.setFieldValue("from.subjectId", selectedSubject?._id || "");
                            clone_formik.setFieldValue("from.subjectName", selectedSubject?.title || "");
                          }}
                          disabled={!isFromBoardAndGradeSelected || fromSubjects.length === 0}
                        >
                          <option value="">Select Subject</option>
                          {fromSubjects.length > 0 ? (
                            fromSubjects.map((subject) => (
                              <option key={subject._id} value={subject._id}>
                                {subject.title} ({subject.groupName} / {subject.streamName})
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No Subject available</option>
                          )}
                        </select>
                        {clone_formik.touched.from?.subjectId && clone_formik.errors.from?.subjectId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.from.subjectId}
                          </div>
                        )}
                      </div>

                      {/* From Chapter */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Chapter Name
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.from.chapterId}
                          onChange={(e) => {
                            const selectedChapter = fromChapters.find(chapter => chapter._id === e.target.value);
                            clone_formik.setFieldValue("from.chapterId", selectedChapter?._id || "");
                            clone_formik.setFieldValue("from.chapterName", selectedChapter?.chapterName || "");
                          }}
                          disabled={!isFromBoardGradeSubjectSelected || fromChapters.length === 0}
                        >
                          <option value="">Select Chapter</option>
                          {fromChapters.length > 0 ? (
                            fromChapters.map((chapter) => (
                              <option key={chapter._id} value={chapter._id}>
                                {chapter.chapterName}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No chapters available</option>
                          )}
                        </select>
                        {clone_formik.touched.from?.chapterId && clone_formik.errors.from?.chapterId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.from.chapterId}
                          </div>
                        )}
                      </div>
                      <span>
                        {fromChapterValidQC.oneMarkCount !== undefined ? (
                          <span style={{ color: "green" }}>
                            1-mark: {fromChapterValidQC.oneMarkCount},
                            2-mark: {fromChapterValidQC.twoMarkCount},
                            3-mark: {fromChapterValidQC.threeMarkCount},
                            4-mark: {fromChapterValidQC.fourMarkCount},
                            5-mark: {fromChapterValidQC.fiveMarkCount}
                          </span>
                        ) : fromChapterValidQC.error?.includes("No question collection found") ? (
                          <span style={{ color: "green" }}>
                            {fromChapterValidQC.error}
                          </span>
                        ) : Array.isArray(fromChapterValidQC.errorList) && fromChapterValidQC.errorList.length > 0 ? (
                          <ul style={{ color: "red", margin: 0, paddingLeft: "20px", listStyleType: "disc" }}>
                            {fromChapterValidQC.errorList.map((err, idx) => (
                              <li key={idx}>{err}</li>
                            ))}
                          </ul>
                        ) : fromChapterValidQC.error ? (
                          <span style={{ color: "red" }}>
                            {fromChapterValidQC.error}
                          </span>
                        ) : (
                          <span>Pick a chapter</span>
                        )}
                      </span>


                    </div>
                  </div>
                </div>

                {/* TO Section */}
                <div className="col-md-6">
                  <div className="card shadow-sm">
                    <div className="card-header" style={{ background: "#50c878", color: "#fff" }}>
                      <h5 className="mb-0">
                        <span className="me-2">→</span>
                        TO (Destination Chapter)
                      </h5>
                    </div>
                    <div className="card-body">
                      {/* To Board */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Student Board
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.to.boardId}
                          onChange={(e) => {
                            const selectedBoard = student_boards?.find(sb => sb._id === e.target.value);
                            clone_formik.setFieldValue("to.boardId", selectedBoard?._id || "");
                            clone_formik.setFieldValue("to.boardName", selectedBoard?.board_name || "");
                          }}
                        >
                          <option value="">Select Board</option>
                          {student_boards?.length > 0 ? (
                            student_boards.map((sb) => (
                              <option key={sb._id} value={sb._id}>
                                {sb.board_name}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No Student Boards available</option>
                          )}
                        </select>
                        {clone_formik.touched.to?.boardId && clone_formik.errors.to?.boardId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.to.boardId}
                          </div>
                        )}
                      </div>

                      {/* To Grade */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Student Grade
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.to.gradeId}
                          onChange={(e) => {
                            const selectedGrade = grades?.find(grade => grade._id === e.target.value);
                            clone_formik.setFieldValue("to.gradeId", selectedGrade?._id || "");
                            clone_formik.setFieldValue("to.gradeLevel", selectedGrade?.grade_name || "");
                          }}
                        >
                          <option value="">Select Grade</option>
                          {grades?.length > 0 ? (
                            grades.map((grade) => (
                              <option key={grade._id} value={grade._id}>
                                {grade.grade_name}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No grades available</option>
                          )}
                        </select>
                        {clone_formik.touched.to?.gradeId && clone_formik.errors.to?.gradeId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.to.gradeId}
                          </div>
                        )}
                      </div>

                      {/* To Subject */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Subject
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.to.subjectId}
                          onChange={(e) => {
                            const selectedSubject = toSubjects.find(subject => subject._id === e.target.value);
                            clone_formik.setFieldValue("to.subjectId", selectedSubject?._id || "");
                            clone_formik.setFieldValue("to.subjectName", selectedSubject?.title || "");
                          }}
                          disabled={!isToBoardAndGradeSelected || toSubjects.length === 0}
                        >
                          <option value="">Select Subject</option>
                          {toSubjects.length > 0 ? (
                            toSubjects.map((subject) => (
                              <option key={subject._id} value={subject._id}>
                                {subject.title} ({subject.groupName} / {subject.streamName})
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No Subject available</option>
                          )}
                        </select>
                        {clone_formik.touched.to?.subjectId && clone_formik.errors.to?.subjectId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.to.subjectId}
                          </div>
                        )}
                      </div>

                      {/* To Chapter */}
                      <div className="mb-3">
                        <label className="form-label" style={{ fontSize: "15px" }}>
                          Chapter Name
                        </label>
                        <select
                          className="form-select"
                          style={{ fontSize: "15px" }}
                          value={clone_formik.values.to.chapterId}
                          onChange={(e) => {
                            const selectedChapter = toChapters.find(chapter => chapter._id === e.target.value);
                            clone_formik.setFieldValue("to.chapterId", selectedChapter?._id || "");
                            clone_formik.setFieldValue("to.chapterName", selectedChapter?.chapterName || "");
                          }}
                          disabled={!isToBoardGradeSubjectSelected || toChapters.length === 0}
                        >
                          <option value="">Select Chapter</option>
                          {toChapters.length > 0 ? (
                            toChapters.map((chapter) => (
                              <option key={chapter._id} value={chapter._id}>
                                {chapter.chapterName}
                              </option>
                            ))
                          ) : (
                            <option value="" disabled>No chapters available</option>
                          )}
                        </select>
                        {clone_formik.touched.to?.chapterId && clone_formik.errors.to?.chapterId && (
                          <div className="text-danger" style={{ fontSize: "13px" }}>
                            {clone_formik.errors.to.chapterId}
                          </div>
                        )}
                      </div>
                     <span>
  {toChapterValidQC.oneMarkCount !== undefined ? (
    <span style={{ color: "red" }}>
      Invalid, the {clone_formik.values.to.chapterName} already has a Question collection, first delete that.
    </span>
  ) : toChapterValidQC.error ? (
    <span style={{ color: "green" }}>
      Valid, You can clone questions
    </span>
  ) : (
    <span>Pick a chapter</span>
  )}
</span>


                    </div>
                  </div>
                </div>
              </div>

              {/* Clone Button */}
              <div className="text-center mt-4">
                <button
                  type="submit"
                  className="btn btn-lg px-5"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "16px",
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Cloning...
                    </>
                  ) : (
                    <>
                      <span className="me-2">⎘</span>
                      Clone Questions
                    </>
                  )}
                </button>
                <div className="help-tip mt-3">
                  <p style={{ fontSize: "14px", color: "#666" }}>
                    <span className="me-2">ℹ</span>
                    Select source and destination chapters to clone all questions from one chapter to another.
                    This is useful for subjects like English that are common across multiple groups.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Question_Answer_Clone;