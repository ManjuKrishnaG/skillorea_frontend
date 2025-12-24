import react from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import Confetti from "react-confetti";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { student_get_question_list, student_test_question_submit } from "../../../redux/student/testSlice.js";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { toastError, toastSuccess } from "../../../utils/toastUtils.js";
import { useUserActivityContext } from "../../../hooks/userActivityContext.jsx";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { Button, Modal } from "react-bootstrap";

const TestValidationScreen = () => {
    const { user } = useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const subject_id = searchParams.get("subject_id");
    const test_id = searchParams.get("test_id");
    const chapter_id = searchParams.get("chapter_id");
    
    const handleSubmit = async () => {
        if (testSubmitted) return;
    
    
        try {
          const formData = new FormData();
          const board_id = user.student_board_id
          const grade_id = user.student_grade_id
    
    
    
          formData.append("userAnswers", JSON.stringify(userAnswers));
          formData.append("subjectId", subject_id);
          formData.append("testId", test_id);
          formData.append("chapterId", chapter_id);
          formData.append("boardId", board_id);
          formData.append("gradeId", grade_id);
          formData.append("shuffledOrder", JSON.stringify(shuffledOrder));
    
          const response = await dispatch(student_test_question_submit(formData));
          if (response?.payload?.statusCode === 201) {
            setCompleted(true)
            setTestSubmitted(true);
            setNavSideVisible(true);
    
            setModal(true)
            setTimeout(() => {
    
              // document.getElementById("congratsModal").classList.add("show");
              document.getElementById("congratsModal").style.display = "block";
            }, 100);
            setResults(response.payload.data?.validatedAnswers);
            // setShowConfetti(true)
    
            settotalScore(response?.payload?.data?.totalMarks);
            setModalScore(response?.payload?.data?.obtainedMarks)
            setRewardPoints(response?.payload?.data?.obtainedRewardPoints)
    
    
            if (response?.payload?.data?.obtainedMarks >= questions.length * 0.8) {
              setShowConfetti(true)
            }
            if (response?.payload?.data?.obtainedMarks >= questions.length * 0.5) {
              setShowConfetti(true)
            }
            setScore(response?.payload?.data?.obtainedMarks);
            setTriggerFunction((prev) => !prev);
    
          } else {
            // alert("Failed to submit the test. Please try again.");
          }
        } catch (error) {
          // console.error("Error during test submission:", error);
          // alert("An error occurred while submitting the test.");
        } finally {
          localStorage.removeItem("testStartTime");
          localStorage.removeItem("timeLeft");
        }
      };
    

    return(
        <>
        </>
    )

}

export default TestValidationScreen