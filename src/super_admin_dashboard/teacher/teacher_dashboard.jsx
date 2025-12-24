import React from "react";
import {
  ProgressBar,
  Button,
  Dropdown,
  Table,
  Form,
  Card,
} from "react-bootstrap";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { Link } from "react-router-dom";
import "../../styles/dashboard.css";
import { motion } from "framer-motion";
import { Line, Bar } from "react-chartjs-2";
import { Doughnut } from "react-chartjs-2";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);
ChartJS.register(ArcElement, Tooltip, Legend);
function Teacher_Dashboard() {
  const subjects = [
    { name: "Maths", total: 35, completed: 25 },
    { name: "Science", total: 38, completed: 25 },
    { name: "Tamil", total: 26, completed: 25 },
    { name: "English", total: 38, completed: 20 },
    { name: "Social Science", total: 27, completed: 25 },
    { name: "Maths", total: 30, completed: 5 },
  ];

  const getStatus = (completed, total) => {
    const percent = Math.round((completed / total) * 100);
    let variant = "success";
    if (percent < 60) variant = "danger";
    else if (percent < 70) variant = "warning";
    return { percent, variant };
  };

  const lineData = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Hours",
        data: [6, 7, 5, 8, 7, 9, 4],
        fill: false,
        borderColor: "#060D55",
        tension: 0.3,
      },
    ],
  };

  const barData = {
    labels: ["CBSE", "NIOS", "ICSE", "STATE BOARD", "MATRICULATION", "IGCSE", "IB"],
    datasets: [
      {
        label: "Points",
        data: [20, 40, 60, 50, 30, 35, 45],
        backgroundColor: "#06b6d4",
        borderRadius: 8,
      },
    ],
  };

  const data = {
    labels: ["Active", "Inactive", "Live"],
    datasets: [
      {
        data: [12, 3, 5],
        backgroundColor: ["#7ed992", "#2e9e83", "#d9f97e"],
        borderWidth: 3,
        borderRadius: 10,
        cutout: "70%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            <div className="mb-4">
              <h4 className="fw-bold mb-0">Super Admin Panel</h4>
              <small className="text-muted fw-semibold">
                June 28, Wednesday
              </small>
            </div>

            {/* Top Cards */}
            <div className="row g-3 mb-4">
              {/* Time Spent */}
              <motion.div
                className="col-xl-4 col-lg-6 col-md-6 col-12"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">Syllabus</h6>
                    <Button variant="light" size="sm" className="border">
                      View all
                    </Button>
                  </div>

                  <div className="mt-3">
                    <Line
                      data={lineData}
                      options={{ plugins: { legend: { display: false } } }}
                      height={170}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Reward Points */}
              <motion.div
                className="col-xl-4 col-lg-6 col-md-6 col-12"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">Boards</h6>
                    <Button variant="light" size="sm" className="border">
                      View all
                    </Button>
                  </div>

                  <div className="mt-3">
                    <Bar
                      data={barData}
                      options={{ plugins: { legend: { display: false } } }}
                      height={170}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Subject Progress */}
              <motion.div
                className="col-xl-4 col-lg-6 col-md-6 col-12 mb-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div
                  className="rounded-4 p-3 h-100"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">Teacher Status</h6>
                    <Button variant="light" size="sm" className="border">
                      View all
                    </Button>
                  </div>

                  <div className="row mt-4 g-3 d-flex align-items-center ">
                    {/* Left side legends */}
                    <div className="col-12 col-sm-6">
                      <div className="lh-lg">
                        <div className="d-flex align-items-center mb-2">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#7ed992",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Active
                          </span>
                          <span className="ms-2 fw-bold text-dark">12</span>
                        </div>

                        <div className="d-flex align-items-center mb-2">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#2e9e83",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Inactive
                          </span>
                          <span className="ms-2 fw-bold text-dark">3</span>
                        </div>

                        <div className="d-flex align-items-center">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#d9f97e",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Live
                          </span>
                          <span className="ms-2 fw-bold text-dark">5</span>
                        </div>
                      </div>
                    </div>

                    {/* Right side Chart */}
                    <div className="col-12 col-sm-6 d-flex justify-content-center mt-4">
                      <div className="w-100" style={{ maxWidth: "350px" }}>
                        <Doughnut data={data} options={options} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <Card
              className="p-3 shadow-sm rounded-4 mb-4"
              style={{
                backgroundColor: "#fafaff",
                border: "2px solid #eaeaea",
              }}
            >
              {/* Header */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0">Upcoming Classes</h6>
                <div className="d-flex align-items-center gap-2">
                  <Dropdown>
                    <Dropdown.Toggle
                      variant="light"
                      size="sm"
                      className="border"
                    >
                      Today
                    </Dropdown.Toggle>
                  </Dropdown>
                  <Button variant="light" size="sm" className="border">
                    <i className="bi bi-funnel"></i> Filter
                  </Button>
                </div>
              </div>

              {/* Timeline */}
              <div
                className="position-relative border-top pt-3"
                style={{ overflowX: "auto" }}
              >
                {/* Time slots row */}
                <div className="d-flex justify-content-between text-secondary small mb-3 px-1">
                  {[
                    "08:00",
                    "09:00",
                    "10:00",
                    "11:00",
                    "12:00",
                    "13:00",
                    "14:00",
                    "15:00",
                    "16:00",
                    "17:00",
                    "18:00",
                    "19:00",
                    "20:00",
                  ].map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>

                {/* Events layer */}
                <div
                  className="position-relative"
                  style={{ minHeight: "180px" }}
                >
                  {/* Event Example Component */}
                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#55c8ff",
                      left: "5%",
                      top: "10px",
                      width: "220px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <strong>08:00</strong> Lorem ipsum dolor sit amet,
                    consectetur a...
                  </motion.div>

                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#000",
                      left: "5%",
                      top: "70px",
                      width: "120px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <strong>08:00</strong> Lorem Ipsum
                  </motion.div>

                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#38e0b4",
                      left: "22%",
                      top: "10px",
                      width: "120px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <strong>12:00</strong> Lorem Ipsum
                  </motion.div>

                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#6d9bff",
                      left: "30%",
                      top: "70px",
                      width: "120px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <strong>14:30</strong> Lorem Ipsum
                  </motion.div>

                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#000",
                      left: "46%",
                      top: "10px",
                      width: "200px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9 }}
                  >
                    <strong>17:30</strong> Lorem ipsum dolor sit amet
                  </motion.div>

                  <motion.div
                    className="position-absolute text-white rounded-2 px-2 py-1 small"
                    style={{
                      background: "#55c8ff",
                      left: "60%",
                      top: "70px",
                      width: "260px",
                    }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                  >
                    <strong>08:00</strong> Lorem Ipsum sit amet, consectetur
                    adipiscing elit.
                  </motion.div>

                  {/* Current Time Line with animation */}
                  <motion.div
                    className="position-absolute"
                    style={{
                      left: "40%",
                      top: 0,
                      bottom: 0,
                      width: "2px",
                      background: "#4a6cff",
                    }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <span
                      className="position-absolute text-white small px-2 rounded"
                      style={{
                        background: "#4a6cff",
                        top: "-20px",
                        left: "-20px",
                      }}
                    >
                      14:00
                    </span>
                  </motion.div>
                </div>
              </div>
            </Card>

            {/* Table */}
            <div className="container-fluid py-3">
              {/* Title */}
              <motion.h5
                className="fw-bold mb-3"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                User Management
              </motion.h5>

              {/* Search */}
              <motion.div
                className="d-flex justify-content-start mb-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="input-group" style={{ maxWidth: "250px" }}>
                  <Form.Control type="text" placeholder="Search" />
                  <span className="input-group-text bg-white">
                    <GoSearch />
                  </span>
                </div>
              </motion.div>

              {/* Table */}
              <motion.div
                className="table-responsive rounded-4 border"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <Table striped hover className="align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="small fw-bold d-flex">
                        <Form.Check type="checkbox" />
                        S.No
                      </th>
                      <th className="small fw-bold">Emp.ID</th>
                      <th className="small fw-bold">Name</th>
                      <th className="small fw-bold">E-Mail ID</th>
                      <th className="small fw-bold">Phone No</th>
                      <th className="small fw-bold">Address</th>
                      <th className="small fw-bold">Qualification</th>
                      <th className="small fw-bold">Is Active</th>
                      <th className="small fw-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2].map((num) => (
                      <motion.tr
                        key={num}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                      >
                        <td className="px-3 py-2 align-middle">
                          <div className="d-flex align-items-center gap-2">
                            <Form.Check type="checkbox" />
                            <span>{num}</span>
                          </div>
                        </td>

                        <td className="px-3 py-2">BRH001</td>
                        <td className="px-3 py-2">Alyssa Jaskolski</td>
                        <td className="px-3 py-2">
                          Alyssa.Jaskolski@yahoo.com
                        </td>
                        <td className="px-3 py-2">80643 30843</td>
                        <td className="px-3 py-2">
                          60709 Charles Street, To...
                        </td>
                        <td className="px-3 py-2">B.Ed</td>
                        <td className="px-3 py-2">
                          <span
                            className="badge px-3 py-2 rounded-pill"
                            style={{
                              backgroundColor: "#c8ffb9",
                              color: "#065D11",
                              fontSize: "12px",
                            }}
                          >
                            Yes
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <div className="d-flex gap-2">
                            <Button size="sm" variant="outline-primary">
                              <FaEye />
                            </Button>
                            <Link to="/superadmin/teacher/usermanagement/edit">
                              <Button size="sm" variant="outline-warning">
                                <FaEdit />
                              </Button>
                            </Link>
                            <Button size="sm" variant="outline-danger">
                              <FaTrash />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </Table>
              </motion.div>

              {/* Pagination */}
              <motion.div
                className="d-flex justify-content-end mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <nav>
                  <ul className="pagination custom-pagination mb-0">
                    <li className="page-item disabled">
                      <span className="page-link">&lt;</span>
                    </li>
                    <li className="page-item active">
                      <span className="page-link">1</span>
                    </li>
                    <li className="page-item">
                      <span className="page-link">2</span>
                    </li>
                    <li className="page-item">
                      <span className="page-link">3</span>
                    </li>
                    <li className="page-item disabled">
                      <span className="page-link">...</span>
                    </li>
                    <li className="page-item">
                      <span className="page-link">16</span>
                    </li>
                    <li className="page-item">
                      <span className="page-link">&gt;</span>
                    </li>
                  </ul>
                </nav>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
    .custom-pagination .page-item .page-link {
  border: none;
  border-radius: 8px;
  margin: 0 3px;
  padding: 8px 14px;
  background-color: #f1f8f3; /* light green bg */
  color: #1a1a3d; /* dark text */
  font-weight: 500;
}

.custom-pagination .page-item.active .page-link {
  background-color: #0a0a61; /* dark blue */
  color: #fff;
}

.custom-pagination .page-item.disabled .page-link {
  background-color: #f1f1f1; /* light grey */
  color: #aaa;
}

.custom-pagination .page-link:hover {
  background-color: #dff0e0; /* hover green */
  color: #000;
}

    `}</style>
    </div>
  );
}

export default Teacher_Dashboard;
