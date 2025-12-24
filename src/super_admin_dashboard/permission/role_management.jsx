import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import Sidebar from "../../layouts/sidebar";

const Role_Permission = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [subCategories, setSubCategories] = useState([""]); // Holds sub categories
    const [lessons, setLessons] = useState([]); // Holds lesson data

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    // Function to add more sub permission categories
    const addSubCategory = () => {
        setSubCategories([...subCategories, ""]);
    };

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

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className=" justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5 mt-4">Role Management</p>
                            <div className="row mt-3">
                                <div className="col-xl-7 col-lg-10 col-md-12">
                                    <div className="row align-items-center">
                                        <div className="col-2 small fw-semibold">&nbsp; Role  :</div>
                                        <div className="col-9 small"><select class="form-select" aria-label="Default select example">
                                            <option selected className="small">Select Role</option>
                                            <option value="1">One</option>
                                            <option value="2">Two</option>
                                            <option value="3">Three</option>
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
                                                <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
                                            </div>
                                        </div>
                                        <div className="row g-3 mb-3 small align-items-center">
                                            <div className="col-3 fw-semibold">
                                                Main Menu
                                            </div>
                                            <div className="col-9">
                                                <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
                                            </div>
                                        </div>
                                        <div className="row g-3 small align-items-center">
                                            <div className="col-3 fw-semibold">
                                                Main Menu
                                            </div>
                                            <div className="col-9">
                                                <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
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

export default Role_Permission;
