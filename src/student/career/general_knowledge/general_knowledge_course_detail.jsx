import React from "react";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import "../../../styles/dashboard.css";
import Check from "../../../assets/images/icons/check_blue.png";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Link } from "react-router-dom";
const GeneralKnowledgeCourseDetails = () => {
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
          <Container fluid className="p-4 bg-white min-vh-100">
            <Link to="/career/general-knowledge-list/grid">
              <Button variant="link" className="text-decoration-none mb-3 text-dark small fw-semibold">
                <IoMdArrowRoundBack /> Back
              </Button>
            </Link>

            <Row className="g-4">
              {/* Left side image card */}
              <Col md={6}>
                <Card className="h-100 border-0">
                  <Card.Img
                    variant="top"
                    src="/images/public_speaking.png"
                    alt="Public Speaking"
                    className="img-fluid"
                    style={{ height: "385px", width: "581px" }}
                  />
                </Card>
              </Col>

              {/* Right side content */}
              <Col md={6}>
                <h6 className="fw-bold">Current Affairs</h6>
                <h6 className="fw-semibold mt-3">Description</h6>
                <p className="text-muted small">
                  Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum
                  pulvinar est. Locus felis donec faucibus enim aenean eu fames.
                  Est duis vitae elit a sit nisi elementum volutpat. Tellus
                  lectus diam sed urna pellentesque lorem dui sed dictum.
                </p>
                <p className="text-muted small  ">
                  Lorem ipsum dolor sit amet consectetur. Dolor nulla bibendum
                  pulvinar est. Locus felis donec faucibus enim aenean eu fames.
                  Est duis vitae elit a sit nisi elementum volutpat. Tellus
                  lectus diam sed urna pellentesque lorem dui sed dictum.
                </p>
                <Button
                  className="mt-2 px-4 py-2 w-100"
                  style={{
                    padding: "10px 0",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "9px",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                 Read PDF
                </Button>
              </Col>
            </Row>

       
          </Container>
        </div>
      </div>
    </div>
  );
};

export default GeneralKnowledgeCourseDetails;
