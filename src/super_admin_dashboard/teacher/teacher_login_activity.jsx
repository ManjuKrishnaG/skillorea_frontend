import React from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { motion } from "framer-motion";
import { Table, Form, Button } from "react-bootstrap";
import { FaFilter, FaCalendarAlt } from "react-icons/fa";
import { GoSearch } from "react-icons/go";

function Teacher_Login_Activity() {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            {/* Title */}
            <motion.h5
              className="fw-bold mb-3"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Login Activity
            </motion.h5>

            {/* Search & Filter */}
            <motion.div
              className="mt-5 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="input-group" style={{ maxWidth: "250px" }}>
                  <Form.Control type="text" placeholder="Search" />
                  <span className="input-group-text bg-white">
                    <GoSearch />
                  </span>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Button
                    className="p-2 text-dark btn-sm bg-white"
                    style={{ border: "1px solid #070759" }}
                  >
                    <FaFilter />
                  </Button>
                  <Button
                    className="p-2 text-dark btn-sm bg-white"
                    style={{ border: "1px solid #070759" }}
                  >
                    Today
                  </Button>
                  <Button
                    className="p-2 text-dark btn-sm bg-white"
                    style={{ border: "1px solid #070759" }}
                  >
                    Week
                  </Button>
                  <Button
                    className="p-2 text-dark btn-sm bg-white"
                    style={{ border: "1px solid #070759" }}
                  >
                    Month
                  </Button>
                  <Button
                    className="p-2 text-dark btn-sm bg-white"
                    style={{ border: "1px solid #070759" }}
                  >
                    <FaCalendarAlt />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Table */}
            <motion.div
              className="table-responsive rounded-4 border"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Table hover className="align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="small fw-bold">
                      <div className="d-flex align-items-center gap-2">
                        <Form.Check type="checkbox" />
                        <span>S.No</span>
                      </div>
                    </th>
                    <th>Date</th>
                    <th>Start Time</th>
                    <th>Ending Time</th>
                    <th>Total Hours</th>
                  </tr>
                </thead>
                <tbody>
                  <motion.tr
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <td className="px-3 py-2 align-middle">
                      <div className="d-flex align-items-center gap-2">
                        <Form.Check type="checkbox" />
                        <span>1</span>
                      </div>
                    </td>
                    <td className="px-3 py-2">17 Jan 2025</td>
                    <td className="px-3 py-2">05:00:16 PM</td>
                    <td className="px-3 py-2">06:05:16 PM</td>
                    <td className="px-3 py-2">1 Hour 5 Minutes</td>
                  </motion.tr>

                  <motion.tr
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <td className="px-3 py-2 align-middle">
                      <div className="d-flex align-items-center gap-2">
                        <Form.Check type="checkbox" />
                        <span>2</span>
                      </div>
                    </td>
                    <td className="px-3 py-2">17 Jan 2025</td>
                    <td className="px-3 py-2">07:02:43 PM</td>
                    <td className="px-3 py-2">09:05:43 PM</td>
                    <td className="px-3 py-2">2 Hours 3 Minutes</td>
                  </motion.tr>
                </tbody>
              </Table>
            </motion.div>

            {/* Pagination */}
            <motion.div
              className="d-flex justify-content-end mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <nav>
                <ul className="pagination custom-pagination mb-0">
                  <motion.li
                    className="page-item disabled"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                  >
                    <span className="page-link">&lt;</span>
                  </motion.li>

                  <motion.li
                    className="page-item active"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                  >
                    <span className="page-link">1</span>
                  </motion.li>

                  <motion.li
                    className="page-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.1 }}
                  >
                    <span className="page-link">2</span>
                  </motion.li>

                  <motion.li
                    className="page-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                  >
                    <span className="page-link">3</span>
                  </motion.li>

                  <motion.li
                    className="page-item disabled"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.3 }}
                  >
                    <span className="page-link">...</span>
                  </motion.li>

                  <motion.li
                    className="page-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.4 }}
                  >
                    <span className="page-link">16</span>
                  </motion.li>

                  <motion.li
                    className="page-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                  >
                    <span className="page-link">&gt;</span>
                  </motion.li>
                </ul>
              </nav>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Custom Pagination Style */}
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

export default Teacher_Login_Activity;
