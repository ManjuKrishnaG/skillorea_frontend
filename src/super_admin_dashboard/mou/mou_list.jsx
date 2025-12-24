import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/super_admin/dashboard.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import { use } from "react";
import { fetchMouList } from "../../redux/super_admin/moulistSlice.js";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../../components/pagination.jsx";
import { useDebounce } from "../../hooks/useDebounce.js";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
const Underline = ({ width = "150px", children }) => (
  <span
    style={{ borderBottom: "1px solid #000", display: "inline-block", width }}
  >
    {children}
  </span>
);

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
//   ChartDataLabels
);


function MyVerticallyCenteredModal(props) {
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton></Modal.Header>
      <Modal.Body>
        <div
          className="bg-white px-3 mt-4"
          style={{
            fontFamily: "Times New Roman, serif",
            fontSize: "12pt",
            lineHeight: "1.6",
            maxHeight: "70vh", // Adjust based on your preference
            overflowY: "auto",
          }}
        >
          <div className="text-center mb-5">
            <div className="fw-bold fs-5 mb-3">
              MEMORANDUM OF UNDERSTANDING (MOU)
            </div>
            <div className="fw-bold fs-5 mb-2">BETWEEN</div>
            <div className="fw-bold fs-5 mb-2">
              BR ACADEMY PRIVATE LTD, COIMBATORE
            </div>
            <div className="fw-bold fs-5 mb-2">AND</div>
            <div className="my-4 text-center">
              <span className="fw-bold">
                -----------------------------------------------
              </span>
            </div>
          </div>

          <div className="text-center fw-bold fs-5 mb-4">
            MEMORANDUM OF UNDERSTANDING
          </div>

          {/* Section 1 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">1. Parties</div>
            <p>
              This MoU is made on this <Underline width="30px">24</Underline>{" "}
              day of <Underline width="80px">July</Underline>, 2025 between the
              following parties:-
            </p>
            <p>
              BR Academy Private Ltd., an educational technology company focused
              on providing Sports & Arts education and training programs for
              school children, with its principal place of business at RSV
              Towers, 1247 Mettupalayam Road, Near Saibaba Temple, Coimbatore.
              641 043 hereinafter referred to as “EduTech”.
            </p>
            <p>
              <Underline width="300px">XYZ Sports Academy</Underline>, an
              organization that owns and operates sports, arts training
              facilities, coaching staff, and related services, with its
              principal place of business at{" "}
              <Underline width="300px">
                No.45, North Street, Chennai - 600001
              </Underline>{" "}
              <Underline width="300px">XYZ Academy</Underline>{" "}
              <Underline width="300px">xyzacademy@email.com</Underline>,
              hereinafter referred to as “Sports Platform”.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">2. Purpose</div>
            <p>
              The purpose of this MoU is to establish a collaborative
              partnership to promote and deliver{" "}
              <strong>sports education and Arts activities</strong> through the{" "}
              <strong>Skillorea™ App</strong>, using the Sports Platform's
              physical infrastructure and coaching expertise.
            </p>
            <ul>
              <li>
                Develop and deliver blended sports and Arts training programs
                (on-field training).
              </li>
              <li>
                Provide access to quality coaches, Sports & Arts facilities, and
                resources for school students.
              </li>
              <li>
                Promote physical education, fitness, and sports and Arts skills
                among school children.
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">3. Scope of Collaboration</div>
            <p className="fw-bold">BR Academy shall:</p>
            <ul>
              <li>
                Provide leads through digital mode to access your sports and
                Arts academy.
              </li>
              <li>
                Facilitate online registration, scheduling, and progress
                tracking for students.
              </li>
              <li>
                Promote programs through its Skillorea™ App and other channels.
              </li>
            </ul>
            <p className="fw-bold">Sports & Arts Platform shall:</p>
            <ul>
              <li>
                Provide qualified coaches and trainers for on-field sessions.
              </li>
              <li>
                Make sports grounds, equipment, and facilities available as
                scheduled.
              </li>
              <li>
                Ensure safety and well-being of students during physical
                activities.
              </li>
              <li>
                Medical expenses for members during visits will be borne by the
                sending party.
              </li>
            </ul>
            <p className="fw-bold">Both Parties shall:</p>
            <ul>
              <li>Conduct regular assessments and feedback.</li>
              <li>Organize competitions, camps, and events mutually.</li>
              <li>Resolve disputes amicably through consultations.</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">4. Financial Arrangement</div>
            <ul>
              <li>Rs.100 per student per visit (1 hour/day, 20 hrs/month).</li>
              <li>Marketing and other expenses will not be deducted.</li>
              <li>
                Monthly settlements by 10<sup>th</sup> through electronic mode.
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">5. Confidentiality</div>
            <p>
              Parties will maintain confidentiality regarding data, content, and
              finances during the MoU.
            </p>
          </div>

          {/* Section 6 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">6. Duration and Termination</div>
            <ul>
              <li>Valid for 3 years from signing date.</li>
              <li>60 days’ notice for termination by either party.</li>
              <li>Immediate termination on legal/material breach.</li>
            </ul>
          </div>

          {/* Section 7 */}
          <div className="mb-4">
            <div className="fw-bold mb-3">7. General Provisions</div>
            <ul>
              <li>
                This MoU shows intent but is not legally binding except
                confidentiality & financial terms.
              </li>
              <li>
                Any additional operational or licensing agreements will be made
                separately.
              </li>
            </ul>
          </div>

          {/* Signatures */}
          <div className="mt-5">
            <div className="fw-bold mb-4">Signed by:</div>

            <div className="mb-5">
              <div className="fw-bold mb-2">For BR Academy Private Ltd:</div>
              <div>Name: Vimalakannan N</div>
              <div>Designation: Director</div>
              <div>
                Signature: <Underline width="200px" />
              </div>
              <div>
                Date: <Underline width="200px">24/07/2025</Underline>
              </div>
            </div>

            <div>
              <div className="fw-bold mb-2">For Sports or Arts Academy:</div>
              <div>
                Academy Name: <Underline width="300px">XYZ Academy</Underline>
              </div>
              <div>
                Signing Authority Name:{" "}
                <Underline width="300px">Mr. Rajesh Kumar</Underline>
              </div>
              <div>
                Designation:{" "}
                <Underline width="300px">Founder & Head Coach</Underline>
              </div>
              <div>
                Signature: <Underline width="200px" />
              </div>
              <div>
                Date: <Underline width="200px">24/07/2025</Underline>
              </div>
              <div>
                Mobile No: <Underline width="200px">9876543210</Underline>
              </div>
              <div>
                Email ID:{" "}
                <Underline width="250px">xyzacademy@email.com</Underline>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Link
          to="/superadmin/mou/list/Add"
          className="small text-decoration-none rounded-2 py-1 small fw-semibold btn-custom"
        >
          <span data-translate>Continue to Fill this Form</span>
        </Link>
        {/* <Button onClick={props.onHide}></Button> */}
      </Modal.Footer>
    </Modal>
  );
}
const Mou_List = () => {
  const dispatch = useDispatch();
  const { vendorMOU } = useSelector((state) => state.moulist);
  const [isToggled, setIsToggled] = useState(false);
  const [activeTab, setActiveTab] = useState("Week");
  const [currentPage, setCurrentPage] = useState(
    vendorMOU.pagination?.currentPage || 1
  );
  const [searchItem, setSearchItem] = useState("");
  const [modalType, setModalType] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const debouncedSearchTerm = useDebounce(searchItem, 300);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const handleSeach = (e) => {
    setSearchItem(e.target.value);
    setCurrentPage(1);
  };

  const handleOpenModal = (type, row) => {
    setModalType(type);
    setSelectedRow(row);
  };

  const handleCloseModal = () => {
    setModalType(null);
    setSelectedRow(null);
  };

  const data = [
    {
      sno: 1,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Roderick Rogahn",
      mobileNumber: "(526) 784-4494",
      emailAddress: "horace20@hotmail.com",
    },
    {
      sno: 2,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Della Brown",
      mobileNumber: "(257) 770-5641",
      emailAddress: "moses24@gmail.com",
    },
    {
      sno: 3,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Maxine Durgan",
      mobileNumber: "(467) 294-5139",
      emailAddress: "ivan80@gmail.com",
    },
    {
      sno: 4,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Santos Ullrich",
      mobileNumber: "278-700-3934",
      emailAddress: "judy35@yahoo.com",
    },
    {
      sno: 5,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Glenda Kilback",
      mobileNumber: "195-764-2190",
      emailAddress: "charles87@yahoo.com",
    },
    {
      sno: 6,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Rachael Rempel",
      mobileNumber: "(682) 318-5392",
      emailAddress: "hugh13@gmail.com",
    },
    {
      sno: 7,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Shaun Keebler",
      mobileNumber: "1-747-776-1068",
      emailAddress: "hilda59@hotmail.com",
    },
    {
      sno: 8,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Tiffany Flatley",
      mobileNumber: "1-798-215-8564",
      emailAddress: "ivan52@yahoo.com",
    },
    {
      sno: 9,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Julia Jast",
      mobileNumber: "424-173-6551",
      emailAddress: "roberto50@hotmail.com",
    },
    {
      sno: 10,
      date: "01-02-2025",
      academyName: "AR Academy",
      signingAuthorityName: "Harvey Ward",
      mobileNumber: "121-151-4029",
      emailAddress: "alonzo24@yahoo.com",
    },
  ];

  useEffect(() => {
    dispatch(
      fetchMouList({
        page: currentPage,
        search: debouncedSearchTerm,
        limit: 10,
      })
    );
  }, [currentPage, debouncedSearchTerm, dispatch]);

  console.log("vendorMOU", vendorMOU);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
    }
  };

  const handleNextPage = () => {
    const totalPages = vendorMOU?.pagination?.totalPages || 1;
    if (currentPage < totalPages) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
    }
  };

  const handleDetailView = (selectedItem) => {
    setModalType("view");
    setSelectedRow(selectedItem);
  };
  const [modalShow, setModalShow] = React.useState(false);


