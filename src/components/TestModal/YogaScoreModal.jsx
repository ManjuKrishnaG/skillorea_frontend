import React, { useState } from "react";
import "../../styles/dashboard.css";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaMinusCircle,
  FaCoins,
} from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";
import { GoXCircleFill } from "react-icons/go";
import { MinusCircle } from "lucide-react";

import { BsArrowRepeat } from "react-icons/bs";
// Reusable modal but separate for each result type
const ResultModal1 = ({ show, onHide }) => {
  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Body
        className="rounded-4"
        style={{
          background:
            "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
        }}
      >
        <div className="row">
          <div className="col">
            <div className="py-4 px-3 text-center">
              <p
                className="fw-semibold fs-5"
                style={{ color: "rgba(0, 198, 36, 1)" }}
              >
                Excellent 🔥
              </p>
              <p className="small text-muted">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod
              </p>
              <div>
                <img
                  src="/assets/images/jar/excellent.gif"
                  style={{ width: "350px" }}
                />
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="rounded-4 p-3 mb-4 text-white"
              style={{ backgroundColor: "#0B1C7B" }}
            >
              <div className="">
                <div className="d-flex  align-items-center flex-wrap">
                  <p>You have scored</p>
                  <p className="d-flex align-items-center gap-2 ms-3">
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      5
                    </span>
                    <span className="text-white small">out of</span>
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      5
                    </span>
                    <img
                      src="/assets/images/jar/confetti.gif"
                      alt="Party Confetti"
                      width={40}
                      style={{ marginLeft: "4px" }}
                    />
                  </p>
                </div>
                <div>
                  <p className="mb-1 fw-light small">You have earned</p>
                  <h5 className="fw-bold d-flex align-items-center">
                    <span role="img" aria-label="coins">
                      <img
                        src="/images/points_reward.png"
                        style={{ width: "25px" }}
                        alt=""
                      />
                    </span>
                    <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                      {" "}
                      <span className="fs-3">5</span>
                      <span className="small ms-2">Reward points</span>{" "}
                    </span>
                  </h5>
                </div>
              </div>
            </div>

            {/* Score and Solutions */}
            <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
              Score And Solutions
            </h6>
            <div className="row">
              <div
                className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "120px",
                  height: "120px",
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#00c624",
                  border: "5px solid #00c624",
                }}
              >
                100%
              </div>
              <div className="col gap-4 flex-wrap text-muted small">
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCheckCircle style={{ color: "#00c624" }} size={16} />
                  </div>
                  <div className="col small ms-2">Correct Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <GoXCircleFill className="text-danger" size={16} />
                  </div>
                  <div className="col small ms-2">InCorrect Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <MinusCircle color="#ff9800" size={16} />
                  </div>
                  <div className="col small ms-2">Un Answered</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCoins color="#FFD700" size={16} />
                  </div>
                  <div className="col small ms-2">Reward Points</div>
                </div>
              </div>
            </div>

            {/* View Solutions */}
            <div className="text-start mt-4">
              <a
                href="#"
                className="fw-bold small"
                style={{ color: "#070759" }}
              >
                View Solutions
              </a>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            <BsArrowRepeat className="me-1" size={18} />
            Retry
          </p>
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            Next
            <MdKeyboardArrowRight size={18} />
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

const ResultModal2 = ({ show, onHide }) => {
  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Body
        className="rounded-4"
        style={{
          background:
            "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
        }}
      >
        <div className="row">
          <div className="col">
            <div className="py-4 px-3 text-center">
              <p
                className="fw-semibold fs-5"
                style={{ color: "rgba(0, 198, 36, 1)" }}
              >
                Good Job 👏
              </p>
              <p className="small text-muted">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod
              </p>
              <div>
                <img
                  src="/assets/images/jar/good.gif"
                  style={{ width: "350px" }}
                />
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="rounded-4 p-3 mb-4 text-white"
              style={{ backgroundColor: "#0B1C7B" }}
            >
              <div className="">
                <div className="d-flex  align-items-center flex-wrap">
                  <p>You have scored</p>
                  <p className="d-flex align-items-center gap-2 ms-3">
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      3
                    </span>
                    <span className="text-white small">out of</span>
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      5
                    </span>
                    <img
                      src="/assets/images/jar/confetti.gif"
                      alt="Party Confetti"
                      width={40}
                      style={{ marginLeft: "4px" }}
                    />
                  </p>
                </div>
                <div>
                  <p className="mb-1 fw-light small">You have earned</p>
                  <h5 className="fw-bold d-flex align-items-center">
                    <span role="img" aria-label="coins">
                      <img
                        src="/images/points_reward.png"
                        style={{ width: "25px" }}
                        alt=""
                      />
                    </span>
                    <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                      {" "}
                      <span className="fs-3">3</span>
                      <span className="small ms-2">Reward points</span>{" "}
                    </span>
                  </h5>
                </div>
              </div>
            </div>

            {/* Score and Solutions */}
            <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
              Score And Solutions
            </h6>
            <div className="row">
              <div
                className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "120px",
                  height: "120px",
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#00c624",
                  border: "5px solid #00c624",
                }}
              >
                100%
              </div>
              <div className="col gap-4 flex-wrap text-muted small">
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCheckCircle style={{ color: "#00c624" }} size={16} />
                  </div>
                  <div className="col small ms-2">Correct Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <GoXCircleFill className="text-danger" size={16} />
                  </div>
                  <div className="col small ms-2">InCorrect Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <MinusCircle color="#ff9800" size={16} />
                  </div>
                  <div className="col small ms-2">Un Answered</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCoins color="#FFD700" size={16} />
                  </div>
                  <div className="col small ms-2">Reward Points</div>
                </div>
              </div>
            </div>

            {/* View Solutions */}
            <div className="text-start mt-4">
              <a
                href="#"
                className="fw-bold small"
                style={{ color: "#070759" }}
              >
                View Solutions
              </a>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            <BsArrowRepeat className="me-1" size={18} />
            Retry
          </p>
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            Next
            <MdKeyboardArrowRight size={18} />
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

