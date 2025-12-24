import React, { useState, useMemo } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { BiTimeFive } from "react-icons/bi"; // For Pending icon
import { useNavigate } from 'react-router-dom';
import { TimePicker } from 'react-accessible-time-picker';
import { FaClock } from "react-icons/fa";
import Sidebar from "../../layouts/sidebar";

const Superadmin_Approve_Vendors = () => {
    const [isToggled, setIsToggled] = useState(false);
    const toggleSidebar = () => setIsToggled(!isToggled);


    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/superadmin/vendor-dashboard');
    };



    // Time
    const [selectedTime, setSelectedTime] = useState("Select Time");

    const timeOptions = [];
    for (let h = 1; h <= 12; h++) {
        for (let m of ["00", "30"]) {
            timeOptions.push(`${h}:${m} AM`);
            timeOptions.push(`${h}:${m} PM`);
        }
    }

    const handleTimeSelect = (time) => {
        setSelectedTime(time);
    };
    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid p-3">
                        <div className="d-flex justify-content-between w-100 mt-3 mb-3">
                            <p className="fw-semibold fs-5 mb-0" >All Vendors</p>
                            <div onClick={handleClick} style={{ cursor: 'pointer' }}>

                                <i class="fa-solid fa-arrow-left fs-6 me-2"></i> Back

                            </div>
                        </div>
                        <div className="container-fluid">

                            <Form className="p-4">
                                <Row className="mb-3">

                                    <Col md={7}>


                                        <Row className="align-items-center mb-3">
                                            <Col md={3}>
                                                <div
                                                    className="border border-2 rounded bg-light mb-2"
                                                    style={{ width: "80px", height: "100px", margin: "auto" }}
                                                /></Col>
                                            <Col md={1}>:</Col>
                                            <Col md={8}>
                                                <Form.Text className="fw-semibold text-dark text-decoration-underline" style={{ cursor: "pointer" }}>
                                                    + Upload Image
                                                </Form.Text>
                                            </Col>
                                        </Row>



                                        {[
                                            ["Business name", "AR Academy"],
                                            ["Mobile number", "99999 88888"],
                                            ["E-mail Address", "ARAcademy@gmail.com"],
                                            ["Address", "53-2, Third Floor 3rd Cross, MKP Colony Main S..."],
                                            ["Pin code", "641000"],
                                            ["Locality", "Ganapathy"],
                                            ["City", "Coimbatore"],
                                            ["State", "Tamil Nadu"],
                                            ["Country", "India"],
                                        ].map(([label, value], i) => (
                                            <Row className="align-items-center mb-3" key={i}>
                                                <Col md={3}><Form.Label className="mb-0 fw-semibold">{label} </Form.Label></Col>
                                                <Col md={1}>:</Col>
                                                <Col md={8}>
                                                    <Form.Control type="text" defaultValue={value} />
                                                </Col>
                                            </Row>
                                        ))}

                                        <Row className="align-items-center mb-3">
                                            <Col md={3}>
                                                <Form.Label className="mb-0 fw-semibold">Time</Form.Label>
                                            </Col>

                                            <Col md={1} className="fw-bold fs-5 text-center">:</Col>

                                            {/* From Time */}
                                            <Col md={7}>
                                                <Row className="g-3">
                                                    <Col md={12}>
                                                        <div className="row">
                                                            <div className="col-2">
                                                                <label className="fw-semibold mb-0" style={{ width: '30px' }}>From</label>
                                                            </div>
                                                            <div className="col-1">:</div>
                                                            <div className="col-9">
                                                                <div className="dropdown">
                                                                    <button
                                                                        className="btn border border-1 dropdown-toggle d-flex align-items-center gap-2"
                                                                        type="button"
                                                                        data-bs-toggle="dropdown"
                                                                        aria-expanded="false"
                                                                        style={{ fontSize: "12px", padding: "10px 20px" }}
                                                                    >
                                                                        <FaClock /> {selectedTime}
                                                                    </button>
                                                                    <ul
                                                                        className="dropdown-menu"
                                                                        style={{ fontSize: "12px", maxHeight: "250px", overflowY: "auto" }}
                                                                    >
                                                                        {timeOptions.map((time, idx) => (
                                                                            <li key={idx}>
                                                                                <button
                                                                                    className="dropdown-item"
                                                                                    type="button"
                                                                                    onClick={() => handleTimeSelect(time)}
                                                                                >
                                                                                    {time}
                                                                                </button>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Col>

                                                    <Col md={12}>
                                                        <div className="row">
                                                            <div className="col-2">
                                                                <label className="fw-semibold mb-0" style={{ width: '30px' }}>To</label>
                                                            </div>
                                                            <div className="col-1">:</div>
                                                            <div className="col-9">
                                                                <div className="dropdown">
                                                                    <button
                                                                        className="btn border border-1 dropdown-toggle d-flex align-items-center gap-2"
                                                                        type="button"
                                                                        data-bs-toggle="dropdown"
                                                                        aria-expanded="false"
                                                                        style={{ fontSize: "12px", padding: "10px 20px" }}
                                                                    >
                                                                        <FaClock /> {selectedTime}
                                                                    </button>
                                                                    <ul
                                                                        className="dropdown-menu"
                                                                        style={{ fontSize: "12px", maxHeight: "250px", overflowY: "auto" }}
                                                                    >
                                                                        {timeOptions.map((time, idx) => (
                                                                            <li key={idx}>
                                                                                <button
                                                                                    className="dropdown-item"
                                                                                    type="button"
                                                                                    onClick={() => handleTimeSelect(time)}
                                                                                >
                                                                                    {time}
                                                                                </button>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Col>

                                        </Row>


                                        <div className="mt-4" style={{ display: 'flex', gap: '12px' }}>
                                            <button
                                                type="submit"
                                                style={{
                                                    padding: '10px 30px',
                                                    backgroundColor: '#06103B',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    fontSize: '14px',
                                                    fontWeight: '500',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Verify
                                            </button>
                                            <button
                                                type="button"
                                                // onClick={handleViewClose}
                                                style={{
                                                    padding: '10px 30px',
                                                    backgroundColor: 'white',
                                                    color: '#111',
                                                    border: '1px solid #d1d5db',
                                                    borderRadius: '4px',
                                                    fontSize: '14px',
                                                    fontWeight: '500',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Decline
                                            </button>
                                        </div>

                                    </Col>
                                </Row>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default Superadmin_Approve_Vendors;
