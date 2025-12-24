import React from "react";
import { Dropdown, Table, Form, Card, Button } from "react-bootstrap";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { motion } from "framer-motion";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router-dom";

function Teacher_Live_History() {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            {/* Table */}
            <div className="container-fluid py-3">
              {/* Title */}
              <motion.h5
                className="fw-bold mb-3"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Live Class History
              </motion.h5>

              {/* Search */}
              <motion.div
                className="mt-5 mb-4"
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
                      <th className="small fw-bold">Subject</th>
                      <th className="small fw-bold">Name</th>
                      <th className="small fw-bold">Date</th>
                      <th className="small fw-bold">Start Time</th>
                      <th className="small fw-bold">End Time</th>
                      <th className="small fw-bold">Board</th>
                      <th className="small fw-bold">Grade</th>
                      <th className="small fw-bold">Duration</th>
                      <th className="small fw-bold">Action</th>
                      <th className="small fw-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Row 1 */}
                    <motion.tr
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <td className="px-3 py-2 align-middle">
                        <div className="d-flex align-items-center gap-2">
                          <Form.Check type="checkbox" />
                          <span>1</span>
                        </div>
                      </td>
                      <td className="px-3 py-2">English</td>
                      <td className="px-3 py-2">Manju</td>
                      <td className="px-3 py-2">03-04-2025</td>
                      <td className="px-3 py-2">10 am</td>
                      <td className="px-3 py-2">12:40 pm</td>
                      <td className="px-3 py-2">CBSE</td>
                      <td className="px-3 py-2">6th Standard</td>
                      <td className="px-3 py-2">2 Hours 40 Minutes</td>
                      <td className="px-3 py-2">
                        <div className="d-flex gap-2">
                          <Button size="sm" variant="outline-primary">
                            <FaEye />
                          </Button>
                         
                          <Button size="sm" variant="outline-danger">
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className="badge px-3 py-2 rounded-pill"
                          style={{
                            backgroundColor: "#d4f8d4",
                            color: "#0a7a0a",
                            fontSize: "12px",
                            width:'110px'
                          }}
                        >
                          Completed
                        </span>
                      </td>
                    </motion.tr>

                    {/* Row 2 */}
                    <motion.tr
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <td className="px-3 py-2 align-middle">
                        <div className="d-flex align-items-center gap-2">
                          <Form.Check type="checkbox" />
                          <span>2</span>
                        </div>
                      </td>
                      <td className="px-3 py-2">Tamil</td>
                      <td className="px-3 py-2">Arun</td>
                      <td className="px-3 py-2">03-04-2025</td>
                      <td className="px-3 py-2">10 am</td>
                      <td className="px-3 py-2">12:40 pm</td>
                      <td className="px-3 py-2">STATEBOARD</td>
                      <td className="px-3 py-2">6th Standard</td>
                      <td className="px-3 py-2">2 Hours 40 Minutes</td>
                      <td className="px-3 py-2">
                        <div className="d-flex gap-2">
                          <Button size="sm" variant="outline-primary">
                            <FaEye />
                          </Button>
                         
                          <Button size="sm" variant="outline-danger">
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className="badge px-3 py-2 rounded-pill"
                          style={{
                            backgroundColor: "#ffe3e3",
                            color: "#b00020",
                            fontSize: "12px",
                            width:'110px'
                          }}
                        >
                          Waiting
                        </span>
                      </td>
                    </motion.tr>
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

export default Teacher_Live_History;
