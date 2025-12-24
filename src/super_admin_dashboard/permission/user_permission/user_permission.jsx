import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";
import "../../../styles/dashboard.css";
import { list_role } from "../../../api_services/super_admin/apiService";
import { useDispatch, useSelector } from "react-redux";
import { getUsersForMenu } from "../../../redux/super_admin/menuSlice";
import Sidebar from "../../../layouts/sidebar";

const User_Permission = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [subCategories, setSubCategories] = useState([""]); // Holds sub categories
    const [lessons, setLessons] = useState([]); // Holds lesson data
    const [selectedRole, setSelectedRole] = useState(""); // Holds selected role
    const [searchQuery, setSearchQuery] = useState(""); // Holds search query for users
        const [listRoles, setListRoles] = useState(null)
    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.menu);
    const [ users, setUsers ] = useState([]); // Holds users fetched based on role
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    // Function to add more sub permission categories
    const addSubCategory = () => {
        setSubCategories([...subCategories, ""]);
    };
    const [totalUsers, setTotalUsers] = useState(0); // Holds total count of users

    // Function to handle input change for subcategories
    const handleSubCategoryChange = (index, value) => {
        const updatedSubCategories = [...subCategories];
        updatedSubCategories[index] = value;
        setSubCategories(updatedSubCategories);
    };

    // Function to add more lessons
    const addLesson = () => {
        setLessons([...lessons, { title: "", file: "" }]);
    };

     useEffect(() => {
            const fetchRoles = async () => {
                try {
                    const response = await list_role();
                    setListRoles(response.data?.data);
                } catch (error) {
                    console.error("Error fetching roles:", error);
                }
            }
            fetchRoles();
        }, [])

        useEffect(() => {
            if(!selectedRole) return;

            const fetchUsers = async () => {
                try {
                    const formData = new FormData();
                    formData.append("roleId", selectedRole);
                    formData.append("searchQuery", searchQuery);
                    const response = await dispatch(getUsersForMenu(formData))
                        console.log("response", response);

                    if(getUsersForMenu.fulfilled.match(response)) {
                        const { data, totalCount } = response?.payload || {};
                        setUsers(data || []);
                        console.log("Fetched users:", data);
                        setTotalUsers(totalCount || 0);
                        return
                    }
                    if(getUsersForMenu.rejected.match(response)) {
                        setUsers([])
                        setTotalUsers(0)
                        console.error("Failed to fetch users:", response.error);
                        return
                    }
                } catch (error) {
                    console.error("Error fetching users:", error);
                }

            }
                fetchUsers();

        }, [selectedRole])

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className=" justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5 mt-4">User Permission</p>
                            <div className="row mt-3 g-3">
                                <div className="col-xl-7 col-lg-10 col-md-12">
                                    <div className="row align-items-center">
                                        <div className="col-2 small fw-semibold">&nbsp; Role  :</div>
                                        <div className="col-9 small">
                                            <select class="form-select" aria-label="Default select example" onChange={(e) => setSelectedRole(e.target.value)}>

                                                <option selected className="small" disabled>Select Role</option>
                                                {listRoles && listRoles.map((role, index) => (
                                                    <option key={index} value={role._id}>
                                                        {role.role_name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-7 col-lg-10 col-md-12">
                                    <div className="row align-items-center">
                                        <div className="col-2 small fw-semibold">&nbsp; User  :</div>
                                        <div className="col-9 small"><select class="form-select" aria-label="Default select example">
                                            <option selected className="small">Select User</option>
                                          {loading ? (
  <option disabled>Loading...</option>
) : users && users.length > 0 ? (
  users.map((user, index) => {
    const name =
      user.student_name ||
      user.admin_name ||
      user.teacher_name ||
      user.parent_name ||
      user.name ||
      'Unknown';

    const email =
      user.student_email ||
      user.admin_email ||
      user.teacher_email ||
      user.parent_email ||
      user.email ||
      'N/A';

    return (
      <option key={index} value={user._id}>
        {name} ({email})
      </option>
    );
  })
) : (
  <option disabled>No users found</option>
)}

                                        </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-6 col-lg-8 col-md-12 mt-4">


                                    <div className="card p-3 bg-light border-0">
                                        <div className="row g-3 mb-3 small align-items-center">
                                            <div className="col-3 fw-semibold">
                                                Main Menu
                                            </div>
                                            <div className="col-9 small">
                                                <input type="email" class="form-control" id="exampleFormControlInput1" />
                                            </div>
                                        </div>
                                        <div className="row g-3 mb-3 small align-items-center">
                                            <div className="col-3 fw-semibold">
                                                Sub Menu
                                            </div>
                                            <div className="col-9">
                                                <input type="email" class="form-control" id="exampleFormControlInput1" />
                                            </div>
                                        </div>
                                        <div className="row g-3 small align-items-center">
                                            <div className="col-3 fw-semibold">
                                                Sub branch Menu
                                            </div>
                                            <div className="col-9">
                                                <input type="email" class="form-control" id="exampleFormControlInput1" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                            <p className="fw-semibold fs-5 mt-4 mb-4">Permissions</p>
                            <div className="mt-4">
                                <div className="row">
                                    <div className="col-xl-8 col-lg-10 col-md-12">
                                        <div class="accordion" id="accordionExample">
                                            <div class="accordion-item">
                                                <h2 class="accordion-header">
                                                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                        Permission Heading
                                                    </button>
                                                </h2>
                                                <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                                    <div class="accordion-body">
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Create</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Edit</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Read</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Delete</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h2 class="accordion-header">
                                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                        Permission Heading
                                                    </button>
                                                </h2>
                                                <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div class="accordion-body">
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Create</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Edit</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Read</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Delete</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h2 class="accordion-header">
                                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                        Permission Heading
                                                    </button>
                                                </h2>
                                                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div class="accordion-body">
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Create</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Edit</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col small fw-semibold">Read</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                        <div className="row mt-1 bg-light py-3">
                                                            <div className="col small fw-semibold">Delete</div>
                                                            <div className="col text-end">
                                                                <input type="checkbox" name="" id="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-start mt-4">
                                                <button type="button" className="btn btn-custom px-5 rounded-2">
                                                    Submit
                                                </button>
                                               
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default User_Permission;