const ResultModal3 = ({ show, onHide }) => {
  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Body
        className="rounded-4"
        style={{
          background:
            "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
        }}
      >
        <div className="row">
          <div className="col">
            <div className="py-4 px-3 text-center">
              <p
                className="fw-semibold fs-5"
                style={{ color: "rgba(0, 198, 36, 1)" }}
              >
                Well Try 👍
              </p>
              <p className="small text-muted">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod
              </p>
              <div>
                <img
                  src="/assets/images/jar/okay.gif"
                  style={{ width: "350px" }}
                />
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="rounded-4 p-3 mb-4 text-white"
              style={{ backgroundColor: "#0B1C7B" }}
            >
              <div className="">
                <div className="d-flex  align-items-center flex-wrap">
                  <p>You have scored</p>
                  <p className="d-flex align-items-center gap-2 ms-3">
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      1
                    </span>
                    <span className="text-white small">out of</span>
                    <span className="fs-3 fw-bold" style={{ color: "#00c624" }}>
                      5
                    </span>
                    <img
                      src="/assets/images/jar/confetti.gif"
                      alt="Party Confetti"
                      width={40}
                      style={{ marginLeft: "4px" }}
                    />
                  </p>
                </div>
                <div>
                  <p className="mb-1 fw-light small">You have earned</p>
                  <h5 className="fw-bold d-flex align-items-center">
                    <span role="img" aria-label="coins">
                      <img
                        src="/images/points_reward.png"
                        style={{ width: "25px" }}
                        alt=""
                      />
                    </span>
                    <span className="ms-2 bg-none" style={{ color: "#FFBF00" }}>
                      {" "}
                      <span className="fs-3">1</span>
                      <span className="small ms-2">Reward points</span>{" "}
                    </span>
                  </h5>
                </div>
              </div>
            </div>

            {/* Score and Solutions */}
            <h6 className="fw-bold mb-3 col small" style={{ color: "#070759" }}>
              Score And Solutions
            </h6>
            <div className="row">
              <div
                className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "120px",
                  height: "120px",
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#00c624",
                  border: "5px solid #00c624",
                }}
              >
                100%
              </div>
              <div className="col gap-4 flex-wrap text-muted small">
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCheckCircle style={{ color: "#00c624" }} size={16} />
                  </div>
                  <div className="col small ms-2">Correct Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <GoXCircleFill className="text-danger" size={16} />
                  </div>
                  <div className="col small ms-2">InCorrect Answer</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <MinusCircle color="#ff9800" size={16} />
                  </div>
                  <div className="col small ms-2">Un Answered</div>
                </div>
                <div className="row mb-2">
                  <div className="col-1">
                    <FaCoins color="#FFD700" size={16} />
                  </div>
                  <div className="col small ms-2">Reward Points</div>
                </div>
              </div>
            </div>

            {/* View Solutions */}
            <div className="text-start mt-4">
              <a
                href="#"
                className="fw-bold small"
                style={{ color: "#070759" }}
              >
                View Solutions
              </a>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            <BsArrowRepeat className="me-1" size={18} />
            Retry
          </p>
          <p className="fw-semibold small" style={{ color: "#070759" }}>
            Next
            <MdKeyboardArrowRight size={18} />
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

const Yoga_Test_Score_Modal = () => {
  const [openModal, setOpenModal] = useState(null);

  const handleOpen = (modalName) => setOpenModal(modalName);
  const handleClose = () => setOpenModal(null);

  return (
    <div
      className="dashboard d-flex flex-column align-items-center justify-content-center"
      style={{ height: "100vh" }}
    >
      <div className="d-flex flex-wrap gap-3">
        <Button variant="success" onClick={() => handleOpen("modal1")}>
          Open Excellent Result
        </Button>
        <Button variant="warning" onClick={() => handleOpen("modal2")}>
          Open Good Result
        </Button>
        <Button variant="danger" onClick={() => handleOpen("modal3")}>
          Open Needs Improvement
        </Button>
      </div>

      {/* Each modal separately loaded */}
      <ResultModal1 show={openModal === "modal1"} onHide={handleClose} />
      <ResultModal2 show={openModal === "modal2"} onHide={handleClose} />
      <ResultModal3 show={openModal === "modal3"} onHide={handleClose} />
    </div>
  );
};

export default Yoga_Test_Score_Modal;
