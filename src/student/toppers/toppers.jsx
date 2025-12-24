import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Get_student_top_ranking_list, setCurrentPage } from "../../redux/student/student_dashboard_Slice.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import ImageWithFallback from "../../components/ImageWithFallback.jsx";
import Pagination from "../../components/pagination.jsx";
import { setContentReady } from "../../redux/student/student_dashboard_Slice.js"; 


const Toppers_List = () => {
    const [isToggled, setIsToggled] = useState(false);
    const dispatch = useDispatch();
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
  const { translations } = useSelector((state) => state.language);

    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const savedPageRef = useRef(null);
    const [month, setMonth] = useState("");
    const [year, setYear] = useState("");
    const [conversionRate, setConversionRate] = useState(1);

    // Get data from Redux store with safe fallbacks
    const {
        student_top_ranking_list = [],
        totalPages = 0,
        currentPage,
        loading,
        error
    } = useSelector((state) => state.student_dashboard || {});

    

    // Find current student from the list
    const Current_Student = student_top_ranking_list.find(
        (student) => student?.studentId === user?._id
    ) || {};

    // Calculate cash value from points (now 1:1 ratio by default)
    const calculateCashValue = (points) => {
        return (points * conversionRate).toFixed(2);
    };

    // Handle search query changes
    useEffect(() => {
        if (searchQuery.trim() !== "") {
            if (savedPageRef.current === null) {
                savedPageRef.current = currentPage;
            }
            dispatch(setCurrentPage(1));
        } else {
            if (savedPageRef.current !== null) {
                dispatch(setCurrentPage(savedPageRef.current));
                savedPageRef.current = null;
            }
        }
    }, [searchQuery, dispatch, currentPage]);

    // Fetch data when component mounts or when page changes
    useEffect(() => {
        if (!user) return;

        const get_student_top_ranking_list_data = async () => {
            try {
                const formData = new FormData();
                formData.append('boardId', user.student_board_id);
                formData.append('gradeId', user.student_grade_id);
                formData.append('studentId', user._id);
                formData.append('page', currentPage);
                formData.append('limit', '10'); // 10 items per page

                const response = await dispatch(Get_student_top_ranking_list(formData));
                  
                setMonth(response.payload.month);
                setYear(response.payload.year);
                dispatch(setContentReady(true));
            } catch (error) {
                console.error("Error fetching student ranking data:", error);
                  dispatch(setContentReady(false));
            }
        };

        get_student_top_ranking_list_data();
    }, [dispatch, user, currentPage]);

    // Handle page change
    const handlePageChange = (newPage) => {
        dispatch(setCurrentPage(newPage));
    };

    // Redirect if not logged in


    // Background colors based on rank
    const getRowBackground = (rank) => {
        switch (rank) {
            case 1: return "#FFF7DD";
            case 2: return "#E3E3E3";
            case 3: return "#DFD4D4";
            default: return "";
        }
    };

    // Sort students by rank if needed
    const sortedStudents = Array.isArray(student_top_ranking_list)
        ? [...student_top_ranking_list].sort((a, b) => a.rank - b.rank)
        : [];


   useEffect(() => {
  if (!translations) return;

  const applyTranslation = () => {
    document.querySelectorAll("[data-translate]").forEach((element) => {
      const originalText =
        element.getAttribute("data-original") || element.innerText.trim();
      const translationsArray = Array.isArray(translations)
        ? translations
        : Object.values(translations || {});
      const entry = translationsArray.find(
        (t) =>
          t.original.trim().toLowerCase() ===
          originalText.trim().toLowerCase()
      );
      if (entry) {
        element.innerText = entry.translated;
      }
    });
  };

  // Apply after DOM settles
  const timeout = setTimeout(() => {
    applyTranslation();
  }, 50);

  return () => clearTimeout(timeout);
}, [translations, Current_Student]);



    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">
                                <span data-translate data-original="Top Rankers List">Top Rankers List</span>
                                </p>
                        </div>

                        <div className="card">
                            <div
                                className="card-header text-white d-flex justify-content-between align-items-center"
                                style={{ backgroundColor: "#170645" }}
                            >
                                {/* <p className="mb-0">
                                    <span data-translate data-original="Topper List">   

                                    Topper List
                                    </span>
                                     [{month} - {year}] </p> */}
                               <p className="mb-0">
  Topper List {month && year && `[${month} - ${year}]`}
</p>

                            </div>

                            <div className="table-responsive">
                                <table className="table table-striped mb-0">
                                    <thead className="table-dark">
                                        <tr className="bg-light text-dark">
                                            <th className="p-2 text-dark small text-center">
  <span data-translate data-original="Rank">Rank</span>
</th>
<th className="p-2 text-dark small text-center">
  <span data-translate data-original="Name">Name</span>
</th>
<th className="p-2 text-dark small text-center">
  <span data-translate data-original="School Name">School Name</span>
</th>
<th className="p-2 text-dark small text-center">
  <span data-translate data-original="Total Points">Total Points</span>
</th>
<th className="p-2 text-dark small text-center">
  <span data-translate data-original="Cash Withdrawn (₹)">Cash Withdrawn (₹)</span>
</th>

                                        </tr>
                                    </thead>

                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="5" className="text-center py-4">
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : error ? (
                                            <tr>
                                                <td colSpan="5" className="text-center py-4">
                                                    <p className="mb-0">No data found</p>
                                                </td>
                                            </tr>
                                        ) : (
                                            <>
                                                {/* Current User Row */}
                                                <tr
  style={{ background: Object.keys(Current_Student).length > 0 ? "#345CE9" : "transparent" }}
  className={Object.keys(Current_Student).length === 0 ? "d-none" : ""}
>
  <td className="text-center text-white fw-semibold align-middle p-2">
    {Current_Student.rank}
  </td>
  <td className="text-center text-white fw-semibold d-flex align-items-center gap-2 p-2">
    <ImageWithFallback
      src={Current_Student.profileImage}
      alt="Profile"
      className="rounded-2"
      style={{ border: '2px solid #FFBF00', width: '24px', height: '26px' }}
    />
<span
  className="ms-1"
  data-translate
  id="current-student-label"
  data-original={Current_Student.nameOriginal}
>
  {Current_Student.name}
</span>
<span data-original="(You)">(You)</span>

  </td>
  <td className="text-center text-white fw-semibold align-middle p-2">
    {Current_Student.school}
  </td>
  <td className="text-center text-warning fw-semibold fs-6 align-middle p-2">
    {Current_Student.points}
  </td>
  <td className="text-center text-white fw-semibold fs-6 align-middle p-2">
    ₹ {Current_Student.totalRedeemedAmountINR || 0}
  </td>
</tr>


                                                {/* Other Students */}
                                                {sortedStudents
                                                    .filter(student => student.studentId !== user?._id)
                                                    .map((student, index) => (
                                                        <tr key={index} style={{ background: getRowBackground(student.rank) }}>
                                                            <td className="text-center fw-semibold align-middle p-2">
                                                                <div className="d-flex align-items-center justify-content-center gap-2">
                                                                    <span>{student.rank}</span>
                                                                    {student.rank === 1 && <img src="/images/dashboard/rank_1.png" alt="" className="rounded-2" />}
                                                                    {student.rank === 2 && <img src="/images/dashboard/rank_2.png" alt="" className="rounded-2" />}
                                                                    {student.rank === 3 && <img src="/images/dashboard/rank_3.png" alt="" className="rounded-2" />}
                                                                </div>
                                                            </td>
                                                            <td className="fw-semibold d-flex align-items-center gap-2 p-2">
                                                                <ImageWithFallback
                                                                    src={student.profileImage}
                                                                    alt="Profile"
                                                                    className="rounded-2"
                                                                    style={{ border: '2px solid #FFBF00', width: '24px', height: '26px' }}
                                                                />
                                                                <span className="ms-1">{student.name}</span>
                                                            </td>
                                                            <td className="text-center fw-semibold align-middle p-2">{student.school}</td>
                                                            <td className={`text-center fw-semibold fs-6 align-middle p-2 ${student.points > 500 ? 'text-success' : 'text-warning'}`}>
                                                                {student.points}
                                                                {student.points > 1000 && <span className="ms-2 badge bg-success">Top Scorer</span>}
                                                            </td>
                                                            <td className="text-center fw-semibold fs-6 align-middle p-2">
                                                                ₹ {student.totalRedeemedAmountINR || 0}
                                                            </td>
                                                        </tr>
                                                    ))}
                                            </>
                                        )}
                                    </tbody>
                                </table>
                            </div>



                            {totalPages > 0 && (
                                <div className="d-flex justify-content-end align-items-center me-4 mt-4 mb-3">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        setCurrentPage={handlePageChange}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Toppers_List;