const defaultLineData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Hours',
    data: [0, 0, 0, 0, 0, 0, 0],
    borderColor: '#060D55',
    backgroundColor: 'rgba(6, 13, 85, 0.1)',
    tension: 0.4
  }]
};

const defaultBarData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  datasets: [{
    label: 'Points',
    data: [0, 0, 0, 0],
    backgroundColor: '#060D55'
  }]
}
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <style>{`
              .table-striped tbody tr:nth-of-type(odd) { background-color: #e8e8fe !important; }
              .action-buttons { display: flex; gap: 5px; justify-content: center; }
              .btn-action { width: 30px; height: 30px; border-radius: 4px; border: none; display: flex; align-items: center; justify-content: center; font-size: 14px; cursor: pointer; }
              .btn-view { background-color: #0253F2; color: white; }
              .btn-edit { background-color: #F4A100; color: white; }
              .btn-delete { background-color: #E51414; color: white; }
              .btn-action:hover { opacity: 0.8; }
              .deii-pagination { display: flex; justify-content: end; align-items: center; gap: 8px; margin-top: 20px; font-size: 14px; }
              .deii-pagination .page { padding: 4px 10px; border-radius: 5px; }
              .deii-pagination .active { background: #EEF4FF; color: #2970FF; }
              .checkbox-column { width: 40px; }
              .checkbox-input { transform: scale(1.2); }
            `}</style>

            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-semibold">MOU</h5>
              {/* <Link
                to="/superadmin/mou/list/Add"
                className="small text-decoration-none rounded-2 py-1 small fw-semibold btn-custom"
              >
                <span data-translate>+ Add Form</span>
              </Link> */}
              {/* <Button
                className="small text-decoration-none rounded-2 py-1 small fw-semibold btn-custom"
                style={{fontSize:'14px'}}
                onClick={() => setModalShow(true)}
              >
                <span data-translate>+ Add Form</span>
              </Button> */}

              <MyVerticallyCenteredModal
                show={modalShow}
                onHide={() => setModalShow(false)}
              />
            </div>


            

            
 <div className="row g-3 mb-4">
              {/* Time Spent */}
               <div
                className="col-md-4"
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
                  <p className="fw-bold text-muted small mb-0">Time Spend</p>
                  <h6 className="fw-bold d-flex align-items-center" style={{ gap: "8px", lineHeight: "1" }}>
  <span> </span>
  {/* {summary?.growthFromAverage !== undefined && ( */}
    <span
      className="growth-badge"
      style={{
        // color: summary.growthFromAverage >= 0 ? "green" : "red",
        fontSize: "0.85rem",
        fontWeight: "500",
        lineHeight: "1",
        marginTop: "1px", // Adjust if needed
      }}
    >
      {/* {summary.growthFromAverage >= 0 ? "↑" : "↓"}{" "} */}
      {/* {Math.abs(summary.growthFromAverage)}% */}
    </span>
    {/* )} */}
