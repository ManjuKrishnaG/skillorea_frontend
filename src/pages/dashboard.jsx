import React, { useState, useEffect, useRef } from "react";
import Navbar from "../layouts/navbar";
import Sidebar from "../layouts/sidebar";
import "../styles/dashboard.css";
import Up_Arrow from "../assets/images/icons/up-arrow.png";
import Down_Arrow from "../assets/images/icons/down-arrow.png";
import { useDispatch, useSelector } from "react-redux";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Legend,
  Tooltip,
} from "chart.js";
// import { Line } from 'recharts';
import { useTrigger } from "../hooks/triggerHook";
import {
  get_student_reward_point_details,
  get_student_test_performance_details,
} from "../redux/student/testSlice.js";
import GaugeChart from "react-gauge-chart";
import {
  Get_student_top_ranking_list,
  resetContentReady,
  setContentReady,
} from "../redux/student/student_dashboard_Slice.js";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import {
  fetchGraphData,
  get_student_status,
  student_dashboard_progress,
} from "../api_services/apiService.js";
import { changeLanguageAsync } from "../redux/student/languageSlice";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useUserActivityContext } from "../hooks/userActivityContext.jsx";
import { Button, Modal } from "react-bootstrap";
import { useAuth } from "../hooks/AuthContext.jsx";
import ImageWithFallback from "../components/ImageWithFallback.jsx";
import { FiSearch } from "react-icons/fi";
import { Row, Col, Image } from "react-bootstrap";
import {
  fetchUserActivityGraph,
  fetchUserActivitySummary,
} from "../redux/student/userActivity.js";
import { Form } from "react-bootstrap";

