import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../../styles/dashboard.css";

// Dummy user image and crowns
import user from "../../../assets/images/rank/rank-user.jpg";
import crown1 from "../../../assets/images/rank/gold-crown.png";
import crown2 from "../../../assets/images/rank/silver-crown.png";
import crown3 from "../../../assets/images/rank/bronze-crown.png";
import rank1 from "../../../assets/images/rank/1st.png";
import rank2 from "../../../assets/images/rank/2nd.png";
import rank3 from "../../../assets/images/rank/3rd.png";
import { useAuth } from "../../../hooks/AuthContext.jsx";
import { FaSpinner } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  get_student_status,
  student_dashboard_progress,
} from "../../../api_services/apiService.js";
import {
  fetchUserActivityGraph,
  fetchUserActivitySummary,
} from "../../../redux/student/userActivity.js";
import { Get_student_top_ranking_list } from "../../../redux/student/student_dashboard_Slice.js";
import { Link, useNavigate } from "react-router-dom";
import {
  get_student_reward,
  get_student_test_performance_details,
} from "../../../redux/student/testSlice.js";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import GaugeChart from "react-gauge-chart";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";

// Register required Chart.js components

const Student_Dashboard = () => {
  const { t } = useTranslation();
  const { translations } = useSelector((state) => state.language);
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [studentStatus, setStudentStatus] = useState(null);
  const [currentUser, setCurrentUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [testData, setTestData] = useState([]);
  const [testDataLoading, setTestDataLoading] = useState(true);
  const [newmonth, setNewMonth] = useState("");
  const [newyear, setNewYear] = useState("");
  const [performanceLoading, setPerformanceLoading] = useState(true);
  const [performanceData, setPerformanceData] = useState({
    percentage: null,
    month: "",
    count: 0,
  });
  const [rewardPoint, setRewardPoint] = useState(
    localStorage.total_reward_point
  );

  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const {
    graphInfo,
    summary,
    loading: activityLoading,
    error: activityError,
  } = useSelector((state) => state.userActivity);
  console.log("Graph Info", graphInfo);
  const {
    student_top_ranking_list,
    loading: rankingLoading,
    error: rankingError,
  } = useSelector((state) => state.student_dashboard);

  const getYAxisTicks = (maxValue) => {
    const step = 4;
    const roundedMax = Math.ceil(maxValue / step) * step;
    const ticks = [];
    for (let i = 0; i <= roundedMax; i += step) {
      ticks.push(i);
    }
    return ticks;
  };

  const chartScrollRef = useRef(null);

  const scrollRef = useRef(null);
  let isDragging = false;
  let startX;
  let scrollLeft;

  ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Filler
  );

  const handleMouseDown = (e) => {
    isDragging = true;
    scrollRef.current.classList.add("dragging");
    startX = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft = scrollRef.current.scrollLeft;

    // Prevent text selection during drag
    e.preventDefault();
    document.body.style.userSelect = "none";
  };

  const handleMouseLeave = () => {
    isDragging = false;
    scrollRef.current.classList.remove("dragging");
    document.body.style.userSelect = "auto";
  };

  const handleMouseUp = () => {
    isDragging = false;
    scrollRef.current.classList.remove("dragging");
    document.body.style.userSelect = "auto";
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // scroll speed
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const formatPoints = (points) => {
    if (points >= 1000) {
      return (points / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    }
    return points.toString();
  };

  const dummyRankData = [
    {
      name: "YOU",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      points: 1500,
      rank: 1,
      crown: 1,
    },
  ];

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

  const getColor = (value) => {
    if (value >= 70) return "#28a745";
    if (value >= 50) return "#ffc107";
    return "#dc3545";
  };

  useEffect(() => {
    const get_student_reward_point_list = async () => {
      setLoading(true);
      try {
        const response = await dispatch(get_student_reward());

        if (response?.payload?.statusCode === 201) {
          const rewardPoints = response.payload.rewardPoints;
          setRewardPoint(rewardPoints);
          localStorage.setItem("total_reward_point", rewardPoints);
        } else {
          console.error("Failed to fetch test details:", response);
        }
      } catch (error) {
        console.error("Error fetching test details:", error);
      }
      // setLoading(false);
    };

    get_student_reward_point_list();
  }, [dispatch]);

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

  // Graph Data - login activity

  useEffect(() => {
    const currentDate = new Date();
    const currentMonthIndex = currentDate.getMonth();
    const currentMonth = months[currentMonthIndex];
    const currentYear = currentDate.getFullYear();

    // Set default values just once
    setNewMonth(currentMonth);
    setNewYear(currentYear);
  }, []); // empty deps so it only runs once

  useEffect(() => {
    if (!newmonth || !newyear || !user?._id) return;
    dispatch(
      fetchUserActivityGraph({
        userId: user._id,
        month: newmonth,
        year: newyear,
      })
    );
  }, [newmonth, newyear, user?._id, dispatch]);

  const formattedGraphData = graphInfo?.data?.map((item, index) => {
    const parts = item.date.split("-"); // ['YYYY', 'MM', 'DD']
    const formattedDate = `${parts[2]}-${parts[1]}`; // 'DD-MM'

    return {
      name: formattedDate,
      totalWorkingHours: item.totalTime || 0,
    };
  });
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

  // PERFORMANCE GRAPH

  const fetchPerformance = async () => {
    setLoading(true);
    try {
      const response = await student_dashboard_progress({ month, year });
      console.log("fbdnms,z", response);
      if (response.status === "success") {
        setPerformanceData({
          percentage: response.data.currentMonth.percentage / 100,
          month: response.data.currentMonth.month,
          count: response.data.currentMonth.count,
        });
      } else {
        setPerformanceData({
          percentage: null,
          month: "",
          count: 0,
        });
      }
    } catch (err) {
      setPerformanceData({
        percentage: null,
        month: "",
        count: 0,
      });
    } finally {
      setLoading(false);
      setPerformanceLoading(false);
    }
  };

  useEffect(() => {
    if (month && year) {
      fetchPerformance();
    }
  }, [month, year]);

  useEffect(() => {
    const currentDate = new Date();
    setMonth(String(currentDate.getMonth() + 1).padStart(2, "0"));
    setYear(String(currentDate.getFullYear()));
  }, []);

  useEffect(() => {
    const getPerformance = async () => {
      const date = new Date().toISOString().split("T")[0];
      const dashboardStatus = await get_student_status({ date: date });
      setStudentStatus(dashboardStatus.data);
    };
    getPerformance();
  }, []);

  // Login Time widget
  useEffect(() => {
    let apiFetched = false;
    if (!user?._id || apiFetched === true) return;
    const data = {
      userId: user?._id,
    };
    dispatch(fetchUserActivitySummary(data));
    apiFetched = true;
  }, [dispatch, user]);

  //  Ranking List

  useEffect(() => {
    if (!user) return;
    const formData = new FormData();
    formData.append("boardId", user?.student_board_id);
    formData.append("gradeId", user?.student_grade_id);
    formData.append("studentId", user?._id);
    formData.append("page", "1");
    formData.append("limit", "4");
    dispatch(Get_student_top_ranking_list(formData));
  }, [dispatch, user]);

  useEffect(() => {
    if (
      !student_top_ranking_list ||
      student_top_ranking_list.length === 0 ||
      !user
    )
      return;
    setCurrentUser(
      student_top_ranking_list.find((user) => user.studentId === user?._id) ||
        {}
    );
  }, [student_top_ranking_list, user]);

  // Get Performance Graph Data
  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const response = await dispatch(get_student_test_performance_details());
        console.log("perfrdcbcdnc", response);
        if (response?.payload?.statusCode === 201) {
          let lastFiveSorted = response.payload.data
            .slice(-5)
            .sort((a, b) => b._id.toString().localeCompare(a._id.toString()));

          setTestData([...testData.slice(0, -5), ...lastFiveSorted]);
          console.log("testData", [
            ...testData.slice(0, -5),
            ...lastFiveSorted,
          ]);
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
    if (chartScrollRef.current && formattedGraphData?.length > 0) {
      const today = new Date();
      const currentDay = String(today.getDate()).padStart(2, "0");
      const currentMonth = String(today.getMonth() + 1).padStart(2, "0");
      const todayKey = `${currentDay}-${currentMonth}`; // Format: "DD-MM"

      const selectedMonthIndex = months.indexOf(newmonth);
      const isCurrentMonth =
        selectedMonthIndex === today.getMonth() &&
        parseInt(newyear) === today.getFullYear();

      if (isCurrentMonth) {
        const todayIndex = formattedGraphData.findIndex(
          (item) => item.name === todayKey
        );

        if (todayIndex !== -1) {
          const startIndex = Math.max(0, todayIndex - 4); // Show last 5 days
          setTimeout(() => {
            chartScrollRef.current.scrollLeft = startIndex * 100;
          }, 0);
        }
      } else {
        setTimeout(() => {
          chartScrollRef.current.scrollLeft = 0;
        }, 0);
      }
    }
  }, [formattedGraphData, newmonth, newyear, user]);

  const yMaxValue =
    formattedGraphData && formattedGraphData.length > 0
      ? Math.max(
          ...formattedGraphData.map((item) => item.totalWorkingHours || 0)
        )
      : 0;
  const step = 4;
  const yAxisTicks = getYAxisTicks(yMaxValue);
  const maxY = yAxisTicks[yAxisTicks.length - 1];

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
  }, [translations]);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-3 mb-0 mb-md-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="d-flex justify-content-center flex-wrap gap-4 py-3"
            >
              {/* Profile Card */}
              <motion.div
                initial={{ x: -100, opacity: 0, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-4 text-white text-center py-3 px-4 profile-dashboard-responsive"
                style={{
                  width: "250px",
                  background: "#070759",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  border: "2px solid #fff",
                }}
              >
                <div className="d-none d-lg-block">
                  <motion.img
                    src={
                      user?.student_profile_img ||
                      "https://randomuser.me/api/portraits/women/44.jpg"
                    }
                    alt="Amelia"
                    className="rounded-circle mb-3"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      border: "3px solid #fff",
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                  />
                  <h5 className="mb-2 small profile-dashboard-responsive-text">
                    {user?.first_name}{" "}
                    {user?.last_name || (
                      <FaSpinner className="animate-spin mx-2" />
                    )}
                  </h5>
                  <div className="bg-white rounded-3 p-2">
                    <p
                      className="mb-1 fw-semibold small"
                      style={{ color: "#070759" }}
                    >
                      <span>Grade :</span>{" "}
                      {user?.student_grade_name || (
                        <FaSpinner className="animate-spin mx-2" />
                      )}
                    </p>
                    <div
                      style={{
                        height: "1px",
                        backgroundColor: "#cfcfcf",
                        width: "80%",
                        opacity: 0.5,
                        margin: "6px auto",
                      }}
                    ></div>
                    <p className="mb-0 small" style={{ color: "#070759" }}>
                      {user?.student_school_name || (
                        <FaSpinner className="animate-spin mx-2" />
                      )}
                    </p>
                  </div>
                </div>
                <div className="d-block d-lg-none d-flex justify-content-evenly">
                  <div>
                    <motion.img
                      src={
                        user?.student_profile_img ||
                        "https://randomuser.me/api/portraits/women/44.jpg"
                      }
                      alt="Amelia"
                      className="rounded-circle mb-3"
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        border: "3px solid #fff",
                      }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.3,
                        type: "spring",
                        stiffness: 100,
                      }}
                    />
                    <h5 className="mb-2 small profile-dashboard-responsive-text">
                      {user?.first_name}{" "}
                      {user?.last_name || (
                        <FaSpinner className="animate-spin mx-2" />
                      )}
                    </h5>
                  </div>

                  <div className="bg-white rounded-3 p-2 align-content-center">
                    <p
                      className="mb-1 fw-semibold small"
                      style={{ color: "#070759" }}
                    >
                      <span>Grade :</span>{" "}
                      {user?.student_grade_name || (
                        <FaSpinner className="animate-spin mx-2" />
                      )}
                    </p>
                    <div
                      style={{
                        height: "1px",
                        backgroundColor: "#cfcfcf",
                        width: "80%",
                        opacity: 0.5,
                        margin: "6px auto",
                      }}
                    ></div>
                    <p className="mb-0 small" style={{ color: "#070759" }}>
                      {user?.student_school_name || (
                        <FaSpinner className="animate-spin mx-2" />
                      )}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Stats Card */}
              <motion.div
                initial={{ x: 100, opacity: 0, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
                whileHover={{ scale: 1.01 }}
                className="d-flex justify-content-between align-items-center flex-wrap gap-4 rounded-4 py-3 px-4"
                style={{
                  background: "linear-gradient(to bottom, #f0f4ff, #fff9ec)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  flex: 1,
                  minWidth: "600px",
                }}
              >
                <StatItem
                  iconImg="/assets/images/jar/clock.gif"
                  value={
                    summary?.currentMonthTotalHours !== undefined
                      ? (() => {
                          const matches =
                            summary.currentMonthTotalHours.match(
                              /(\d+)h\s*(\d+)m/
                            );
                          if (matches) {
                            const hours = matches[1].padStart(2, "0");
                            const minutes = matches[2].padStart(2, "0");
                            return `${hours}:${minutes}`;
                          } else {
                            return "00:00";
                          }
                        })()
                      : "00:00"
                  }
                  label={
                    <span data-translate data-original="Time Spent">
                      Time Spent
                    </span>
                  }
                  suffix="Hrs"
                  color="#1f41c9"
                />
                <Divider />
                <StatItem
                  iconImg="/assets/images/jar/bar.gif"
                  value={
                    studentStatus?.progress?.currentMonthprogress?.percentage.toFixed(
                      1
                    ) || "0.0"
                  }
                  label={
                    <span data-translate data-original="Progress">
                      Progress
                    </span>
                  }
                  color="crimson"
                />
                <Divider />
                <StatItem
                  iconImg="/assets/images/jar/report.gif"
                  value={`${
                    studentStatus?.Assessment?.currentMonthAssessment
                      ?.monthAssessmentCount || "0"
                  }`}
                  label={
                    <span data-translate data-original="Assessments">
                      Assessments
                    </span>
                  }
                  color="seagreen"
                />
                <Divider />
                <StatItem
                  iconImg="/assets/images/jar/coin.gif"
                  value={rewardPoint}
                  label={
                    <span data-translate data-original="Reward Points">
                      Reward Points
                    </span>
                  }
                  color="goldenrod"
                />
              </motion.div>
            </motion.div>
            <div
              style={{ position: "relative" }}
              onClick={() => navigate("/rank")}
            >
              <p className="fw-bold text-uppercase small">SCORE BOARD</p>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  position: "absolute",
                  top: "0",
                  right: "0",
                  padding: "8px 20px",
                  backgroundColor: "#06103B",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                <span data-translate>View All</span>
              </motion.div>
            </div>
            {/* Leaderboard Section */}
            <motion.div
              ref={scrollRef}
              className="scroll-wrapper d-flex gap-3 px-0"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              style={{
                cursor: isDragging ? "grabbing" : "grab",
                overflowX: "auto",
                scrollBehavior: "smooth",
                scrollbarWidth: "none", // Firefox
                msOverflowStyle: "none", // IE/Edge
                userSelect: "none", // Prevent text selection
              }}
            >
              {rankingLoading ? (
                <div
                  className="card px-3 py-3 text-center rounded-4"
                  style={{
                    minWidth: "180px",
                    border: "3px solid gold",
                    background: "linear-gradient(to bottom, #f0f4ff, #fff9ec)",
                    scrollSnapAlign: "center",
                    userSelect: "none",
                    pointerEvents: isDragging ? "none" : "auto",
                  }}
                >
                  <div className="fw-bold mb-4">
                    Rank: <FaSpinner className="animate-spin mx-2" />
                  </div>
                  <div className="position-relative mb-2">
                    {dummyRankData.crown && (
                      <>
                        <img
                          src={
                            dummyRankData.crown === 1
                              ? crown1
                              : dummyRankData.crown === 2
                              ? crown2
                              : crown3
                          }
                          alt="crown"
                          className="position-absolute"
                          style={{
                            width: "30px",
                            top: "-15px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            userSelect: "none",
                            pointerEvents: "none",
                          }}
                        />
                        <img
                          src={
                            dummyRankData.crown === 1
                              ? rank1
                              : dummyRankData.crown === 2
                              ? rank2
                              : rank3
                          }
                          alt="rank"
                          className="position-absolute"
                          style={{
                            width: "20px",
                            top: "45px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            userSelect: "none",
                            pointerEvents: "none",
                          }}
                        />
                      </>
                    )}
                  </div>
                  <div className="fw-bold" style={{ fontSize: "14px" }}>
                    {dummyRankData.name}
                  </div>
                  <div
                    className="mt-1 fw-bold"
                    style={{ fontSize: "14px", color: "#000" }}
                  >
                    <img
                      src="/images/coin-gif.gif"
                      alt=""
                      style={{ width: "20px" }}
                    />{" "}
                    {dummyRankData.points}
                  </div>
                </div>
              ) : student_top_ranking_list &&
                student_top_ranking_list.length > 0 ? (
                <>
                  {(() => {
                    const currentUser = student_top_ranking_list.find(
                      (s) => s.studentId === user?._id
                    );
                    const others = student_top_ranking_list
                      .filter((s) => s.studentId !== user?._id)
                      .sort((a, b) => a.rank - b.rank);

                    return (
                      <>
                        {/* Current User First */}
                        {currentUser && (
                          <>
                            <div
                              className="card px-3 py-3 text-center rounded-4"
                              style={{
                                minWidth: "180px",
                                border:
                                  currentUser.rank === 1
                                    ? "3px solid gold"
                                    : currentUser.rank === 2
                                    ? "3px solid silver"
                                    : currentUser.rank === 3
                                    ? "3px solid #cd7f32"
                                    : "3px solid #070759",
                                background:
                                  "linear-gradient(to bottom, #f0f4ff, #fff9ec)",
                                scrollSnapAlign: "center",
                                userSelect: "none",
                                pointerEvents: isDragging ? "none" : "auto",
                              }}
                            >
                              <div className="fw-bold mb-4">
                                {t("dashboard.rank")}: {currentUser.rank}
                              </div>
                              <div className="position-relative mb-2">
                                <img
                                  src={currentUser.profileImage}
                                  alt="user"
                                  className="rounded-circle border border-3"
                                  style={{
                                    width: "60px",
                                    height: "60px",
                                    objectFit: "cover",
                                    userSelect: "none",
                                    pointerEvents: "none",
                                  }}
                                />
                                {currentUser.crown && (
                                  <>
                                    <img
                                      src={
                                        currentUser.crown === 1
                                          ? crown1
                                          : currentUser.crown === 2
                                          ? crown2
                                          : crown3
                                      }
                                      alt="crown"
                                      className="position-absolute"
                                      style={{
                                        width: "30px",
                                        top: "-15px",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        userSelect: "none",
                                        pointerEvents: "none",
                                      }}
                                    />
                                    <img
                                      src={
                                        currentUser.crown === 1
                                          ? rank1
                                          : currentUser.crown === 2
                                          ? rank2
                                          : rank3
                                      }
                                      alt="rank"
                                      className="position-absolute"
                                      style={{
                                        width: "20px",
                                        top: "45px",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        userSelect: "none",
                                        pointerEvents: "none",
                                      }}
                                    />
                                  </>
                                )}
                              </div>
                              <div
                                className="fw-bold"
                                style={{ fontSize: "14px" }}
                              >
                                {t("dashboard.you")}
                              </div>
                              <div
                                className="mt-1 fw-bold"
                                style={{ fontSize: "14px", color: "#000" }}
                              >
                                <img
                                  src="/images/coin-gif.gif"
                                  alt=""
                                  style={{ width: "20px" }}
                                />{" "}
                                {currentUser.points}
                              </div>
                            </div>
                          </>
                        )}

                        {/* Others sorted by rank */}
                        {others.map((userRank, index) => (
                          <div
                            key={index}
                            className="card px-3 py-3 text-center rounded-4"
                            style={{
                              minWidth: "180px",
                              border:
                                userRank.rank === 1
                                  ? "3px solid gold"
                                  : userRank.rank === 2
                                  ? "3px solid silver"
                                  : userRank.rank === 3
                                  ? "3px solid #cd7f32"
                                  : "3px solid #000",
                              background:
                                "linear-gradient(to bottom, #f0f4ff, #fff9ec)",
                              scrollSnapAlign: "center",
                              userSelect: "none",
                              pointerEvents: isDragging ? "none" : "auto",
                            }}
                          >
                            <div className="fw-bold mb-4">
                              {t("dashboard.rank")}: {userRank.rank}
                            </div>
                            <div className="position-relative mb-2">
                              <img
                                src={userRank.profileImage}
                                alt="user"
                                className="rounded-circle border border-3"
                                style={{
                                  width: "60px",
                                  height: "60px",
                                  objectFit: "cover",
                                  userSelect: "none",
                                  pointerEvents: "none",
                                }}
                              />
                              {userRank.crown && (
                                <>
                                  <img
                                    src={
                                      userRank.crown === 1
                                        ? crown1
                                        : userRank.crown === 2
                                        ? crown2
                                        : crown3
                                    }
                                    alt="crown"
                                    className="position-absolute"
                                    style={{
                                      width: "30px",
                                      top: "-15px",
                                      left: "50%",
                                      transform: "translateX(-50%)",
                                      userSelect: "none",
                                      pointerEvents: "none",
                                    }}
                                  />
                                  <img
                                    src={
                                      userRank.crown === 1
                                        ? rank1
                                        : userRank.crown === 2
                                        ? rank2
                                        : rank3
                                    }
                                    alt="rank"
                                    className="position-absolute"
                                    style={{
                                      width: "20px",
                                      top: "45px",
                                      left: "50%",
                                      transform: "translateX(-50%)",
                                      userSelect: "none",
                                      pointerEvents: "none",
                                    }}
                                  />
                                </>
                              )}
                            </div>
                            <div
                              className="fw-bold"
                              style={{ fontSize: "14px" }}
                            >
                              {userRank.name}
                            </div>
                            <div
                              className="mt-1 fw-bold"
                              style={{ fontSize: "14px", color: "#000" }}
                            >
                              <img
                                src="/images/coin-gif.gif"
                                alt=""
                                style={{ width: "20px" }}
                              />{" "}
                              {userRank.points}
                            </div>
                          </div>
                        ))}
                      </>
                    );
                  })()}
                </>
              ) : null}
            </motion.div>

            {/* Start _ End chart */}

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="mt-4">
                <p className="fw-bold text-uppercase small">Reports</p>
                <div className="row g-3">
                  {/* Performance Section */}
                  <div className="col-xl-5 col-lg-12">
                    <div className="card p-4 rounded text-start bg-light" style={{border :'2px solid #efefef'}}>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <p className="mb-0 fw-bold text-uppercase small">
                          <span data-translate>Performance</span>
                        </p>
                      </div>

                      <div className="d-flex flex-column align-items-center">
                        <div
                          style={{
                            width: "100%",
                            position: "relative",
                            minHeight: "290px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {performanceData?.percentage !== null &&
                          performanceData?.percentage !== undefined ? (
                            <>
                              {/* Gauge with improved positioning */}
                              <div
                                className="position-relative w-100"
                                style={{ maxWidth: "580px", height: "220px" }}
                              >
                                <GaugeChart
                                  id="performance-gauge"
                                  nrOfLevels={24}
                                  arcsLength={[0.2, 0.25, 0.25]}
                                  colors={[
                                    // "#ff4d4f",  // Red - Poor
                                    // "#fa8c16",  // Orange - Below Average
                                    "#faad14", // Yellow - Average
                                    "#52c41a", // Green - Good
                                    "#389e0d", // Dark Green - Excellent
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
                                  formatTextValue={(value) =>
                                    `${(value * 100).toFixed(1)}%`
                                  }
                                  hideText={false}
                                />

                                {/* Current score badge */}
                              </div>

                              {/* Performance level indicators - improved layout */}
                              <div className="d-flex flex-wrap justify-content-center gap-2 mt-4 w-100 px-2">
                                {[
                                  // {
                                  //   label: <span data-translate data-original="Poor">Poor</span>,
                                  //   color: "#ff4d4f",
                                  //   icon: "bi-emoji-frown"
                                  // },
                                  // {
                                  //   label: <span data-translate data-original="Below Avg">Below Avg</span>,
                                  //   color: "#fa8c16",
                                  //   icon: "bi-emoji-neutral"
                                  // },
                                  {
                                    label: (
                                      <span>{t("dashboard.average")}</span>
                                    ),
                                    color: "#faad14",
                                    icon: "bi-emoji-expressionless",
                                  },
                                  {
                                    label: <span>{t("dashboard.good")}</span>,
                                    color: "#52c41a",
                                    icon: "bi-emoji-smile",
                                  },
                                  {
                                    label: (
                                      <span>{t("dashboard.excellent")}</span>
                                    ),
                                    color: "#389e0d",
                                    icon: "bi-emoji-heart-eyes",
                                  },
                                ].map((item) => (
                                  <div
                                    key={item.label}
                                    className="d-flex flex-column align-items-center"
                                    style={{ width: "18%", minWidth: "70px" }}
                                  >
                                    <div
                                      className="bg-white p-2 rounded-circle mb-1 shadow-sm"
                                      style={{
                                        border: `2px solid ${item.color}`,
                                      }}
                                    >
                                      <i
                                        className={`bi ${item.icon} fs-5`}
                                        style={{ color: item.color }}
                                      ></i>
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
                          ) : performanceLoading ? (
                            <>
                              <FaSpinner className="animate-spin mx-2" />
                            </>
                          ) : (
                            <div className="d-flex flex-column align-items-center justify-content-center text-center p-4">
                              <div className="bg-light bg-opacity-25 p-5 rounded-circle mb-4">
                                <i className="bi bi-graph-up fs-1 text-muted"></i>
                              </div>
                              <h5 className="text-dark mb-2">
                                No Performance Data
                              </h5>
                              <p
                                className="text-muted mb-4"
                                style={{ maxWidth: "300px" }}
                              >
                                Currently there's no performance data available
                                for display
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

                  {/* Time Spent Section */}
                  <div className="col-xl-7 col-lg-12">
                    <div className="card p-4 rounded bg-light" style={{border :'2px solid #efefef'}} >
                      <div className="d-flex justify-content-between align-items-baseline mb-3">
                        <div>
                          <p className=" fw-bold text-uppercase small">
                            <span data-translate>Time spent</span>
                          </p>
                          <p className="mb-2 text-muted small fw-semibold">
                            <span data-translate>Total Hours</span>
                          </p>
                        </div>

                        <div className="d-flex gap-2">
                          <Form.Select
                            style={{ border: "2px solid #dee2e6" }}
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
                            style={{
                              border: "2px solid #dee2e6",
                              width: "80px",
                            }}
                            type="number"
                            size="sm"
                            value={newyear}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10);
                              if (val >= 2025 && val <= 2100) {
                                setNewYear(val);
                              }
                            }}
                            min={2025}
                            max={2100}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          height: "250px",
                          display: "flex",
                          position: "relative",
                        }}
                      >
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
                          {yAxisTicks
                            .slice()
                            .reverse()
                            .map((value, index) => (
                              <div
                                key={value}
                                style={{
                                  position: "absolute",
                                  top: `${
                                    10 + (index / (yAxisTicks.length - 1)) * 80
                                  }%`,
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
                          {yAxisTicks
                            .slice()
                            .reverse()
                            .map((value, index) => (
                              <div
                                key={index}
                                style={{
                                  position: "absolute",
                                  top: `${(index / 6) * 70}%`, // Matched with label positions
                                  right: "0",
                                  right: "-1px", // Changed: extends beyond border
                                  width: "15px", // Changed: longer tick
                                  zIndex: 2,
                                  backgroundColor: "#dee2e6",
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
                                minWidth: `${
                                  formattedGraphData?.length * 100
                                }px`,
                                height: "100%",
                                position: "relative",
                              }}
                            >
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
                                      top: 25, // Reduced from -15 to 10 to bring content up
                                      bottom: 25, // Kept at 10 for x-axis
                                    },
                                  },
                                  scales: {
                                    x: {
                                      ticks: {
                                        autoSkip: false,
                                        maxRotation: 0,
                                        minRotation: 0,
                                      },
                                      grid: {
                                        display: false,
                                      },
                                    },
                                    y: {
                                      display: false,

                                      beginAtZero: true,
                                      min: 0,
                                      max: maxY,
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
            </motion.div>
            {/* Start _ End chart */}

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4 mt-4">
                <p className="fw-bold text-uppercase small mb-0">
                  <span data-translate data-original="Recent Activity">
                    Recent Activity
                  </span>
                </p>
                <Link
                  to="/student/recent-activity"
                  className="fw-bold small text-decoration-none"
                  style={{
                    padding: "8px 20px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "13px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  <span data-translate data-original="View All">
                    View All
                  </span>
                </Link>
              </div>
              <div className="my-learnings-section p-4 rounded-4 mb-4">
                {testDataLoading ? (
                  [...Array(3)].map((_, index) => (
                    <motion.div
                      key={`loading-${index}`}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="learning-card mb-4 py-4 px-5 rounded-4 bg-white justify-content-between align-items-start align-items-md-center"
                    >
                      <div className="row">
                        <div className="col-4">
                          <div className="mb-3 mb-md-0">
                            <h6 className="fw-bold mb-1">
                              <FaSpinner className="animate-spin mx-2" />
                            </h6>
                            <p className="mb-2 text-muted small">
                              <FaSpinner className="animate-spin mx-2" />
                            </p>
                            <div
                              className="progress custom-progress"
                              style={{ height: "10px" }}
                            >
                              <motion.div
                                className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                                role="progressbar"
                                initial={{ width: 0 }}
                                transition={{
                                  duration: 1,
                                  delay: 0.5 + index * 0.1,
                                }}
                              ></motion.div>
                            </div>
                          </div>
                        </div>
                        <div className="col-8">
                          <div className="lesson-box p-3 px-4 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center ms-md-5">
                            <div className="text-muted fw-semibold mb-3 mb-md-0">
                              <FaSpinner className="animate" />
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="btn px-4 py-2 fw-semibold rounded-3"
                              style={{
                                width: "120px",
                                backgroundColor: "#06103B",
                                color: "white",
                                border: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                              }}
                            >
                              Resume
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : testData && testData.length > 0 ? (
                  testData.map((item, index) => (
                    <motion.div
                      key={item._id || index}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="learning-card mb-4 py-4 px-5 rounded-4 bg-white justify-content-between align-items-start align-items-md-center"
                    >
                      <div className="row">
                        <div className="col-4">
                          <div className="mb-3 mb-md-0">
                            <h6 className="fw-bold mb-1">
                              {item.subjectId?.title || ""}
                            </h6>
                            <p className="mb-2 text-muted small">
                              {item.date} | {item.obtainedMarks} Marks
                            </p>
                            <div
                              className="progress custom-progress"
                              style={{ height: "10px" }}
                            >
                              <motion.div
                                className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                                role="progressbar"
                                initial={{ width: 0 }}
                                animate={{ width: `${item.percentage}%` }}
                                transition={{
                                  duration: 1,
                                  delay: 0.5 + index * 0.1,
                                }}
                              ></motion.div>
                            </div>
                          </div>
                        </div>
                        <div className="col-8">
                          <div className="lesson-box p-3 px-4 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center ms-md-5">
                            <div className="text-muted fw-semibold mb-3 mb-md-0">
                              {item.chapterId?.chapterName}
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="btn px-4 py-2 fw-semibold rounded-3"
                              style={{
                                width: "120px",
                                backgroundColor: "#06103B",
                                color: "white",
                                border: "none",
                                fontSize: "14px",
                                fontWeight: "500",
                              }}
                              onClick={() => {
                                navigate(
                                  "/academy/assessment-subject/assessment_detail",
                                  {
                                    state: {
                                      chapterId: item.chapterId._id,
                                      testId: item.testId,
                                      subjectId: item.subjectId._id,
                                    },
                                  }
                                );
                              }}
                            >
                              Resume
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-center text-muted"
                  >
                    <h5
                      data-translate
                      data-original="No recent activities found"
                    >
                      No recent activities found
                    </h5>
                    <p
                      className="mt-2"
                      data-translate
                      data-original="Start learning to see your recent activities here."
                    >
                      Start learning to see your recent activities here.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ iconImg, value, label, suffix = "", color = "#000" }) => (
  <motion.div
    whileHover={{ scale: 1.07 }}
    transition={{ type: "spring", stiffness: 120 }}
    className="text-center"
  >
    <img
      src={iconImg}
      alt={label}
      style={{ width: "60px", height: "60px", marginBottom: "8px" }}
    />
    <h5 className="fw-bold fs-4" style={{ color }}>
      {value} {suffix}
    </h5>
    <p className="mb-0 fw-bold">{label}</p>
  </motion.div>
);

const Divider = () => (
  <div
    style={{
      width: "1px",
      backgroundColor: "#cfcfcf",
      height: "60px",
      opacity: 0.5,
    }}
  ></div>
);

export default Student_Dashboard;
