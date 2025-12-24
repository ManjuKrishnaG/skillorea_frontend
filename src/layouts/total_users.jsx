import React, { useEffect, useState } from "react";
import { Modal, Button, Badge, Container, Row, Col } from "react-bootstrap";
import { FaUsers } from "react-icons/fa";
import { student_subscribers_list } from "../api_services/apiService";

const TotalUserBadge = () => {
  const [show, setShow] = useState(false);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await student_subscribers_list();
        if (res?.success) {
          setStats(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch student stats", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const styles = {
    mainDiv: {
      display: "inline-flex",
      alignItems: "center",
      color: "#01B02D",
      fontSize: "14px",
      fontWeight: "500",
    },
    icon: {
      width: "20px",
      height: "20px",
      marginRight: "6px",
      fill: "#01B02D",
    },
  };
  return (
    <>
      {/* Badge Button */}
      <Button
        variant="primary"
        onClick={handleShow}
        className="d-flex align-items-center gap-2 border me-3"
        style={{ backgroundColor: "#070759", borderRadius: "8px" }}
      >
        <FaUsers size={20} />
        <span className="small fw-semibold">
          {stats?.studentsWithBoardData}
        </span>
      </Button>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton className="mx-3">
          <div style={styles.mainDiv}>
            <FaUsers size={20}  style={styles.icon} />
            <span>Active users : {stats?.liveStudents}</span>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center mb-3">
            <h5 className="fw-semibold" style={{ color: "#070759" }}>
              Number of Users
            </h5>
          </div>

          <div className="d-flex justify-content-center">
            <table className="table table-borderless" style={{ width: "80%" }}>
              <thead>
                <tr className="fw-semibold" style={{ color: "#070759" }}>
                  <th className="p-2 fw-semibold" style={{ color: "#070759" }}>
                    Boards
                  </th>
                  <th
                    className="p-2 fw-semibold"
                    style={{
                      width: "40px",
                      textAlign: "center",
                      color: "#070759",
                    }}
                  ></th>
                  <th className="p-2 fw-semibold" style={{ color: "#070759" }}>
                    Students
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>STATE BOARD</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.["STATE BOARD"]?.totalCount}</td>
                </tr>
                <tr>
                  <td>CBSE</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.CBSE?.totalCount}</td>
                </tr>

                <tr>
                  <td>MATRICULATION</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.MATRICULATION?.totalCount}</td>
                </tr>
                <tr>
                  <td>IB</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.IB?.totalCount}</td>
                </tr>
                <tr>
                  <td>ICSE</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.ICSE?.totalCount}</td>
                </tr>
                <tr>
                  <td>IGCSE</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.IGCSE?.totalCount}</td>
                </tr>
                <tr>
                  <td>NIOS</td>
                  <td>:</td>
                  <td>{stats?.boardWiseStats?.NIOS?.totalCount}</td>
                </tr>
                <tr className="fw-semibold" style={{ color: "#070759" }}>
                  <td className="fs-6" style={{ color: "#070759" }}>
                    Total students
                  </td>
                  <td className="fs-6" style={{ color: "#070759" }}>
                    :
                  </td>
                  <td className="fs-6" style={{ color: "#070759" }}>
                    {stats?.studentsWithBoardData}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
      </Modal>
      <style>
        {`
        
        table {
  border: none !important;
}
table th, table td {
  border: none !important;
}


`}
      </style>
    </>
  );
};

export default TotalUserBadge;
