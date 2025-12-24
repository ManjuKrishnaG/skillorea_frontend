import React from "react";
import { motion } from "framer-motion";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import CurrentAffairs from "../../../assets/images/skill_development/gk/current_affairs.png";
import History from "../../../assets/images/skill_development/gk/history.png";
import Politics from "../../../assets/images/skill_development/gk/politics.png";
import Check from "../../../assets/images/icons/check_blue.png";
import { Link } from "react-router-dom";
const features = [
  {
    title: "IBPS",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: CurrentAffairs,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "RRB",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: History,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "SSC",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: Politics,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "TNPSC",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: Politics,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "UPSC",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: Politics,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "JEE",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: Politics,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
  {
    title: "NEET",
    description:
      "Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum pulvinar est. Lorem felis donec faucibus enim ornare eu fames. Et dis vitae elit sit at nisl elementum volutpat.",
    img: Politics,
    learnings: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
      "Lorem ipsum dolor sit amet consectetur.",
    ],
  },
];

const GovernmentExamHomeScreen = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid my-5">
            {/* Header */}
            <div className="text-center mb-4">
              <h5 className="fw-bold">
                <span className="text-danger fw-bold fs-5">Upcoming Features –</span>{" "}
                Government Exams
              </h5>
              <p className="text-muted small">
                Lorem Ipsum Dolor Sit Amet Consectetur. Rhoncus Commodo Etiam A
                Libero Faucibus Sodales Enim.
              </p>
            </div>

            {/* Features */}
            <div className="row gy-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="col-12"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="d-flex flex-column flex-md-row align-items-start justify-content-between p-3 rounded shadow-sm"
                    style={{ backgroundColor: "#f2f3ff" }}
                  >
                    <div className="row">
                      <div className="col-8">
                        {/* Left Section */}
                        <div className="row gx-2">
                          <div className="col-xl-2 col-lg-4 col-md-4">
                            {" "}
                            <img
                              src={feature.img}
                              alt={feature.title}
                              className="rounded-3 img-fluid"
                              style={{
                                width: 120,
                                height: 120,
                                objectFit: "cover",
                              }}
                            />
                          </div>
                          <div className="col-xl-9 col-lg-8 col-md-8">
                            {" "}
                            <div>
                            <Link className="text-decoration-none" to="/career/government-exam-list/grid"> <h6 className="fw-bold" style={{color:'#070759'}}>{feature.title}</h6></Link> 
                              <p className="fw-semibold text-muted small mb-1">Description</p>
                              <p className="text-muted small">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-4">
                        {/* Right Section */}
                        <div className="mt-3 mt-md-0 ms-md-4">
                          <h6 className="fw-bold">
                            What you learn in this course
                          </h6>
                          <ul className="list-unstyled">
                            {feature.learnings.map((item, i) => (
                              <li key={i} className="text-muted small mb-1 lh-lg">
                                <img src={Check} alt="" className="img-fluid me-2"  /> {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentExamHomeScreen;
