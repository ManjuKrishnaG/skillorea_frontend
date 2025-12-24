import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import Sidebar from "../../layouts/sidebar";
// import { Modal } from "bootstrap";

const Edit_Wellness_Sports = () => {
    const [isToggled, setIsToggled] = useState(false);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4 mb-2">
                            <p className="fw-semibold fs-5">Edit Sports and wellness</p>
                            <div className="text-center">
                                <div className="text-center">
                                    <a
                                        href="/superadmin/wellness"
                                        className="btn px-3 me-2 py-2"
                                        style={{
                                            background: "#170645",
                                            color: "#fff",
                                            fontSize: "14px",
                                        }}
                                    >
                                        <i class="fa-solid fa-arrow-left me-1"></i>Back
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-9 col-lg-12 col-12">
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Business name
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Mobile number
                                    </div> <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        E-mail Address
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Main category
                                    </div> <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Sub category
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Address
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Pin code
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        City
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        State
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Country
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <input type="type" class="form-control" placeholder="" />
                                    </div>
                                </div>
                                <div className="row g-2 mt-1">
                                    <div className="col-3 small">
                                        Time
                                    </div>
                                    <div className="col-1">
                                        :
                                    </div>
                                    <div className="col-4">
                                        <div className="row g-2">
                                            <div className="col-3">
                                                <span className="small">From <span className="text-muted small">(Select Open Time)</span></span></div>
                                            <div className="col">
                                                <input type="time" class="form-control" placeholder="d" />
                                            </div>
                                        </div>
                                        <div className="row g-2 mt-1">
                                            <div className="col-3">
                                                <span className="small">To <span className="text-muted small">(Select Close Time)</span></span></div>
                                            <div className="col">
                                                <input type="time" class="form-control" placeholder="" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="mt-4 mb-2">
                            <button
                                type="button"
                                className="btn btn-custom rounded-3 px-4 py-2"
                            >
                                Update
                            </button>
                          
                           
                        </div>
                    </div>


                </div>
            </div>
        </div>



    );
};

export default Edit_Wellness_Sports;