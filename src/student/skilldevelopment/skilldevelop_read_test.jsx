import React from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";

const Self_Develop_Read_Test = () => {
    return (
        <>
            <div className="dashboard">
                <Navbar />
                <div id="wrapper">
                    <Sidebar />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-3">
                            <div className="mb-4 d-flex justify-content-between">
                                <a href="/skills/preview/read/pdf" className="text-decoration-none text-black" style={{ color: '#170645', fontSize: '14px' }}>
                                    <i className="fa-solid fa-arrow-left me-2"></i> Back
                                </a>
                                {/* <a href="/skills/preview/read/test" className="btn btn-custom" style={{ color: '#170645', fontSize: '14px' }}>
                                    Start Test
                                </a> */}
                            </div>


                            <div className="card p-3 border-0 shadow-sm">
                                ...
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Self_Develop_Read_Test;
