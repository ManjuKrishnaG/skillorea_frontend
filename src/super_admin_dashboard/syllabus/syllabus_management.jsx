import React, { useEffect, useState,useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaRegEye } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import { deleteSubject, get_fltered_subjects, getAllSubjects } from "../../redux/super_admin/subject_syllabus_Slice";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import Sidebar from "../../layouts/sidebar";
import Pagination from "../../components/pagination";
import { Modal } from "bootstrap";

const Syllabus_Management = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [imageSrc, setImageSrc] = useState("");
    const [setDetailedView, setSelectedData] = useState({});
    const [selectedSyllabus, setSelectedSyllabus] = useState("");
    const [currentPage, setCurrentPage] = useState(1)
    const [searchQuery, setSearchQuery] = useState("")
    const prevSearchQuery = useRef(searchQuery);


    const { subjectsLoading, subjects, subjectsError, totalPages} = useSelector((state) => state.subject)
     

    const handleViewClick = (src) => {
        setImageSrc(src);
    };

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const dispatch = useDispatch();
    const detailedView = (data) => {
        setSelectedData(data);
    }

     useEffect(() => {
        dispatch(get_fltered_subjects({ page: currentPage, limit: 10, search: searchQuery }))
      }, [dispatch, currentPage, searchQuery])

       useEffect(() => {
          if (searchQuery && prevSearchQuery.current !== searchQuery) {
            setCurrentPage(1);
          }
          prevSearchQuery.current = searchQuery;
        }, [searchQuery]);
      
  
    const deleteSubjectFunc = async (data) => {
        try {
            const response = await dispatch(deleteSubject({id : data}));
            console.log("response", response)
            if (response.payload.statusCode === 201) {
                            toastSuccess(response.payload.message || "Subject deleted successfully");
                         
                            const modalElement = document.getElementById("deleteModal");
                        if (modalElement) {
                            const modalInstance = Modal.getInstance(modalElement);
                            if (modalInstance) {
                                modalInstance.hide();
                            }
                        }
                        document.querySelectorAll(".modal-backdrop").forEach((backdrop) => backdrop.remove());
                        window.location.reload()
                        dispatch(getAllSubjects({ page: currentPage, limit: 10, search: searchQuery }));
                        } else {
                            toastError(response.payload.message || "Failed to delete Subject!");
                        }
        } catch (error) {
            console.log("errror", error)
            toastError(error.payload?.message || "Something went wrong!");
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
                            <p className="fw-semibold fs-5">Syllabus Management</p>
                            <div className="text-center"><Link to="/superadmin/syllabus_management/add_syllabus"
                                className="btn px-3 me-4 py-2"
                                style={{
                                    background: "#170645",
                                    color: "#fff",
                                    fontSize: "14px",
                                }}

                            >
                                <i class="fa-solid fa-plus text-white"></i>Add Subject Cover Image
                            </Link>
                                <Link to="/superadmin/syllabus_management/add_chapter"
                                    className="btn px-3 me-2 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}

                                >
                                    <i class="fa-solid fa-plus text-white"></i>Add Subject Chapter
                                </Link>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card-header text-white d-flex justify-content-between align-items-center" style={{ backgroundColor: '#170645' }}>
                                <p class="mb-0">Admin Details</p>
                                <div class="d-flex">
                                    <input type="text" class="form-control me-2" placeholder="Search" onChange={((e) => setSearchQuery(e.target.value))} />
                                    <button class="btn btn-light me-2"><i class="fas fa-search"></i></button>
                                    <button class="btn btn-light"><i class="fa-solid fa-filter" style={{ color: '#170645' }}></i></button>
                                </div>
                            </div>
                            <div class="table-responsive">
                                <table class="table table-striped mb-0">
                                    <thead class="table-dark">
                                        <tr className="bg-light text-dark">
                                            <th className="p-2 text-dark small text-center">S. No</th>
                                            <th className="p-2 text-dark small text-center">Title</th>

                                            <th className="p-2 text-dark small text-center">Board</th>
                                            <th className="p-2 text-dark small text-center">Grade</th>
                                            <th className="p-2 text-dark small text-center">Lessons count</th>

                                            <th className="p-2 text-dark small text-center">
                                                Active/Inactive
                                            </th>

                                            <th className="p-2 text-dark small">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {subjectsLoading ? <tr>
                                                    <td colSpan="7" className="text-center">Loading...</td></tr> : subjects && !subjects.length ?  <tr>
                                                    <td colSpan="7" className="text-center">No Results</td></tr> : 
                                        subjects?.map((subject, index) => (
                                            <tr key={index}>
                                            <td className="text-center">{currentPage === 1 ? index + 1 : (currentPage - 1) * 10 + index + 1}</td>
                                                
                                                <td className="text-center">{subject.title}</td>
                                                <td className="text-center">{subject.studentboard_name}</td>
                                                <td className="text-center">{subject.studentgrade_name}</td>

                                                <td className="text-center">{subject.lessonsCount || "-"}</td>
                                                
                                                 <td className="text-center">
                                                        <span
                                                            className={`badge ${subject.status === 1
                                                                ? "bg-success"
                                                                : "bg-danger"
                                                                }`}
                                                        >
                                                            {subject.status === 1
                                                                ? "Active"
                                                                : "Inactive"}
                                                        </span>
                                                    </td>
                                                
                                                
                                                <td>
                                                    <a data-bs-toggle="modal" data-bs-target="#exampleModal" class="btn btn-primary btn-sm px-2 py-2" style={{ backgroundColor: "blue", fontSize: "14px" }} onClick={() => detailedView(subject)}><FaRegEye /></a>

                                                    <Link
                                                        to="/superadmin/syllabus_management/edit_syllabus"
                                                        state={{ subject }}
                                                        className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0 px-2 py-2"
                                                        style={{ backgroundColor: "orange", fontSize: "14px" }}
                                                    >
                                                        <FaRegEdit />
                                                    </Link>
                                                    <a data-bs-toggle="modal" data-bs-target="#deleteModal" class="btn btn-danger btn-sm px-2 py-2" style={{ backgroundColor: "red", fontSize: "14px" }} onClick={() => setSelectedSyllabus(subject)}><FaRegTrashAlt /></a>
                                                </td>
                                            </tr>
                                        ))
                                        }

                                    </tbody>
                                </table>
                            </div>
                            
                            {/* <div class="card-footer d-flex justify-content-between align-items-center">
                                <span>1 of 20</span>
                                <div>
                                    <button class="btn btn-light"><i class="fas fa-angle-left"></i></button>
                                    <button class="btn btn-light"><i class="fas fa-angle-right"></i></button>
                                </div>
                            </div> */}

                        </div>

                        {/* Detailed View */}

                        <div
                            class="modal fade"
                            id="exampleModal"
                            tabindex="-1"
                            aria-labelledby="exampleModalLabel"
                            aria-hidden="true"
                        >
                            <div class="modal-dialog modal-dialog-centered">
                                <div class="modal-content">
                                    <div class="modal-body">
                                        {setDetailedView && (
                                            <>
                                                <p class="text-dark fw-semibold fs-5">Syllabus Details</p>
                                                <dl class="row">
                                                    <dt class="col-sm-4 fw-semibold small">Book Name:</dt>
                                                    <dd class="col-sm-8 small">
                                                        {setDetailedView.title}
                                                    </dd>

                                                    {/* <dt class="col-sm-4 fw-semibold small">Country:</dt>
                                        <dd class="col-sm-8 small">{setDetailedView.country_name}</dd> */}

                                                    <dt class="col-sm-4 fw-semibold small">Board:</dt>
                                                    <dd class="col-sm-8 small">
                                                        {setDetailedView?.studentboard_name}{" "}
                                                    </dd>
                                                    <dt class="col-sm-4 fw-semibold small">Grade:</dt>
                                                    <dd class="col-sm-8 small">
                                                        {setDetailedView?.studentgrade_name}
                                                    </dd>

                                                    <dt class="col-sm-4 fw-semibold small">Status:</dt>
                                                    <dd class="col-sm-8 small">
                                                        <span
                                                            className={`badge ${setDetailedView.status === 1
                                                                ? "bg-success"
                                                                : "bg-danger"
                                                                }`}
                                                        >
                                                            {setDetailedView.status === 1
                                                                ? "Active"
                                                                : "Inactive"}
                                                        </span>
                                                    </dd>
                                                </dl>
                                                <dl>
                                                    <dt class="col-sm-4 fw-semibold small">Cover Image:</dt>
                                                    <dd class="col-sm-8 small my-2">
                                                        <img className="img-fluid w-50" src={`${setDetailedView.fileUploadImg}`} />
                                                    </dd>
                                                </dl>
                                            </>
                                        )}

                                        <div className="w-100 text-center">
                                            <button
                                                class="btn mt-1"
                                                data-bs-dismiss="modal"
                                                aria-label="Close"
                                                style={{
                                                    backgroundColor: " #170645",
                                                    color: "#fff",
                                                    fontSize: "15px",
                                                    padding: "8px 25px",
                                                }}
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* End of detailed view */}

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
                                        <p className="fw-semibold mb-4">Delete Admin Detail</p>
                                        <p className="text-center">Are you sure you want to delete?</p>
                                        <p className="text-center">{selectedSyllabus.title}</p>
                                        <div className="w-100 d-flex justify-content-center">
                                            <div
                                                class="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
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
                                            onClick={() => deleteSubjectFunc(selectedSyllabus._id)}
                                            type="button"
                                            class="btn btn-custom"
                                        >
                                            Delete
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
                            </div>
                        </div>

                        {/* End of Delete Modal */}
                        <div class="d-flex justify-content-end align-items-center me-4 mt-4">
                            <ul class="pagination pagination-sm">
                                <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        setCurrentPage={setCurrentPage}
                                      />
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Syllabus_Management;