const Dashboard = () => {
  const chartScrollRef = useRef(null);
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { translations } = useSelector((state) => state.language);
  const isTranslationDone = useSelector(
    (state) => state.language.isTranslationDone
  );

  const [performanceData, setPerformanceData] = useState({
    percentage: null,
    month: "",
    count: 0,
  });
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

 const currentDate = new Date();
const [newmonth, setNewMonth] = useState(currentDate.getMonth() + 1); // month = 1-12
const [newyear, setNewYear] = useState(currentDate.getFullYear());

  const [studentStatus, setStudentStatus] = useState(null);
  const [isToggled, setIsToggled] = React.useState(false);
  const [highestScore, setHighestScore] = useState(0);
  const [timer, setTimer] = useState(0);
  const [percentage, setPercentage] = useState(1);
  const totalTime = 20 * 60;
  const { triggerFunction, setTriggerFunction } = useTrigger();
  const [rewardPoint, setRewardPoint] = useState("000");
  const [top_student_ranking_list, set_top_student_ranking_list] = useState([]);
  const [rankingLoading, setRankingLoading] = useState(true);
  const [Current_Student, set_Current_Student] = useState([]);
  const [testData, setTestData] = useState([]);
  const [testDataLoading, setTestDataLoading] = useState(true);
  const navigate = useNavigate();


  const [show, setShow] = useState(true); // always open initially

  const {
    graphInfo,
    summary,
    loading: activityLoading,
    error: activityError,
  } = useSelector((state) => state.userActivity);

  const [step, setStep] = useState(1);



  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Legend,
    Tooltip
  );


  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];


  const fileInputRef = useRef(null);
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImage(imageURL);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const { showActivityModal, countdown, closeActivityModal } =
    useUserActivityContext();

  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  useEffect(() => {
    const getPerformance = async () => {
      const date = new Date().toISOString().split("T")[0];
      const dashboardStatus = await get_student_status({ date: date });
      setStudentStatus(dashboardStatus.data);
    };
    getPerformance();
  }, []);

  useEffect(() => {
    const get_student_reward_point_list = async () => {
      try {
        const response = await dispatch(get_student_reward_point_details());
        if (response?.payload?.statusCode === 201) {
          const rewardPoints = response.payload.rewardPoints;
          setRewardPoint(rewardPoints);
        }
      } catch (error) { }
    };

    get_student_reward_point_list();
  }, [dispatch]);

  useEffect(() => {
    const savedHighestScore = localStorage.getItem("highestScore");
    setHighestScore(savedHighestScore ? parseInt(savedHighestScore) : 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (timer > 0) {
        setTimer((prevTimer) => {
          const newTime = prevTimer - 1;
          setPercentage(newTime / totalTime);
          return newTime;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);


  useEffect(() => { }, [timer]);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  useEffect(() => {
    if (translations) {
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText =
            element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) =>
              t.original.trim().toLowerCase() ===
              originalText.trim().toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations, Current_Student, testData]);

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const response = await dispatch(get_student_test_performance_details());

        if (response?.payload?.statusCode === 201) {
          let lastFiveSorted = response.payload.data
            .slice(-5)
            .sort((a, b) => b._id.toString().localeCompare(a._id.toString()));

          setTestData([...testData.slice(0, -5), ...lastFiveSorted]);
        } else if (
          response?.payload?.message === "Request failed with status code 404"
        ) {
          setTestData([]);
        }
      } catch (error) {
        console.error("Error fetching test details:", error);
      } finally {
        setTestDataLoading(false);
      }
    };

    fetchTestData();
  }, [dispatch, user]);

  useEffect(() => {
    if (!user) return;
    const get_student_top_ranking_list_data = async () => {
      try {
        const formdata = new FormData();
        formdata.append("boardId", user.student_board_id);
        formdata.append("gradeId", user.student_grade_id);
        formdata.append("studentId", user?._id);
        formdata.append("page", "1");
        formdata.append("limit", "4");
        const response = await dispatch(Get_student_top_ranking_list(formdata));
        if (response?.payload?.statusCode === 201) {
          const top_student_ranking = response.payload.data;
          const sortedStudents = [...top_student_ranking].sort(
            (a, b) => a.rank - b.rank
          );
          set_top_student_ranking_list(sortedStudents);

          if (top_student_ranking.length > 0) {
            const Student = top_student_ranking.find(
              (student) => student.studentId === user._id
            );
            set_Current_Student(Student);
            dispatch(setContentReady(true));
          }
        }
      } catch (error) {
        dispatch(setContentReady(false));
      } finally {
        setRankingLoading(false);
      }
    };
    get_student_top_ranking_list_data();
  }, [dispatch, user]);

  const getRowBackground = (rank) => {
    switch (rank) {
      case 1:
        return "#FFF7DD";
      case 2:
        return "#E3E3E3";
      case 3:
        return "#DFD4D4";
      default:
        return "";
    }
  };

  const getColor = (value) => {
    if (value >= 70) return "#28a745";
    if (value >= 50) return "#ffc107";
    return "#dc3545";
  };

  const PointsProgress = ({ value }) => {
    const color = getColor(value);

    return (
      <div
        style={{
          width: 50,
          height: 50,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%", height: "100%" }}>
          <CircularProgressbar
            value={value}
            styles={buildStyles({
              pathColor: color,
              trailColor: "#eee",
              textSize: "0px",
            })}
          />
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: color,
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {value}%
        </div>
      </div>
    );
  };


  useEffect(() => {
    const currentDate = new Date();
    setMonth(String(currentDate.getMonth() + 1).padStart(2, "0"));
    setYear(String(currentDate.getFullYear()));
  }, []);

  const fetchPerformance = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await student_dashboard_progress({ month, year });
      if (response.status === "success") {
        setPerformanceData({
          percentage: response.data.currentMonth.percentage / 100,
          month: response.data.currentMonth.month,
          count: response.data.currentMonth.count,
        });
      } else {
        setError(response.message || "Failed to fetch performance data");
        setPerformanceData({
          percentage: null,
          month: "",
          count: 0,
        });
      }
    } catch (err) {
      setError(err.message || "An error occurred while fetching data");
      setPerformanceData({
        percentage: null,
        month: "",
        count: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (month && year) {
      fetchPerformance();
    }
  }, [month, year]);

  

useEffect(() => {
  if (!user?._id){
return;
  } 

  const currentDate = new Date();
  const currentMonthIndex = currentDate.getMonth();
  const currentMonth = months[currentMonthIndex];
  const currentYear = currentDate.getFullYear();

  setNewMonth(currentMonth);
  setNewYear(currentYear);

  dispatch(
    fetchUserActivityGraph({
      userId: user._id,
      month: currentMonth,
      year: currentYear,
    })
  );
}, [user, dispatch]);


 const formattedGraphData = graphInfo?.data?.map((item, index) => {
  const parts = item.date.split("-"); // ['YYYY', 'MM', 'DD']
  const formattedDate = `${parts[2]}-${parts[1]}`; // 'DD-MM'

  return {
    name: formattedDate,
    totalWorkingHours: item.totalTime || 0,
  };
});

  const monthMetrics = graphInfo?.summary || "";

  useEffect(() => {
    if (chartScrollRef.current && formattedGraphData?.length > 0) {
      const today = new Date();
      const currentDay = today.getDate();
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();

      // Check if we're viewing the current month/year
      const selectedMonth = months.indexOf(newmonth);
      const isCurrentMonth =
        selectedMonth === currentMonth && parseInt(newyear) === currentYear;

      if (isCurrentMonth) {
        // For current month, scroll to show last 5 days ending with today
        const totalDates = formattedGraphData.length;
        const todayIndex = formattedGraphData.findIndex((item) => {
          const itemDate = new Date(item.name).getDate();
          return itemDate === currentDay;
        });

        if (todayIndex !== -1) {
          // Show 5 dates ending with today
          const startIndex = Math.max(0, todayIndex - 4);
          chartScrollRef.current.scrollLeft = startIndex * 100;
        }
      } else {
        // For other months, start from day 1
        chartScrollRef.current.scrollLeft = 0;
      }
    }
  }, [formattedGraphData, newmonth, newyear,user]);


  const newLineData = {
    labels: formattedGraphData?.map((item) => item?.name || ""),
    datasets: [
      {
        label: "Total Hours",
        data: formattedGraphData?.map((item) => item.totalWorkingHours), // Use all data
        borderColor: "#4e73df",
        backgroundColor: "rgba(78, 115, 223, 0.1)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  useEffect(() => {
    if (!user?._id) return;
    const data = {
      userId: user?._id,
    };
    dispatch(fetchUserActivitySummary(data));
  }, [dispatch, user]);


  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-4">
              <div class="row">
                {/* Hours Spent */}
                <div class="col-xl-3 col-sm-6 col-12  mt-xl-0 mt-lg-2  mt-md-2">
                  <div class="card bg-light border-0 p-2 rounded-3">
                    <div class="card-content">
                      <div class="card-body py-1 px-1">
                        <div className="text-end">
                          <img
                            src={
                              parseFloat(summary?.growthFromAverage) > 0
                                ? Up_Arrow
                                : Down_Arrow
                            }
                            alt="Trend Arrow"
                          />
                          <span
                            className={`
            ms-1 fs-5 
            ${parseFloat(summary?.growthFromAverage) > 0
                                ? "text-success"
                                : "text-danger"
                              }`}
                            style={{ background: "transparent" }}
                          >
                            {summary?.growthFromAverage
                              ? (Number(summary.growthFromAverage) / 10).toFixed(1)
                              : "0.0"}
                          </span>
                        </div>
                        <div class="media d-flex justify-content-around">
                          <div class="align-self-center icon-cards-blue">
                            <i class="fa-regular fa-clock text-white fs-2"></i>
                          </div>
                          <div className="media-body text-right">
                            <p className="mb-0">
                              <span className="fs-4 text-primary fw-semibold">
                                {summary?.currentMonthTotalHours !== undefined
                                  ? summary.currentMonthTotalHours
                                  : "00:00"}{" "}
                              </span>
                            </p>
                            <span data-translate>Time spent</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div class="col-xl-3 col-sm-6 col-12 mt-xl-0 mt-lg-2 mt-md-2">
                  <div class="card bg-light border-0 p-2 rounded-3">
                    <div class="card-content">
                      <div class="card-body py-1 px-1">
                        <div className="text-end">
                          <img
                            src={
                              (studentStatus?.progress?.currentMonthprogress
                                ?.percentage || 0) >
                                (studentStatus?.progress?.previousoverallProgress
                                  ?.percentage || 0)
                                ? Up_Arrow
                                : Down_Arrow
                            }
                            alt="Progress Trend"
                          />
                          <span
                            className={`
            ms-1 fs-5 
            ${(studentStatus?.progress?.currentMonthprogress?.percentage || 0) >
                                (studentStatus?.progress?.previousoverallProgress?.percentage ||
                                  0)
                                ? "text-success"
                                : "text-danger"
                              }`}
                            style={{ background: "transparent" }}
                          >
                            {studentStatus?.progress?.overallProgress?.scoreOutOf10?.toFixed(
                              1
                            ) || "0.0"}
                          </span>
                        </div>
                        <div class="media d-flex justify-content-around">
                          <div class="align-self-center icon-cards-red">
                            <i class="fa-solid fa-chart-line text-white fs-3"></i>
                          </div>
                          <div class="media-body text-right">
                            <p className="mb-0">
                              <span
                                className="fs-4 text-danger fw-semibold"
                                style={{ background: "transparent" }}
                              >
                                {studentStatus?.progress?.currentMonthprogress?.percentage.toFixed(
                                  1
                                ) || "0.0"}
                              </span>
                            </p>
                            <span data-translate>Progress</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Assessment */}
                <div class="col-xl-3 col-sm-6 col-12 mt-xl-0 mt-lg-2 mt-md-2">
                  <div class="card bg-light border-0 p-2 rounded-3">
                    <div class="card-content">
                      <div class="card-body py-1 px-1">
                        <div className="text-end">
                          <img
                            src={
                              (studentStatus?.Assessment?.overallAssessment
                                ?.scoreOutAssementOf10 || 0) >
                                (studentStatus?.Assessment
                                  ?.previousoverallAssessment
                                  ?.monthAssessmentCount || 0)
                                ? Up_Arrow
                                : Down_Arrow
                            }
                            alt="Assessment Trend"
                          />
                          <span
                            className={`
            ms-1 fs-5 
            ${(studentStatus?.Assessment?.overallAssessment
                                ?.scoreOutAssementOf10 || 0) >
                                (studentStatus?.Assessment?.previousoverallAssessment
                                  ?.monthAssessmentCount || 0)
                                ? "text-success"
                                : "text-danger"
                              }`}
                            style={{ background: "transparent" }}
                          >
                            {studentStatus?.Assessment?.overallAssessment
                              ?.totalTestsAssement || "0"}
                          </span>
                        </div>
                        <div class="media d-flex justify-content-around">
                          <div class="align-self-center icon-cards-green">
                            <i class="fa-solid fa-clipboard text-white fs-3"></i>
                          </div>
                          <div class="media-body text-right">
                            <p className="mb-0">
                              <span
                                className="fs-4 text-success fw-semibold"
                                style={{ background: "transparent" }}
                              >
                                {studentStatus?.Assessment
                                  ?.currentMonthAssessment
                                  ?.monthAssessmentCount || "0"}
                              </span>
                            </p>
                            <span data-translate>Assessment</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reward Points */}
                <div class="col-xl-3 col-sm-6 col-12 mt-xl-0 mt-lg-2 mt-md-2">
                  <div class="card bg-light border-0 p-2 rounded-3">
                    <div class="card-content">
                      <div class="card-body py-1 px-1">
                        <div className="text-end">
                          <img
                            src={
                              (studentStatus?.RewardPoint?.currentMonthRewardPoints?.monthlyPoints || 0) >
                                (studentStatus?.RewardPoint?.previousoverallRewardPoints?.scoreOutOf10 || 0)
                                ? Up_Arrow
                                : Down_Arrow
                            }
                            alt="Reward Trend"
                          />
                          <span
                            className={`
              ms-1 fs-5 
              ${(studentStatus?.RewardPoint?.currentMonthRewardPoints?.monthlyPoints || 0) >
                                (studentStatus?.RewardPoint?.previousoverallRewardPoints?.scoreOutOf10 || 0)
                                ? "text-success"
                                : "text-danger"
                              }`}
                            style={{ background: "transparent" }}
                          >
                            {studentStatus?.RewardPoint?.currentMonthRewardPoints?.monthlyPoints || "0"}
                          </span>
                        </div>
                        <div class="media d-flex justify-content-around">
                          <div class="align-self-center icon-cards-yellow">
                            <i class="fa-solid fa-gift text-white fs-3"></i>
                          </div>
                          <div className="media-body text-right">
                            <p className="mb-0">
                              <span
                                className="fs-4 text-warning fw-semibold"
                                style={{ background: "transparent" }}
                              >
                                {studentStatus?.RewardPoint?.overallRewardPoints?.totalPoints
                                  ?.toString()
                                  .padStart(3, "0") || "000"}
                              </span>
                            </p>
                            <span onClick={setTriggerFunction} data-translate>
                              Reward points
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="row">
                  {/* topper's Table */}
                  <div className="col-xl-6 col-lg-12">
                    <div className="card border-0 bg-light">
                      <div className="card-header d-flex justify-content-between align-items-center">
                        <p className="mb-0 fw-semibold">
                          {" "}
                          <span data-translate>Ranking</span>
                        </p>
                        <div className="d-flex">
                          <Link
                            // to="/toppers-list"
                            to="/rank"
                            className="small text-decoration-none rounded-2 py-1 small fw-semibold btn-custom"
                          >
                            <span data-translate> View All</span>
                          </Link>
                        </div>
                      </div>
                      <div className="table-responsive border-0 ">
                        <table className="table table-striped mb-0">
                          <thead className="table-dark">
                            <tr className="bg-light text-dark">
                              <th className="p-2 text-dark small text-center">
                                <span data-translate>Rank</span>
                              </th>
                              <th className="p-2 text-dark small text-center">
                                <span data-translate> Name</span>
                              </th>
                              <th className="p-2 text-dark small text-center">
                                <span data-translate>School Name</span>
                              </th>
                              <th className="p-2 text-dark small text-center">
                                <span data-translate>Points</span>
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {/* Current User Row */}
                            {rankingLoading ? (
                              <tr>
                                <td colSpan="6" className="text-center">
                                  <div className="spinner-border" role="status">
                                    <span className="visually-hidden">
                                      Loading...
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            ) : top_student_ranking_list.length === 0 ? (
                              <tr>
                                <td
                                  colSpan="4"
                                  className="text-center py-3 text-muted"
                                >
                                  <p>No ranking data found.</p>
                                </td>
                              </tr>
                            ) : (
                              Current_Student && (
                                <tr style={{ background: "#345CE9" }}>
                                  <td className="text-center text-white fw-semibold align-middle p-2">
                                    {Current_Student.rank}
                                  </td>
                                  <td className="text-white fw-semibold align-items-center gap-2 p-2">
                                    <ImageWithFallback
                                      src={Current_Student.profileImage}
                                      alt="Profile"
                                      className="rounded-2 me-2"
                                      style={{
                                        border: "2px solid #FFBF00",
                                        width: "24px",
                                        height: "26px",
                                      }}
                                    />
                                    <span className="ms-1" data-translate data-original={Current_Student.nameOriginal}>
                                      {Current_Student.name}
                                    </span>
                                    <span data-original="You">(You)</span>
                                  </td>
                                  <td
                                    className="text-center text-white fw-semibold align-middle p-2"
                                    data-original={
                                      Current_Student.schoolOriginal
                                    }
                                    data-translate
                                  >
                                    {Current_Student.school}
                                  </td>
                                  <td className="text-center text-warning fw-semibold fs-6 align-middle p-2">
                                    {Current_Student.points}
                                  </td>
                                </tr>
                              )
                            )}

                            {/* Top Students Ranking List */}
                            {top_student_ranking_list.length > 0 &&
                              top_student_ranking_list.map((student, index) => (
                                <tr
                                  key={index}
                                  style={{
                                    background: getRowBackground(student.rank),
                                  }}
                                >
                                  <td className="text-center fw-semibold align-middle p-2">
                                    <div className="d-flex align-items-center justify-content-center gap-2">
                                      <span>{student.rank}</span>
                                      {student.rank === 1 && (
                                        <img
                                          src="/images/dashboard/rank_1.png"
                                          alt=""
                                          className="rounded-2"
                                        />
                                      )}
                                      {student.rank === 2 && (
                                        <img
                                          src="/images/dashboard/rank_2.png"
                                          alt=""
                                          className="rounded-2"
                                        />
                                      )}
                                      {student.rank === 3 && (
                                        <img
                                          src="/images/dashboard/rank_3.png"
                                          alt=""
                                          className="rounded-2"
                                        />
                                      )}
                                    </div>
                                  </td>
                                  <td className="fw-semibold align-items-center gap-2 p-2">
                                    <ImageWithFallback
                                      src={student.profileImage}
                                      alt="Profile"
                                      className="rounded-2 me-2"
                                      style={{
                                        border: "2px solid #FFBF00",
                                        width: "24px",
                                        height: "26px",
                                      }}
                                    />
                                    <span
                                      className="ms-1"
                                      data-original={student.nameOriginal}
                                      data-translate
                                    >
                                      {student.name}
                                    </span>
                                  </td>

                                  <td
                                    className="text-center fw-semibold align-middle p-2"
                                    data-original={student.schoolOriginal}
                                    data-translate
                                  >
                                    {student.school}
                                  </td>
                                  <td
                                    className={`text-center fw-semibold fs-6 align-middle p-2 ${student.points > 500
                                      ? "text-success"
                                      : "text-warning"
                                      }`}
                                  >
                                    {student.points}
                                    {student.points > 1000 && (
                                      <span className="ms-2 badge bg-success">
                                        Top Scorer
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              ))}

                            {/* { top_student_ranking_list.length === 0 && (
                              <tr>
                                <td colSpan="4" className="text-center" data-translate>
                                  No details found
                                </td>
                              </tr>
                            )} */}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  {/* Time Spent Section */}
                  <div className="col-xl-6 col-lg-12">
                    <div className="card p-4 shadow-sm rounded bg-light border-0">
                      <div className="d-flex justify-content-between align-items-baseline mb-3">
                        <div>
                          <h5>
                            <span data-translate>Time spent</span>
                          </h5>
                          <p className="mb-1 text-muted">
                            <span data-translate>Total Hours</span>
                          </p>
                        </div>

                        <div className="d-flex gap-2">
                          <Form.Select
                            size="sm"
                            value={newmonth}
                            onChange={(e) => setNewMonth(e.target.value)}
                          >
                            {months.map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </Form.Select>

                          <Form.Control
                            type="number"
                            size="sm"
                            value={newyear}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10);
                              if (val >= 2025 && val <= 2100) {
                                setNewYear(val);
                              }
                            }}
                            style={{ width: "80px" }}
                            min={2025}
                            max={2100}
                          />
                        </div>
                      </div>

                      <div style={{ height: "250px", display: "flex", position: "relative" }}>
                        {/* Fixed Y-axis */}
                        <div
                          style={{
                            width: "70px",
                            height: "100%",
                            backgroundColor: "#f8f9fa",
                            borderRight: "1px solid #dee2e6",
                            position: "relative",
                            flexShrink: 0,
                          }}
                        >
                          {/* Y-axis labels - adjusted upward by reducing the top percentage */}
                          {[24, 20, 16, 12, 8, 4, 0].map((value, index) => (
                            <div
                              key={value}
                              style={{
                                position: "absolute",
                                top: `${(index / 6) * 70}%`, // Changed from 5 + (index/6)*75 to (index/6)*80
                                right: "10px",
                                fontSize: "12px",
                                color: "#6c757d",
                                fontWeight: "400",
                                transform: "translateY(-50%)",
                              }}
                            >
                              {value}h
                            </div>
                          ))}

                          {/* Y-axis title */}
                          <div
                            style={{
                              position: "absolute",
                              left: "5px",
                              top: "50%",
                              transform: "translateY(-50%) rotate(-90deg)",
                              fontSize: "14px",
                              color: "#495057",
                              fontWeight: "500",
                              transformOrigin: "center",
                            }}
                          >
                            Hours
                          </div>

                          {/* Y-axis tick marks - adjusted to match new label positions */}
                          {[24, 20, 16, 12, 8, 4, 0].map((value, index) => (
                            <div
                              key={index}
                              style={{
                                position: "absolute",
                                top: `${(index / 6) * 70}%`, // Matched with label positions
                                right: "0",
                                width: "5px",
                                height: "1px",
                                backgroundColor: "#dee2e6",
                                zIndex: 1,
                              }}
                            />
                          ))}
                        </div>

                        {/* Scrollable chart area */}
                        <div
                          style={{
                            flex: 1,
                            height: "100%",
                            overflow: "hidden",
                            position: "relative",
                          }}
                        >
                          <div
                            ref={chartScrollRef}
                            style={{
                              width: "100%",
                              height: "100%",
                              overflowX: "auto",
                              overflowY: "hidden",
                              scrollbarWidth: "none",
                              msOverflowStyle: "none",
                            }}
                            className="hide-scrollbar"
                          >
                            <div
                              style={{
                                minWidth: `${formattedGraphData?.length * 100}px`,
                                height: "100%",
                                position: "relative",
                              }}
                            >
                              {/* Horizontal grid lines - adjusted to match new Y-axis positions */}
                              {[24, 20, 16, 12, 8, 4, 0].map((value, index) => (
                                <div
                                  key={index}
                                  style={{
                                    position: "absolute",
                                    top: `${(index / 6) * 55}%`, // Matched with Y-axis positions
                                    left: "0",
                                    right: "0",
                                    height: "1px",
                                    backgroundColor: "rgba(0,0,0,0.1)",
                                    zIndex: 0,
                                  }}
                                />
                              ))}

                              {/* Chart with adjusted padding to move content up */}
                              <Line
                                data={newLineData}
                                options={{
                                  responsive: true,
                                  maintainAspectRatio: false,
                                  interaction: {
                                    mode: "index",
                                    intersect: false,
                                  },
                                  plugins: {
                                    legend: {
                                      position: "top",
                                    },
                                    tooltip: {
                                      callbacks: {
                                        title: (tooltipItems) => {
                                          return `Date: ${tooltipItems[0].label}`;
                                        },
                                        label: (context) => {
                                          return `Time Spent: ${context.parsed.y}h`;
                                        },
                                      },
                                    },
                                  },
                                  elements: {
                                    point: {
                                      radius: 4,
                                      hoverRadius: 6,
                                    },
                                  },
                                  layout: {
                                    padding: {
                                      left: 0,
                                      right: 20,
                                      top: 10,
                                      bottom: 10,
                                    }
                                  },
                                  scales: {
                                    x: {
                                      ticks: {
                                        autoSkip: false,
                                        maxRotation: 0,  // Set to 0 for horizontal labels
                                        minRotation: 0,  // Set to 0 for horizontal labels
                                      },
                                      grid: {
                                        display: false,
                                      },
                                    },
                                    y: {
                                      display: false,
                                      beginAtZero: true,
                                      min: 0,
                                      max: 24,
                                    },
                                  },
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              <div className="mt-4">
                <div className="row">
                  {/* Performance Section */}
                  <div className="col-xl-4 col-lg-6 mt-xl-0 mt-lg-2 mt-md-2">
                    <div className="card p-4 shadow-sm rounded text-start bg-light border-0">
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <h5 className="mb-0">
                          <span data-translate>Performance</span>
                        </h5>

                      </div>

                      <div className="d-flex flex-column align-items-center">
                        <div
                          style={{
                            width: "100%",
                            position: "relative",
                            minHeight: "300px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          {performanceData?.percentage !== null &&
                            performanceData?.percentage !== undefined ? (
                            <>
                              {/* Gauge with improved positioning */}
                              <div className="position-relative w-100" style={{ maxWidth: "580px", height: "220px" }}>
                                <GaugeChart
                                  id="performance-gauge"
                                  nrOfLevels={24}
                                  arcsLength={[0.15, 0.15, 0.2, 0.25, 0.25]}
                                  colors={[
                                    "#ff4d4f",  // Red - Poor
                                    "#fa8c16",  // Orange - Below Average
                                    "#faad14",  // Yellow - Average
                                    "#52c41a",  // Green - Good
                                    "#389e0d",  // Dark Green - Excellent
                                  ]}
                                  arcWidth={0.25}
                                  percent={performanceData.percentage / 100}
                                  needleColor="#1d39c4"
                                  needleBaseColor="#8c8c8c"
                                  textColor="#262626"
                                  animate={true}
                                  animateDuration={2000}
                                  cornerRadius={4}
                                  style={{ width: "100%", height: "100%" }}
                                  formatTextValue={(value) => `${(value * 100).toFixed(1)}%`}
                                  hideText={false}
                                />

                                {/* Current score badge */}

                              </div>

                              {/* Performance level indicators - improved layout */}
                              <div className="d-flex flex-wrap justify-content-center gap-2 mt-4 w-100 px-2">
                                {[
                                  { label: "Poor", color: "#ff4d4f", icon: "bi-emoji-frown" },
                                  { label: "Below Avg", color: "#fa8c16", icon: "bi-emoji-neutral" },
                                  { label: "Average", color: "#faad14", icon: "bi-emoji-expressionless" },
                                  { label: "Good", color: "#52c41a", icon: "bi-emoji-smile" },
                                  { label: "Excellent", color: "#389e0d", icon: "bi-emoji-heart-eyes" }
                                ].map((item) => (
                                  <div
                                    key={item.label}
                                    className="d-flex flex-column align-items-center"
                                    style={{ width: "18%", minWidth: "70px" }}
                                  >
                                    <div className="bg-white p-2 rounded-circle mb-1 shadow-sm" style={{ border: `2px solid ${item.color}` }}>
                                      <i className={`bi ${item.icon} fs-5`} style={{ color: item.color }}></i>
                                    </div>
                                    <span
                                      className="text-center small fw-medium"
                                      style={{ color: item.color }}
                                    >
                                      {item.label}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {/* Additional metrics - improved card layout */}

                            </>
                          ) : (
                            /* Empty state with improved design */
                            <div className="d-flex flex-column align-items-center justify-content-center text-center p-4">
                              <div className="bg-light bg-opacity-25 p-5 rounded-circle mb-4">
                                <i className="bi bi-graph-up fs-1 text-muted"></i>
                              </div>
                              <h5 className="text-dark mb-2">No Performance Data</h5>
                              <p className="text-muted mb-4" style={{ maxWidth: "300px" }}>
                                Currently there's no performance data available for display
                              </p>
                              <button className="btn btn-outline-primary rounded-pill px-4">
                                <i className="bi bi-arrow-clockwise me-2"></i>
                                Refresh Data
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-xl-8 col-lg-12">
                    <div className="card p-2 shadow-sm rounded bg-light border-0">
                      <div className="d-flex justify-content-between align-items-baseline">
                        <div className="d-flex justify-content-between align-items-baseline">
                          <h6 className="fw-bold my-auto">
                            <span data-translate>Recent Activity</span>
                          </h6>
                        </div>
                        <div className="text-center">
                          <button
                            onClick={() => navigate("/student/recent-activity")}
                            className="btn px-3 me-2 py-2"
                            style={{
                              background: "#170645",
                              color: "#fff",
                              fontSize: "13px",
                            }}
                          >
                            <span data-translate>
                              <span data-translate> View All</span>
                            </span>
                          </button>
                        </div>
                      </div>

                      <table className="table table-border table-striped-columns mt-3">
                        <thead>
                          <tr>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>S. No</span>
                            </th>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>Syllabus</span>
                            </th>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>Chapter</span>
                            </th>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>Assessments</span>
                            </th>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>Completed</span>
                            </th>
                            <th style={{ fontSize: "14px" }} className="px-1">
                              <span data-translate>Progress</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {testDataLoading ? (
                            <tr>
                              <td colSpan="6" className="text-center">
                                <div className="spinner-border" role="status">
                                  <span className="visually-hidden">
                                    Loading...
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ) : testData && testData.length === 0 ? (
                            <tr>
                              <td colSpan="6" className="text-center">
                                <span data-translate data-original="No data available">No data available</span>
                              </td>
                            </tr>
                          ) : (
                            testData &&
                            testData.map((test, index) => (
                              <tr key={index}>
                                <td
                                  className="text-start"
                                  style={{ fontSize: "13px" }}
                                >
                                  <span>{index + 1}</span>
                                </td>
                                <td
                                  className="text-start"
                                  style={{ fontSize: "13px" }}
                                >
                                  <div className="d-flex align-items-center">
                                    {test.subjectId?.fileUploadImg && (
                                      <img
                                        src={test.subjectId.fileUploadImg}
                                        alt={test.subjectId?.title || "Subject"}
                                        className="rounded-circle me-2"
                                        width="30"
                                        height="30"
                                      />
                                    )}
                                    <span
                                      data-translate
                                      data-original={
                                        test?.subjectId?.titleOriginal
                                      }
                                    >
                                      {test.subjectId?.title || "N/A"}
                                    </span>
                                  </div>
                                </td>
                                <td
                                  className="text-start"
                                  style={{ fontSize: "13px" }}
                                >
                                  <span
                                    data-translate
                                    data-original={
                                      test?.chapterId?.chapterNameOriginal
                                    }
                                  >
                                    {test.chapterId?.chapterName || "N/A"}
                                  </span>
                                </td>
                                <td
                                  className="text-start"
                                  style={{ fontSize: "13px" }}
                                >
                                  {test.results?.length || 0}
                                </td>
                                <td
                                  className="text-start text-success"
                                  style={{ fontSize: "13px" }}
                                >
                                  {Math.round(test.obtainedMarks || 0)}/
                                  {test.totalMarks || 0}
                                </td>
                                <td className="text-center align-middle p-2">
                                  <PointsProgress value={test.percentage} />
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        show={showActivityModal}
        onHide={closeActivityModal}
        backdrop="static"
        centered
      >
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in{" "}
          <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>


      <style>
        {`
        .gender-option {
  border: 1px solid #ccc;
  background-color: #f8f9fa;
  color: #6c757d;
  cursor: pointer;
  font-weight: 500;
  transition: 0.3s ease;
}

.gender-option.active {
  border-color: #070759;
  background-color: #e6e9ff;
  color: #070759;
}

.profile-pic-wrapper {
  width: 120px;
  height: 120px;
  overflow: hidden;
  border-radius: 50%;
}

.profile-pic {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.skip-link {
  color: #000;
  font-weight: 500;
}

@media (max-width: 576px) {
  .profile-pic-wrapper {
    width: 100px;
    height: 100px;
  }
}
.modal-footer{
flex-wrap: nowrap !important;
}
`}
      </style>
    </>
  );
};

export default Dashboard;
