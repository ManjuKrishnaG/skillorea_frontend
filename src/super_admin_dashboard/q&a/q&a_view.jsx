import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { Modal } from "bootstrap";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import Pagination from "../student/Pagination.jsx";
import {
  chapter_question_answer,
  chapter_question_answer_delete,
} from "../../redux/super_admin/subject_syllabus_Slice.js";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../layouts/sidebar.jsx";

const Question_Answer = () => {
  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);
  const [loader, setLoader] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selecteddetailschoolview, setSelecteddata] = useState([]);
  const [question_ans_list, set_question_ans_list] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPageCount, setTotalPageCount] = useState(1); // Renamed for clarity
  const [itemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [search, setSearch] = useState("");
  const [deleteData, setDeletedata] = useState(null);

  const { questionListLoading, questions, questionListError } = useSelector((state) => state.subject)

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const navigate = useNavigate()

  // Get state from Redux
  const { schools, totalPages, loading, error } = useSelector(
    (state) => state.subject
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    dispatch(
      chapter_question_answer({
        page: currentPage,
        limit: 10,
        search: searchQuery,
      })
    )
      .then((response) => {
        if (response.payload && response.payload.data) {
          set_question_ans_list(response.payload.data);
          // Set total pages from the API response
          if (response.payload.totalPages) {
            setTotalPageCount(response.payload.totalPages);
          }
        }
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [dispatch, currentPage, searchQuery]);

  if (error) {
    return <div>Error: {error}</div>;
  }
  const [deleteLoading, setDeleteLoading] = useState(false)

  const handleSearch = () => {
    setSearchQuery(searchQuery);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDeleteClick = (data) => {

    setDeletedata(data);
  };

  const chapter_question_ans_delete = async (id) => {
    try {
      setDeleteLoading(true)
      const response = await dispatch(chapter_question_answer_delete(id));
      if (chapter_question_answer_delete.fulfilled.match(response)) {
        toastSuccess(
          response.payload.message || "Question & Answer deleted successfully"
        );
        setTimeout(() => {
          window.location.reload()
        }, 2000)

        const modalElement = document.getElementById("deleteModal");
        if (modalElement) {
          const modalInstance = Modal.getInstance(modalElement);
          if (modalInstance) {
            modalInstance.hide();
          }
        }
        document
          .querySelectorAll(".modal-backdrop")
          .forEach((backdrop) => backdrop.remove());
        dispatch(
          chapter_question_answer({
            page: currentPage,
            limit: 10,
            search: searchQuery,
          })
        );
      } else {
        toastError(response.payload.message || "Failed to delete Student!");
      }
    } catch (error) {
      toastError(error.payload.message || "Something went wrong!");
    } finally{
      setDeleteLoading(false)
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
              <p className="fw-semibold fs-5">Question & Answer</p>
              <div className="text-center">
                <a
                  href="/superadmin/Q&a/add_q&a"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-plus text-white"></i> Add Q&A
                </a>
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Question & Answer</p>
                <div className="d-flex">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value || "")}
                    onKeyDown={handleKeyDown}
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                  />
                  <button className="btn btn-light me-2" onClick={handleSearch}>
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small text-center">S.No</th>
                      <th className="p-2 text-dark small text-center">
                        Student Board
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Student Grade
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Subject
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Chapter
                      </th>
                      <th className="p-2 text-dark small text-center">
                        No of Question
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  {/* <tbody>
                    {question_ans_list.length > 0 ? (
                      question_ans_list.map((item, index) => (
                        <tr key={index}>
                          <td className="text-center">
                            {currentPage === 1
                              ? index + 1
                              : (currentPage - 1) * 10 + index + 1}
                          </td>
                          <td className="text-center">{item.board_name}</td>
                          <td className="text-center">{item.grade_name}</td>
                          <td className="text-center">{item.subject_name}</td>
                          <td className="text-center">{item.chapterName}</td>
                          <td className="text-center">30</td>
                          <td className="text-center">
                            <a
                              href={`/superadmin/Q&a/${item._id}`}
                              className="btn btn-primary btn-sm"
                            >
                              <i className="fas fa-eye"></i>
                            </a>
                            <a
                              data-bs-toggle="modal"
                              data-bs-target="#deleteModal"
                              className="btn btn-danger btn-sm ms-1"
                              onClick={() => handleDeleteClick(item)}
                            >
                              <i className="fas fa-trash"></i>
                            </a>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center">
                          No data available
                        </td>
                      </tr>
                    )}
                  </tbody> */}
                  <tbody>
                    {
                      questionListLoading ? (
                        <tr>
                          <td colSpan="7" className="text-center">Loading...</td>
                        </tr>
                      ) : question_ans_list && question_ans_list.length > 0 ? (
                        question_ans_list.map((item, index) => (
                          <tr key={index}>
                            <td className="text-center">{(currentPage - 1) * 10 + index + 1}</td>
                            <td className="p-2 text-dark small text-center">{item.board_name}</td>
                            <td className="p-2 text-dark small text-center">{item.grade_name}</td>
                            <td className="p-2 text-dark small text-center">{item.subject_name}</td>
                            <td className="p-2 text-dark small text-center">{item.chapterName}</td>
                            <td className="p-2 text-dark small text-center">{item.numberOfQuestions}</td>
                            <td className="text-center">
                              <span onClick = {() => navigate("/superadmin/Q&a/view", { state : {questionId : item._id} })} className="btn btn-primary btn-sm">
                                <i className="fas fa-eye"></i>
                              </span>
                              <a
                              data-bs-toggle="modal"
                              data-bs-target="#deleteModal"
                              className="btn btn-danger btn-sm ms-1"
                              onClick={() => handleDeleteClick(item)}
                            >
                              <i className="fas fa-trash"></i>
                            </a>
                            </td>
                          </tr>
                        ))
                      ) : questionListError ? (
                        <tr>
                          <td colSpan="7" className="text-center">No results</td>
                        </tr>
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center">No data found</td>
                        </tr>
                      )
                    }
                  </tbody>

                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-end align-items-center me-4 mt-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPageCount} // Use the correct state variable here
          setCurrentPage={setCurrentPage}
        />
      </div>

      {/* Delete Modal */}
      <div
        class="modal fade"
        id="deleteModal"
        tabindex="-1"
        aria-labelledby="deleteModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-body">
              <p className="fw-semibold mb-4">
                Delete Chapter Question & ans Details
              </p>
              <p className="text-center">Are you sure you want to delete?</p>
              <p className="text-center"> {deleteData?.chapterName}</p>
              <div className="w-100 d-flex justify-content-center">
                <div
                  class="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                  role="alert"
                >
                  <p className="text-center text-muted mb-0 small">
                    <i
                      class="fas fa-exclamation-triangle text-danger"
                      style={{ backgroundColor: "transparent" }}
                    ></i>{" "}
                    You cannot recover the data after deleting.
                  </p>
                </div>
              </div>
            </div>
            <div class="modal-footer d-flex justify-content-center">
              <button
                onClick={() => chapter_question_ans_delete(deleteData?._id)}
                type="button"
                class="btn btn-custom"
                disabled={deleteLoading}
              >
             {deleteLoading ? "Loading..." : "Delete"}  
              </button>
              <button
                type="button"
                class="btn border border-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>

          {/* <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Save changes</button>
                        </div> */}
        </div>
      </div>

      <style>
        {`
        .checkbox {
            display: flex;
            align-items: center;
        }
 
        .checkbox input[type=checkbox] {
            display: none;
        }
 
        /* Default background color */
        .checkbox-container {
            position: relative;
            width: 50px;
            height: 25px;
            border-radius: 12.5px;
            background-color: #ccc;
            transition: background-color 0.3s ease-in-out;
            box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);
            cursor: pointer;
        }
 
        /* When checked, change background color */
        .checkbox input[type=checkbox]:checked + .checkbox-container {
            background-color: #170645;
        }
 
        /* Toggle Button */
        .mark {
            position: absolute;
            left: 3px;
            top: 3.5px;
            height: 18px;
            width: 18px;
            border-radius: 50%;
            background-color: white;
            transition: all 0.3s ease-in-out;
            box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
        }
 
        /* Move toggle button to the right when checked */
        .checkbox input[type=checkbox]:checked + .checkbox-container .mark {
            left: 27px;
        }`}
      </style>
    </div>
  );
};

export default Question_Answer;
