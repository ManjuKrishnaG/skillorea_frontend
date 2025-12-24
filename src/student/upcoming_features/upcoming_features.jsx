import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { Modal, Button, Row, Col } from "react-bootstrap";
import { useSelector } from "react-redux";
import DOC from "../../assets/images/upcoming_feature/doc.png";
import Govt_Exams from "../../assets/images/upcoming_feature/govt_exams.png";
import GK from "../../assets/images/upcoming_feature/gk.png";
const UpcomingFeatures = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const { translations } = useSelector((state) => state.language);

  useEffect(() => {
    if (translations) {
      setTimeout(() => {
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const originalText =
            element.getAttribute("data-original") || element.innerText.trim();
          const translationsArray = Array.isArray(translations)
            ? translations
            : Object.values(translations || {});
          const translationEntry = translationsArray.find(
            (t) =>
              t.original.trim().toLowerCase() ===
              originalText.trim().toLowerCase()
          );
          if (translationEntry) {
            element.innerText = translationEntry.translated;
          }
        });
      }, 50);
    }
  }, [translations]);

  return (
    <div className="dashboard">
      <Navbar
        toggleSidebar={toggleSidebar}
        user={{ name: "Guest" }}
        rewardPoint={0}
        handleLogout={() => {}}
      />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-4">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="fw-semibold mb-0">
                <span data-translate data-original="Upcoming Features">
                  Upcoming Features
                </span>
              </h5>
              {/* <a href="/add-category">
                                <Button
                                    style={{
                                        padding: "10px 15px",
                                        backgroundColor: "#06103B",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "4px",
                                        fontSize: "14px",
                                        fontWeight: "500"
                                    }}
                                >
                                    <i className="fa-solid fa-plus small me-2"></i>Add Category
                                </Button>
                            </a> */}
              {/* <a href="#" className="btn text-white border-0 px-3 py-2" style={{
                                fontSize: '14px',
                                background: 'rgb(216,81,1)',
                                background: 'linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)'
                            }}><i class="fa-regular fa-clock me-1"></i>History</a> */}
            </div>
            <div className="mt-5">
              <div className="row g-3 align-items-center mb-5">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="1.Doctor On Call">
                      1.Doctor On Cal
                    </span>
                  </h6>
                  <img
                    src={DOC}
                    alt="Doctor On Call"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Direct access to qualified medical professional"
                      >
                        • Direct access to qualified medical professional
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Secure and private medical consultations"
                      >
                        • Secure and private medical consultations
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Easy scheduling for appointments."
                      >
                        • Easy scheduling for appointments.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Health and wellness guidance from expert"
                      >
                        • Health and wellness guidance from expert
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• 24/7 support for your health querie"
                      >
                        • 24/7 support for your health querie
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Industrial Challenge */}
              <div className="row g-3 align-items-center flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="2. General Knowledge">
                      2. General Knowledge
                    </span>
                  </h6>
                  <img
                    src={GK}
                    alt="Industrial Challenge"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Daily quizzes and fascinating facts on global topics."
                      >
                        • Daily quizzes and fascinating facts on global topics.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Interactive maps to explore history, geography, and cultures"
                      >
                        • Interactive maps to explore history, geography, and
                        cultures
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Bite-sized summaries of current events to stay informed"
                      >
                        • Bite-sized summaries of current events to stay
                        informed
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Virtual tours of famous landmarks and museums"
                      >
                        • Virtual tours of famous landmarks and museums
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Categorized content from science to world history"
                      >
                        • Categorized content from science to world history
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    3.
                    <span data-translate data-original="Government exams">
                      Government exams
                    </span>
                  </h6>
                  <img
                    src={Govt_Exams}
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Access to the complete syllabus for all required subjects"
                      >
                        • Access to the complete syllabus for all required
                        subjects
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Full-length mock tests and practice papers"
                      >
                        • Full-length mock tests and practice papers
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Expert-designed study materials and guide"
                      >
                        • Expert-designed study materials and guide
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Time management and exam strategy tip"
                      >
                        • Time management and exam strategy tip
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Detailed progress tracking and performance analytic"
                      >
                        • Detailed progress tracking and performance analytic
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5 flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    4.
                    <span data-translate data-original="Career Guidance">
                      Career Guidance
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/1.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• AI-driven career path exploration"
                      >
                        • AI-driven career path exploration
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Virtual career simulations"
                      >
                        • Virtual career simulations
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• College and course navigator"
                      >
                        • College and course navigator
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Expert career mentor connects"
                      >
                        • Expert career mentor connects
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Personalized skill development plans"
                      >
                        • Personalized skill development plans
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* Industrial Challenge */}
              <div className="row g-3 align-items-center ">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span
                      data-translate
                      data-original="5. Industrial Challenge"
                    >
                      5. Industrial Challenge
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/2.png"
                    alt="Industrial Challenge"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Real-World Problem Solvers"
                      >
                        • Real-World Problem Solvers
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Collaborate with Industry Mentors"
                      >
                        • Collaborate with Industry Mentors
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Develop Applied Skills"
                      >
                        • Develop Applied Skills
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Showcase Innovative Solutions"
                      >
                        • Showcase Innovative Solutions
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Compete and Gain Industry Recognition"
                      >
                        • Compete and Gain Industry Recognition
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5 flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="6. Event Calendar">
                      6. Event Calendar
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/3.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Color-coded exam/test dates"
                      >
                        • Color-coded exam/test dates
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Automatic sync with personal calendars"
                      >
                        • Automatic sync with personal calendars
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Customizable reminders for slip tests"
                      >
                        • Customizable reminders for slip tests
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Visual progress tracking for study plans"
                      >
                        • Visual progress tracking for study plans
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Notifications for new learning events"
                      >
                        • Notifications for new learning events
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Meme Maker */}
              <div className="row g-3 align-items-center ">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="7. Meme Maker">
                      7. Meme Maker
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/4.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Subject-Specific Meme Templates"
                      >
                        • Subject-Specific Meme Templates
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Educational Sticker Library"
                      >
                        • Educational Sticker Library
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Customizable Text & Fonts"
                      >
                        • Customizable Text & Fonts
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Share with Class Feature"
                      >
                        • Share with Class Feature
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Voting System for Best Memes"
                      >
                        • Voting System for Best Memes
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5 flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="8. Visual Vibes">
                      8. Visual Vibes
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/5.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Teacher-created explainer videos"
                      >
                        • Teacher-created explainer videos
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Animated and engaging infographics."
                      >
                        • Animated and engaging infographics.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Animated images to learn lessons easily"
                      >
                        • Animated images to learn lessons easily
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Visual dictionaries for complex terms"
                      >
                        • Visual dictionaries for complex terms
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Interactive diagrams and models"
                      >
                        • Interactive diagrams and models
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 3D View */}
              <div className="row g-3 align-items-center ">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="9. 3D View">
                      9. 3D View
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/6.png"
                    alt="Industrial Challenge"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Explore rotatable 3D models of objects."
                      >
                        • Explore rotatable 3D models of objects.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Control layers to view specific parts."
                      >
                        • Control layers to view specific parts.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Add annotations and labels to models."
                      >
                        • Add annotations and labels to models.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Ideal for medical and science studies."
                      >
                        • Ideal for medical and science studies.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Interactive 3D learning experience"
                      >
                        • Interactive 3D learning experience
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5 flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="10. Sketch Hub">
                      10. Sketch Hub
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/7.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Smart tools for drawing graphs and maps"
                      >
                        • Smart tools for drawing graphs and maps
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Subject-specific stencils for diagrams"
                      >
                        • Subject-specific stencils for diagrams
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Easy submission for drawing assignments"
                      >
                        • Easy submission for drawing assignments
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Interactive drawing and design space"
                      >
                        • Interactive drawing and design space
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Tools for creating visual learning aids"
                      >
                        • Tools for creating visual learning aids
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="11. Idea Box">
                      11. Idea Box
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/9.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Easy Idea Submission"
                      >
                        • Easy Idea Submission
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Public Visibility & Browsing"
                      >
                        • Public Visibility & Browsing
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span data-translate data-original="• Voting & Feedback">
                        • Voting & Feedback
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Categorization & Tagging"
                      >
                        • Categorization & Tagging
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Admin Review & Implementation Tracking"
                      >
                        • Admin Review & Implementation Tracking
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center flex-md-row-reverse mb-5">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="12. Fun Factory">
                      12. Fun Factory
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/10.png"
                    alt="Industrial Challenge"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Syllabus-aligned games for fun learning."
                      >
                        • Syllabus-aligned games for fun learning.
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Multiplayer quiz modes to play with friends"
                      >
                        • Multiplayer quiz modes to play with friends
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Earn cool achievement rewards and badges"
                      >
                        • Earn cool achievement rewards and badges
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Customize avatars and game themes"
                      >
                        • Customize avatars and game themes
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Interactive story-based learning adventures"
                      >
                        • Interactive story-based learning adventures
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="row g-3 align-items-center mb-5">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="13. Submit Tasks">
                      13. Submit Tasks
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/11.png"
                    alt="Career Guidance"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Effortless Submission & Multiple File Support"
                      >
                        • Effortless Submission & Multiple File Support
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Clear Task Instructions & Progress Tracking"
                      >
                        • Clear Task Instructions & Progress Tracking
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Direct Feedback & Result Access"
                      >
                        • Direct Feedback & Result Access
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Secure Storage & Notifications"
                      >
                        • Secure Storage & Notifications
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Potential for Resubmission"
                      >
                        • Potential for Resubmission
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* <div className="row g-3 align-items-center flex-md-row-reverse">
                <div className="col-md-4">
                  <h6 className="fw-bold text-uppercase mb-3">
                    <span data-translate data-original="8. Mind2Matter">
                      8. Mind2Matter
                    </span>
                  </h6>
                  <img
                    src="/assets/images/upcoming/8.png"
                    alt="Industrial Challenge"
                    className="img-fluid rounded"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-md-8">
                  <h6
                    className="fw-bold text-uppercase"
                    style={{ color: "#170645" }}
                  >
                    <span data-translate data-original="Features :">
                      Features :
                    </span>
                  </h6>
                  <ul className="list-unstyled px-1">
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Step-by-step guides for activities"
                      >
                        • Step-by-step guides for activities
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Dashboard to track your progress"
                      >
                        • Dashboard to track your progress
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Space to work together with friends"
                      >
                        • Space to work together with friends
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Teachers give feedback on your work"
                      >
                        • Teachers give feedback on your work
                      </span>
                    </li>
                    <li className="text-muted small lh-lg">
                      <span
                        data-translate
                        data-original="• Helps turn your ideas into real things"
                      >
                        • Helps turn your ideas into real things
                      </span>
                    </li>
                  </ul>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpcomingFeatures;
