import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import Navbar from "../../../layouts/navbar.jsx";
import Sidebar from "../../../layouts/sidebar.jsx";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  InputGroup,
  Form,
  Button,
} from "react-bootstrap";

import "../../../styles/dashboard.css";
import { IoMdArrowRoundBack } from "react-icons/io";

const GovernmentExamGridScreen = () => {
  const items = Array(7).fill("IBPS");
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
            <Container fluid className="py-4 bg-white min-vh-100">
              {/* Header row */}
              <Row className="align-items-center mb-4">
                <Link to="/career/general-knowledge-list">
                  <Button
                    variant="link"
                    className="text-decoration-none text-dark small fw-semibold px-0"
                  >
                    <IoMdArrowRoundBack /> Back
                  </Button>
                </Link>{" "}
                 <div
  className="d-flex flex-column justify-content-center align-items-center text-center"
  style={{ height: '70vh', margin: '0 auto' }}
>
  <img
    src="/images/under_construction.png"
    alt="Under Construction"
    className="img-fluid mb-3"
    style={{ width: '250px' }}
  />
  <h4 className="fw-bold mt-3">
    <span data-translate data-original="THIS PAGE IS UNDER CONSTRUCTION">
      THIS PAGE IS UNDER CONSTRUCTION
    </span>
  </h4>
  <p style={{ fontSize: '14px' }} className="fw-semibold">
    <span data-translate data-original="PLEASE COMEBACK LATER">
      PLEASE COMEBACK LATER
    </span>
  </p>
</div>

 
                {/* <Col>
                  <h5 className="fw-bold text-dark">Government Exam</h5>
                </Col>
                <Col xs="auto">
                  <InputGroup>
                    <Form.Control placeholder="Search" />
                    <InputGroup.Text>
                      <Search size={18} />
                    </InputGroup.Text>
                    <Button variant="outline-secondary">
                      <SlidersHorizontal size={18} />
                    </Button>
                  </InputGroup>
                </Col> */}
              </Row>

              {/* Cards grid */}
              {/* <Row className="g-4">
                {items.map((title, idx) => (
                  <Col key={idx} xs={12} sm={6} md={4} lg={3}>
                    <Link
                      to="/career/government-exam-list/details"
                      className="text-decoration-none text-dark"
                    >
                      {" "}
                      <Card
                        className="shadow-sm border-0 rounded-3 h-100 p-3"
                        style={{
                          background:
                            "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: "#3f56b2",
                            height: "200px",
                            borderRadius: "17px",
                          }}
                        />
                        <Card.Body className="text-center">
                          <Card.Text className="fw-semibold text-uppercase text-muted small">
                            {title}
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </Link>
                  </Col>
                ))}
              </Row> */}
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentExamGridScreen;