</h6>


                  <div className="mt-3">
  <Line
  data={defaultLineData}
  options={{
    plugins: {
      legend: { display: false },
      datalabels: {
        color: "#060D55",
        anchor: "end",
        align: "top",
        font: {
          size: 12,
          weight: "bold",
        },
        formatter: (value) => `${value}h`,
      },
    },
    scales: {
      y: {
        min: 0,
        max: 24,
        ticks: {
          stepSize: 4,
          color: "#555",
          font: {
            size: 12,
            weight: "bold",
          },
        },
        title: {
          display: true,
          text: "Hours",
          color: "#333",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
      x: {
        ticks: {
          color: "#555",
          font: {
            size: 12,
            weight: "bold",
          },
        },
      },
    },
  }}
//   plugins={[ChartDataLabels]}  // 🔥 Add this line
  height={170}
/>

</div>

                </div>
              </div>

              {/* Reward Points */}
              <div
                              className="col-md-4"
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
                                <p className="fw-bold text-muted small mb-0">Reward Points</p>
                               <h5>
                {/* ₹ {rewardPointsStats?.totalSkillPoints} */}
                <div
                  className="growth-badge"
                  style={{
                    // backgroundColor:
                    //   rewardPointsStats?.growthPercentage < 0 ? "#fbeaea" : "#eaf5ec",
                    // color: rewardPointsStats?.growthPercentage < 0 ? "#dc3545" : "#28a745",
                  }}
                >
                  {/* {rewardPointsStats?.growthPercentage < 0 ? "↓" : "↑"}{" "}
                  {Math.abs(rewardPointsStats?.growthPercentage || 0).toFixed(2)}% */}
                </div>
              </h5>
              
                                <div className="mt-3">
                                  <Bar
                                    data={defaultBarData}
                                    options={{ plugins: { legend: { display: false } } }}
                                    height={170}
                                  />
                                </div>
                              </div>
                            </div>
            </div>
            <div className="card">

                
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">MOU Details</p>
                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                    value={searchItem}
                    onChange={handleSeach}
                  />
                  <button className="btn btn-light me-2">
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead style={{ backgroundColor: "#f2f3fe" }}>
                    <tr>
                      <th className="checkbox small align-items-center px-2">
                        <input type="checkbox" className="checkbox-input" />
                        <label htmlFor="">S.No</label>
                      </th>
                      <th className="small fw-semibold px-2">Date</th>
                      <th className="small fw-semibold px-2">Academy Name</th>
                      <th className="small fw-semibold px-2">
                        Signing Authority Name
                      </th>
                      <th className="small fw-semibold px-2">Mobile Number</th>
                      <th className="small fw-semibold px-2">Email Address</th>
                      <th className="small fw-semibold text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vendorMOU?.data?.map((row, index) => (
                      <tr key={index}>
                        <td>
                          <input type="checkbox" className="checkbox-input" />
                          <label htmlFor="">{row.sno}</label>
                        </td>
                        <td>{row.date}</td>
                        <td>{row.academy_name}</td>
                        <td>{row.signingAuthority_Name}</td>
                        <td>{row.mobile_number}</td>
                        <td>{row.email}</td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-action btn-view"
                              title="View"
                              onClick={() => handleDetailView(row)}
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            {/* <button
                              className="btn-action btn-edit"
                              title="Edit"
                              onClick={() => handleOpenModal("edit", row)}
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                            <button
                              className="btn-action btn-delete"
                              title="Delete"
                              onClick={() => handleOpenModal("delete", row)}
                            > */}
                            {/* <i className="fas fa-trash"></i>
                            </button> */}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="deii-pagination">
              <FaChevronLeft
                onClick={currentPage > 1 ? handlePreviousPage : undefined}
                className={
                  currentPage > 1
                    ? "pagination-icon"
                    : "pagination-icon disabled"
                }
              />

              <span className="page active">{currentPage}</span>
              <span>of {vendorMOU?.pagination?.totalPages || 1}</span>

              <FaChevronRight
                onClick={
                  currentPage < vendorMOU?.pagination?.totalPages
                    ? handleNextPage
                    : undefined
                }
                className={
                  currentPage < vendorMOU?.pagination?.totalPages
                    ? "pagination-icon"
                    : "pagination-icon disabled"
                }
              />
            </div>

            {modalType && selectedRow && (
              <Modal
                show={true}
                onHide={handleCloseModal}
                centered
                dialogClassName="rounded-4"
              >
                <Modal.Header closeButton className="border-0 pt-3 pb-1 px-4">
                  <Modal.Title className="text-capitalize fw-bold mb-2">
                    {modalType} MOU Detail
                  </Modal.Title>
                </Modal.Header>
                <Modal.Body className="px-4 pb-4 pt-2">
                  {modalType === "view" && (
                    <div className="text-start">
                      <div className="row mb-3 small">
                        <div className="col-4">
                          {" "}
                          <strong>Date:</strong>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">{selectedRow?.date}</div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Academy Name:</strong>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7"> {selectedRow.academy_name}</div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Signing Authority:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          {selectedRow.signingAuthority_Name}
                        </div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Mobile:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          {selectedRow.mobile_number}
                        </div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          {" "}
                          <strong>Email:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7"> {selectedRow.email}</div>
                      </div>

                      <div className="row mb-3 small">
                        <div className="col-4">
                          {" "}
                          <strong>Sales Person:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          {selectedRow.superadmin_name}
                        </div>
                      </div>
                    </div>
                  )}

                  {modalType === "edit" && (
                    <div className="text-start">
                      <p className="mb-3 fw-semibold small">
                        Edit form can be placed here for:{" "}
                        <span className="fs-6 fw-bold">
                          {selectedRow.academyName}
                        </span>
                      </p>

                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Academy Name:</strong>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          <input
                            className="form-control mb-2 small"
                            defaultValue={selectedRow.academyName}
                          />
                        </div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Signing Authority:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          <input
                            className="form-control mb-2 small"
                            defaultValue={selectedRow.signingAuthorityName}
                          />
                        </div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          <strong>Mobile:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          <input
                            className="form-control mb-2 small"
                            defaultValue={selectedRow.signingAuthorityName}
                          />
                        </div>
                      </div>
                      <div className="row mb-3 small">
                        <div className="col-4">
                          {" "}
                          <strong>Email:</strong>{" "}
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {" "}
                          <input
                            className="form-control mb-2 small"
                            defaultValue={selectedRow.emailAddress}
                          />
                        </div>
                      </div>
                      <div className="d-flex justify-content-end mt-3 gap-2">
                        <Button
                          onClick={handleCloseModal}
                          style={{
                            padding: "10px 0",
                            width: "120px",
                            backgroundColor: "white",
                            color: "#111",
                            border: "1px solid #d1d5db",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          style={{
                            padding: "10px 0",
                            width: "120px",
                            backgroundColor: "#06103B",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            console.log("Edited:", selectedRow.sno);
                            handleCloseModal();
                          }}
                        >
                          Save
                        </Button>
                      </div>
                    </div>
                  )}

                  {modalType === "delete" && (
                    <>
                      <p className="text-center fw-semibold">
                        Are you sure you want to delete{" "}
                        <span className="text-danger fs-6 fw-bold">
                          {selectedRow.academyName}
                        </span>
                        ?
                      </p>
                      <div className="d-flex justify-content-center mt-4 gap-3">
                        <Button
                          style={{
                            padding: "10px 0",
                            width: "120px",
                            backgroundColor: "white",
                            color: "#111",
                            border: "1px solid #d1d5db",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                          }}
                          onClick={handleCloseModal}
                        >
                          Cancel
                        </Button>
                        <Button
                          style={{
                            padding: "10px 0",
                            width: "120px",

                            border: "1px solid #d1d5db",
                            borderRadius: "4px",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                          }}
                          variant="danger"
                          onClick={() => {
                            console.log("Deleted:", selectedRow.sno);
                            handleCloseModal();
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </>
                  )}
                </Modal.Body>
              </Modal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mou_List;
