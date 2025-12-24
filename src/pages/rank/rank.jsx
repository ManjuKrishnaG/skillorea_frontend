import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { FaClock, FaFire } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../hooks/AuthContext.jsx";
import {
  Get_student_top_ranking_list,
  setContentReady,
} from "../../redux/student/student_dashboard_Slice.js";

const Leaderboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    student_top_ranking_list = [],
    totalPages = 0,
    loading,
    error,
  } = useSelector((state) => state.student_dashboard || {});
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { translations } = useSelector((state) => state.language);

  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const [active, setActive] = useState("year");

  const leaderboardData = [
    {
      rank: 1,
      medal: "/images/certificate/first.png",
      name: "Ronald Jones",
      school: "Vivekam CBSE School",
      time: "192 hours",
      points: 1215,
      cash: "85,000",
      avatar: "https://i.pravatar.cc/50?img=1",
    },
    {
      rank: 2,
      medal: "/images/certificate/second.png",
      name: "Grace Stokes",
      school: "Vivekam CBSE School",
      time: "186 hours",
      points: 1190,
      cash: "83,000",
      avatar: "https://i.pravatar.cc/50?img=2",
    },
    {
      rank: 3,
      medal: "/images/certificate/third.png",
      name: "Grace Stokes",
      school: "Vivekam CBSE School",
      time: "160 hours",
      points: 1080,
      cash: "72,000",
      avatar: "https://i.pravatar.cc/50?img=3",
    },
    {
      rank: 4,
      name: "Bernard Underwood",
      school: "Vivekam CBSE School",
      time: "142 hours",
      points: 980,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=4",
    },
    {
      rank: 5,
      name: "Cody May",
      school: "Vivekam CBSE School",
      time: "123 hours",
      points: 975,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=5",
    },
    {
      rank: 6,
      name: "Howard Craig",
      school: "Vivekam CBSE School",
      time: "120 hours",
      points: 865,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=6",
    },
    {
      rank: 7,
      name: "Joel Haynes",
      school: "Vivekam CBSE School",
      time: "115 hours",
      points: 760,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=7",
    },
    {
      rank: 8,
      name: "Harriet Collins",
      school: "Vivekam CBSE School",
      time: "102 hours",
      points: 755,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=8",
    },
    {
      rank: 9,
      name: "Ronnie Ross",
      school: "Vivekam CBSE School",
      time: "98 hours",
      points: 625,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=9",
    },
    {
      rank: 10,
      name: "Jimmy Watkins",
      school: "Vivekam CBSE School",
      time: "75 hours",
      points: 602,
      cash: "71,500",
      avatar: "https://i.pravatar.cc/50?img=10",
    },
  ];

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

  useEffect(() => {
    if (!user) return;

    const get_student_top_ranking_list_data = async () => {
      try {
        const formData = new FormData();
        formData.append("boardId", user.student_board_id);
        formData.append("gradeId", user.student_grade_id);
        formData.append("studentId", user._id);
        formData.append("page", currentPage);
        formData.append("limit", "10"); // 10 items per page
        // formData.append("mode", active);

        const response = await dispatch(Get_student_top_ranking_list(formData));

        dispatch(setContentReady(true));
      } catch (error) {
        console.error("Error fetching student ranking data:", error);
        dispatch(setContentReady(false));
      }
    };

    get_student_top_ranking_list_data();
  }, [dispatch, user, currentPage, active]);

  const getMedal = (rank) => {
    if (rank === 1) return "/images/certificate/first.png";
    if (rank === 2) return "/images/certificate/second.png";
    if (rank === 3) return "/images/certificate/third.png";
    return null;
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper"></div>

        <div
          className="p-4"
          style={{ background: "#fff" }}
        >
          {/* Profile Section */}
          <div className="d-flex align-items-center mb-4">
            <img
              src={
                student_top_ranking_list[0]?.profileImage ||
                "https://i.pravatar.cc/60?img=11"
              }
              alt="user"
              className="rounded-circle me-3"
              style={{ width: "60px", height: "60px" }}
            />
            <div className="d-flex flex-wrap gap-4">
              <div className="border-end px-3">
                <strong className="text-primary fs-4">
                  {student_top_ranking_list[0]?.rank}
                </strong>
                <div>
                  <span data-translate>Rank</span>
                  </div>
              </div>
              <div className="border-end px-3">
                <strong className="text-danger fs-4">
                  {student_top_ranking_list[0]?.totalTimeFormatted}
                </strong>
                <div>
                  <span data-translate> Learning Time</span></div>
              </div>
              <div className="border-end px-3">
                <strong
                  className="text-warning fs-4"
                  style={{ backgroundColor: "transparent" }}
                >
                  {student_top_ranking_list[0]?.points}
                </strong>
                <div>
                  <span data-translate>Total Point</span>
                  </div>
              </div>
              <div>
                <strong
                  className="text-warning fs-4"
                  style={{ backgroundColor: "transparent" }}
                >
                  {student_top_ranking_list[0]?.totalRedeemedAmountINR}
                </strong>
                <div>
                  <span data-translate>Withdraw Cash</span>
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="bg-white p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold">
                <span data-translate> Leader Board</span>
               </h5>

              <div className="d-flex align-items-center gap-2">
                {/* <input
                  type="text"
                  placeholder="Search"
                  className="form-control"
                  style={{
                    borderRadius: "10px",
                    maxWidth: "250px",
                    height: "38px",
                    fontSize: "14px",
                  }}
                /> */}

                {/* <div
                  className="d-flex border rounded-3 overflow-hidden"
                  style={{
                    height: "38px",
                    whiteSpace: "nowrap",
                    width: "330px",
                  }}
                >
                  <button
                    className={`tab-btn ${active === "year" ? "active" : ""}`}
                    onClick={() => setActive("year")}
                  >
                    All time
                  </button>
                  <button
                    className={`tab-btn ${active === "month" ? "active" : ""}`}
                    onClick={() => setActive("month")}
                  >
                    This month
                  </button>
                  <button
                    className={`tab-btn ${active === "day" ? "active" : ""}`}
                    onClick={() => setActive("day")}
                  >
                    This day
                  </button>
                </div> */}

                <style>
                  {`
                    .tab-btn {
                      border: none;
                      background: transparent;
                      padding: 0 18px;
                      font-size: 14px;
                      color: #333;
                      border-left: 1px solid #ddd;
                      height: 100%;
                      display: flex;
                      align-items: center;
                      white-space: nowrap;
                    }
                    .tab-btn:first-child {
                      border-left: none;
                    }
                    .tab-btn:hover {
                      background: #f5f5f5;
                    }
                    .tab-btn.active {
                      background: #eaeaea;
                      font-weight: 500;
                    }
                  `}
                </style>
              </div>
            </div>

            {/* Table */}
            <div className="table-responsive overflow-y-hidden">
              <table className="table align-middle text-center">
                <thead className="text-white" style={{ background: "#0c0f66" }}>
                  <tr>
  <th
    className="text-white small fw-semibold"
    style={{ borderTopLeftRadius: "12px" }}
  >
    <span data-translate>Rank</span>
  </th>
  <th className="text-white small fw-semibold text-start">
    <span data-translate>Name</span>
  </th>
  <th className="text-white small fw-semibold">
    <span data-translate>School Name</span>
  </th>
  <th className="text-white small fw-semibold">
    <span data-translate>Learning time</span>
  </th>
  <th className="text-white small fw-semibold">
    <span data-translate>Total Point</span>
  </th>
  <th
    className="text-white small fw-semibold"
    style={{ borderTopRightRadius: "12px" }}
  >
    <span data-translate>Withdraw Cash</span>
  </th>
</tr>
                </thead>
                <tbody>
                  {student_top_ranking_list?.map((entry, index) => (
                    <tr
                      key={index}
                      style={{
                        background:
                          index === 0
                            ? "#fff9db"
                            : index === 1
                            ? "#eeeeee"
                            : index === 2
                            ? "#f5e9e9"
                            : "#ffffff",
                      }}
                    >
                      <td>
                        {getMedal(entry.rank) ? (
                          <img
                            src={getMedal(entry.rank)}
                            alt={`Rank ${entry.rank}`}
                            style={{ width: "30px", height: "30px" }}
                          />
                        ) : (
                          entry.rank
                        )}
                      </td>
                      <td className="text-start d-flex align-items-center gap-2">
                        <img
                          src={entry.profileImage}
                          alt="avatar"
                          className="rounded-circle"
                          style={{ width: "30px", height: "30px" }}
                        />
                        <span>{entry.name}</span>
                      </td>
                      <td>{entry.school}</td>
                      <td className="align-items-center">
                        <span className="text-danger">
                          <FaClock></FaClock> {entry.totalTimeFormatted}
                        </span>
                      </td>
                      <td>
                        <span>
                          <FaFire
                            className="text-warning"
                            style={{ backgroundColor: "transparent" }}
                          ></FaFire>
                          {entry.points}
                        </span>
                      </td>
                      <td className="align-items-center">
                        <span>
                          <img
                            src="/images/certificate/coin.png"
                            style={{ width: "15px", height: "15px" }}
                          />{" "}
                          {entry.totalRedeemedAmountINR}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="d-flex justify-content-end mt-4">
                <div className="pagination mt-3 d-flex justify-content-end">
                  {/* Prev Button */}
                  <button
                    className="btn btn-secondary btn-sm mx-1"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    style={{
                      fontSize: "14px",
                      padding: "6px 12px",
                      backgroundColor: currentPage === 1 ? "#ccc" : "#170645",
                      borderRadius: "6px",
                      ...(currentPage === 1 && {
                        opacity: 0.5,
                        cursor: "not-allowed",
                      }),
                    }}
                  >
                   <span data-translate>Prev</span> 
                  </button>

                  {/* Page Numbers (Static) */}
                  {[...Array(totalPages)].map((_, index) => {
                    const pageNumber = index + 1;
                    return (
                      <button
                        key={pageNumber}
                        className="btn btn-sm mx-1"
                        style={{
                          background:
                            pageNumber === currentPage ? "#170645" : "#FFFFFF", // <-- use currentPage
                          color:
                            pageNumber === currentPage ? "#FFFFFF" : "#000000",
                          fontSize: "14px",
                          border: "1px solid #170645",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          transition: "all 0.3s ease-in-out",
                          transform:
                            pageNumber === currentPage
                              ? "scale(1.1)"
                              : "scale(1)",
                          boxShadow:
                            pageNumber === currentPage
                              ? "0px 4px 8px rgba(0, 0, 0, 0.2)"
                              : "none",
                        }}
                        onClick={() => setCurrentPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}

                  {/* Next Button */}
                  <button
                    className="btn btn-secondary btn-sm mx-1"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    style={{
                      fontSize: "14px",
                      padding: "6px 12px",
                      backgroundColor:
                        currentPage === totalPages ? "#ccc" : "#170645",
                      borderRadius: "6px",
                      ...(currentPage === totalPages && {
                        opacity: 0.5,
                        cursor: "not-allowed",
                      }),
                    }}
                  >
                   <span data-translate>Next</span> 
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
