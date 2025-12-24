import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import Sidebar from "../../layouts/sidebar";

const Edit_Permission_List = () => {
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
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">Edit Permission</p>
                            <div className="text-center">
                                <a
                                    href="/superadmin/permission"
                                    className="btn px-3 me-2 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}
                                >
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                                </a>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-8">
                                <form>
                                    <div className="mb-3 row">
                                        <label className="col-sm-4 col-form-label" style={{ fontSize: "15px" }}>
                                            Main Permission Category
                                        </label>
                                        <div className="col-sm-8">
                                            <input type="text" className="form-control" placeholder="Permission Heading"/>
                                        </div>
                                    </div>
 
                                    {/* Sub Permission Categories */}
                                    <div className="mb-3 row">
                                        <label className="col-sm-12" style={{ fontSize: "15px" }}>
                                            Sub Permission Category:
                                        </label>
                                        <div className="col-sm-8 mt-3">
                                            {subCategories.map((category, index) => (
                                                <div className="input-container" key={index}>
                                                    <span>{index + 1}.</span>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter category"
                                                        value={category}
                                                        onChange={(e) => handleSubCategoryChange(index, e.target.value)}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Add More Sub Permission Categories */}
                                    <div className="add-more d-flex justify-content-center">
                                        <span onClick={addSubCategory} style={{ cursor: "pointer" }}>
                                            <i
                                                className="fas fa-plus fs-5 rounded-1 me-2"
                                                style={{
                                                    backgroundColor: "#170645",
                                                    color: "#fff",
                                                    padding: "5px",
                                                    cursor: "pointer",
                                                }}
                                            ></i> Add more
                                        </span>
                                    </div>

                                    {/* Lessons Section */}
                                    {lessons.map((lesson, index) => (
                                        <div className="col-9 p-4 mt-3 bg-light rounded-3 shadow-sm" key={index}>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="mb-3 row align-items-center">
                                                        <label className="col-sm-3 col-form-label fw-semibold">
                                                            Lesson Title:
                                                        </label>
                                                        <div className="col-sm-6">
                                                            <input type="text" className="input-box form-control" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="mb-3 row align-items-center">
                                                        <label className="col-sm-3 col-form-label fw-semibold">
                                                            Upload Lesson:
                                                        </label>
                                                        <div className="col-sm-6">
                                                            <div className="file-upload">
                                                                <input type="file" className="border-0" />
                                                                <i className="fas fa-upload"></i>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Add More Lessons */}
                                    {/* <div className="text-center mt-5 row">
                                         <span
                                            className="text-dark col-9"
                                            onClick={addLesson}
                                            style={{ cursor: "pointer" }}
                                        >
                                            <i
                                                className="fas fa-plus fs-5 rounded-1 me-2"
                                                style={{
                                                    backgroundColor: "#170645",
                                                    color: "#fff",
                                                    padding: "5px",
                                                    cursor: "pointer",
                                                }}
                                            ></i>
                                            <span className="mb-3"> Add more</span>
                                        </span>
                                    </div> */}

                                    <div className="text-start mt-4">
                                        <button type="button" className="btn btn-custom">
                                            Submit
                                        </button>
                                        <button type="button" className="btn btn-custom-1 ms-3">
                                            Back
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                {`
                .input-container {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 10px;
                }
                input {
                    border: 1px solid #000;
                    padding: 8px !important;
                    width: 250px;
                    outline: none;
                    border-radius: 10px !important;
                }
                .extra-inputs {
                    margin-top: 10px;
                }
                .add-more {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    cursor: pointer;
                    margin-top: 10px;
                }
                .btn-custom {
                    background-color: #170645;
                    color: #fff;
                    border-radius: 8px !important;
                    padding: 9px 20px !important;
                    font-size: 14px;
                }
                .btn-custom:hover {
                    background-color: #1d143a;
                    color: #fff;
                }
                .btn-custom-1 {
                    border: 1px solid #170645;
                    color: #170645;
                    border-radius: 8px !important;
                    padding: 9px 20px !important;
                    font-size: 14px;
                }
                .btn-custom-1:hover {
                    background-color: #170645;
                    color: #fff;
                    border-radius: 8px !important;
                    font-size: 14px;
                }
                `}
            </style>
        </div>
    );
};

export default Edit_Permission_List;
