import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import Sidebar from "../../layouts/sidebar.jsx";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import "../../styles/dashboard.css";
import { Link } from "react-router-dom";
import { RxCrossCircled } from "react-icons/rx";
import { TiMinus } from "react-icons/ti";

const SuperAdminSkillDevelopmentEdit = () => {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled(!isToggled);

  const [objectives, setObjectives] = useState([""]);
  const [skills, setSkills] = useState([""]);
  const [selectedWeek, setSelectedWeek] = useState("Week 1");
  const [isCollapsed, setIsCollapsed] = useState(false);

  // ---- Weeks & Chapters ----
  const [weeks, setWeeks] = useState({
    "Week 1": [
      {
        topic: "Day 1 Lesson",
        readFile: { name: "Read.pdf" },
        videoFile: { name: "Video.mp4" },
      },
    ],
    "Week 2": [
      {
        topic: "Day 1 Lesson",
        readFile: { name: "Read.pdf" },
        videoFile: { name: "Video.mp4" },
      },
      {
        topic: "Day 2 Lesson",
        readFile: { name: "Read.pdf" },
        videoFile: { name: "Video.mp4" },
      },
    ],
  });

  // Track which week is open
  const [openWeek, setOpenWeek] = useState("Week 1");

  // ---- Objectives ----
  const handleAddObjective = () => setObjectives([...objectives, ""]);
  const handleObjectiveChange = (index, value) => {
    const newObj = [...objectives];
    newObj[index] = value;
    setObjectives(newObj);
  };
  const handleRemoveObjective = (index) =>
    setObjectives(objectives.filter((_, i) => i !== index));

  // ---- Skills ----
  const handleAddSkill = () => setSkills([...skills, ""]);
  const handleSkillChange = (index, value) => {
    const newSkills = [...skills];
    newSkills[index] = value;
    setSkills(newSkills);
  };
  const handleRemoveSkill = (index) =>
    setSkills(skills.filter((_, i) => i !== index));

  // ---- Chapters ----
  const handleChapterChange = (weekName, index, field, value) => {
    const updatedWeeks = { ...weeks };
    updatedWeeks[weekName][index][field] = value;
    setWeeks(updatedWeeks);
  };

  const handleAddChapter = (weekName) => {
    const updatedWeeks = { ...weeks };
    if (!updatedWeeks[weekName]) updatedWeeks[weekName] = [];

    updatedWeeks[weekName].push({
      topic: "",
      readFile: null,
      videoFile: null,
    });
    setWeeks(updatedWeeks);
  };

  const handleRemoveChapter = (weekName, index) => {
    const updatedWeeks = { ...weeks };
    updatedWeeks[weekName].splice(index, 1);
    setWeeks(updatedWeeks);
  };

  const handleToggleWeek = (weekName) => {
    setOpenWeek((prev) => (prev === weekName ? null : weekName));
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5">
            <div className="d-flex justify-content-between">
              <h5 className="fw-semibold mb-5">Edit Skill Development</h5>
              <Link
                to="/superadmin/skill-development/"
                className="text-decoration-none small text-dark fw-semibold"
              >
                <i className="fa-solid fa-arrow-left me-2"></i>Back
              </Link>
            </div>

            <div className="row">
              {/* LEFT SIDE */}
              <div className="col-md-7">
                <div className="card mb-4 border-0">
                  <div className="card-body p-0">
                    {/* Course Info */}
                    <div className="row mb-4">
                      <div className="col-6">
                        <div className="row">
                          <div className="col-5">
                            <div className="d-flex align-items-center gap-3">
                              <div
                                className="border rounded-2 p-1"
                                style={{ height: "100px", width: "100px" }}
                              >
                                <img
                                  src="https://via.placeholder.com/70x90.png?text=Image"
                                  alt="Cover"
                                  width={70}
                                  height={90}
                                  style={{
                                    borderRadius: "4px",
                                    objectFit: "cover",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="col-1">:</div>
                          <div className="col-5">
                            <a
                              href="#"
                              className="text-decoration-underline small fw-semibold"
                              style={{ color: "#170645" }}
                              id="coverImage"
                            >
                              + Upload Image
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="row">
                          <div className="col-5">
                            <div className="d-flex align-items-center gap-3">
                              <div
                                className="border rounded-2 p-1"
                                style={{ height: "100px", width: "100px" }}
                              >
                                <img
                                  src="https://via.placeholder.com/70x90.png?text=Image"
                                  alt="Cover"
                                  width={70}
                                  height={90}
                                  style={{
                                    borderRadius: "4px",
                                    objectFit: "cover",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="col-1">:</div>
                          <div className="col-5">
                            <a
                              href="#"
                              className="text-decoration-underline small fw-semibold"
                              style={{ color: "#170645" }}
                              id="coverImage"
                            >
                              + Upload Image
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Course Category
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter category"
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Course Name
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter course name"
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Duration
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. 4 weeks"
                        />
                      </div>
                    </div>

                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Description
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        <textarea
                          className="form-control"
                          rows="3"
                          style={{
                            minHeight: "180px",
                            fontSize: "14px",
                            maxHeight: "auto",
                            overflowY: "auto",
                            resize: "none",
                          }}
                          placeholder="Enter description"
                        ></textarea>
                      </div>
                    </div>

                    {/* Objectives */}
                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Objectives
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        {objectives.map((obj, index) => (
                          <div key={index} className="input-group mb-2">
                            <input
                              type="text"
                              className="form-control"
                              placeholder={`Objective ${index + 1}`}
                              value={obj}
                              onChange={(e) =>
                                handleObjectiveChange(index, e.target.value)
                              }
                            />
                            {index > 0 && (
                              <button
                                className="btn btn-custom px-2 py-1 ms-2"
                                onClick={() => handleRemoveObjective(index)}
                              >
                                <TiMinus />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          className="btn btn-link p-0 fw-semibold text-decoration-none"
                          style={{ color: "#070759", fontSize: "13px" }}
                          onClick={handleAddObjective}
                        >
                          <span className="btn-custom py-1 px-2 me-1">+</span>{" "}
                          Add More
                        </button>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="row mb-4">
                      <div className="col-3">
                        <label className="form-label small fw-semibold">
                          Skills You Will Gain
                        </label>
                      </div>
                      <div className="col-1">:</div>
                      <div className="col-8">
                        {skills.map((skill, index) => (
                          <div key={index} className="input-group mb-2">
                            <input
                              type="text"
                              className="form-control rounded-end   "
                              placeholder={`Skill ${index + 1}`}
                              value={skill}
                              onChange={(e) =>
                                handleSkillChange(index, e.target.value)
                              }
                            />
                            {index > 0 && (
                              <button
                                className="btn btn-custom px-2 py-1 ms-2"
                                onClick={() => handleRemoveSkill(index)}
                              >
                                <TiMinus />
                              </button>
                            )}
                          </div>
                        ))}
                        <button
                          className="btn btn-link p-0 fw-semibold text-decoration-none"
                          style={{ color: "#070759", fontSize: "13px" }}
                          onClick={handleAddSkill}
                        >
                          <span className="btn-custom py-1 px-2 me-1">+</span>{" "}
                          Add More
                        </button>
                      </div>
                    </div>

                    {/* Lesson Upload */}
                    <h6
                      className="mb-3 fw-semibold"
                      style={{ color: "#070759" }}
                    >
                      Lesson Upload
                    </h6>

                    <div
                      className="p-4 rounded-3"
                      style={{
                        background:
                          "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
                      }}
                    >
                      <div className="row mb-4">
                        <div className="col-3">
                          <label className="form-label small fw-semibold">
                            Week
                          </label>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-8">
                          <select
                            className="form-select"
                            value={selectedWeek}
                            onChange={(e) => setSelectedWeek(e.target.value)}
                          >
                            <option>Week 1</option>
                            <option>Week 2</option>
                            <option>Week 3</option>
                            <option>Week 4</option>
                          </select>
                        </div>
                      </div>

                      <div
                        className="small fw-semibold mb-2"
                        style={{ color: "#070759" }}
                      >
                        Chapters
                      </div>
                      {weeks[selectedWeek]?.map((ch, index) => (
                        <div
                          key={index}
                          className="card mb-3 p-3"
                          style={{
                            border: "1px solid #070759",
                            backgroundColor: "#e8e8fe",
                          }}
                        >
                          <div className="text-end mb-2">
                            <button
                              className="btn-custom btn-sm mt-2 px-2 py-1"
                              onClick={() =>
                                handleRemoveChapter(selectedWeek, index)
                              }
                            >
                              <TiMinus />
                            </button>
                          </div>

                          <div className="card-body p-0">
                            <div className="row mb-3">
                              <div className="col-3">
                                <label className="form-label small fw-semibold">
                                  Topic Title
                                </label>
                              </div>
                              <div className="col-1">:</div>
                              <div className="col-8">
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Enter topic"
                                  value={ch.topic}
                                  onChange={(e) =>
                                    handleChapterChange(
                                      selectedWeek,
                                      index,
                                      "topic",
                                      e.target.value
                                    )
                                  }
                                />
                              </div>
                            </div>
                            <div className="row mb-3">
                              <div className="col-3">
                                <label className="form-label small fw-semibold">
                                  Reading File
                                </label>
                              </div>
                              <div className="col-1">:</div>
                              <div className="col-8">
                                <input
                                  type="file"
                                  className="form-control"
                                  onChange={(e) =>
                                    handleChapterChange(
                                      selectedWeek,
                                      index,
                                      "readFile",
                                      e.target.files[0]
                                    )
                                  }
                                />
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-3">
                                <label className="form-label small fw-semibold">
                                  Video File
                                </label>
                              </div>
                              <div className="col-1">:</div>
                              <div className="col-8">
                                <input
                                  type="file"
                                  className="form-control"
                                  onChange={(e) =>
                                    handleChapterChange(
                                      selectedWeek,
                                      index,
                                      "videoFile",
                                      e.target.files[0]
                                    )
                                  }
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="text-center">
                        <button
                          className="btn btn-link p-0 fw-semibold text-decoration-none"
                          style={{ color: "#070759", fontSize: "13px" }}
                          onClick={() => handleAddChapter(selectedWeek)}
                        >
                          <span className="btn-custom py-1 px-2 me-1">+</span>{" "}
                          Add More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE (Preview) */}
              <div className="col-md-5">
                <div className="card border-0">
                  <div className="card-body p-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="text-dark fw-semibold mb-0">Preview</h5>
                    </div>
                    <hr />

                    {!isCollapsed && (
                      <div className="accordion" id="weekAccordion">
                        {Object.entries(weeks).map(
                          ([weekName, lessons], index) => (
                            <div
                              key={index}
                              className="accordion-item border-0 mb-3 rounded-3"
                              style={{ backgroundColor: "#f2f3ff" }}
                            >
                              <div
                                className="p-3 fw-semibold rounded d-flex justify-content-between align-items-center "
                                style={{ cursor: "pointer" }}
                                onClick={() => handleToggleWeek(weekName)}
                              >
                                {weekName}
                                <span className="text-secondary small">
                                  {openWeek === weekName ? "−" : "+"}
                                </span>
                              </div>

                              {openWeek === weekName && (
                                <div
                                  className="accordion-body border-top mt-2 p-3"
                                  style={{ backgroundColor: "#f2f3ff" }}
                                >
                                  {lessons.length > 0 ? (
                                    lessons.map((ch, i) => (
                                      <div
                                        key={i}
                                        className="border-bottom pb-2 mb-2 "
                                      >
                                        <div className="text-end">
                                          <button
                                            className="btn btn-custom px-2 py-1 ms-2"
                                            onClick={() =>
                                              handleRemoveChapter(weekName, i)
                                            }
                                          >
                                            <TiMinus />
                                          </button>
                                        </div>
                                        <div className="row mt-3">
                                          <div className="col-12">
                                            <div className="row">
                                              <div className="col-3">
                                                <p className="fw-semibold small mb-2">
                                                  Title
                                                </p>
                                              </div>
                                              <div className="col-1">:</div>
                                              <div
                                                className="col-8 small fw-medium"
                                                style={{ color: "#070759" }}
                                              >
                                                {ch.topic || "Untitled"}
                                              </div>
                                            </div>
                                            <div className="row">
                                              <div className="col-3">
                                                <p className="fw-semibold small mb-2">
                                                  Read File
                                                </p>
                                              </div>
                                              <div className="col-1">:</div>
                                              <div
                                                className="col-8 small"
                                                style={{ color: "#070759" }}
                                              >
                                                {" "}
                                                <span className=" fw-medium">
                                                  {" "}
                                                  {ch.readFile?.name ||
                                                    "No file"}
                                                </span>
                                              </div>
                                            </div>
                                            <div className="row">
                                              <div className="col-3">
                                                <p className="fw-semibold small mb-2">
                                                  Video File
                                                </p>
                                              </div>
                                              <div className="col-1">:</div>
                                              <div
                                                className="col-8 small fw-medium"
                                                style={{ color: "#070759" }}
                                              >
                                                <span>
                                                  {" "}
                                                  {ch.videoFile?.name ||
                                                    "No file"}
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))
                                  ) : (
                                    <p className="text-muted small mb-0">
                                      No lessons added.
                                    </p>
                                  )}

                                  {/* <button
                                    className="btn btn-link text-primary text-decoration-none p-0 mt-2"
                                    onClick={() => handleAddChapter(weekName)}
                                  >
                                    + Add Lesson
                                  </button> */}
                                </div>
                              )}
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminSkillDevelopmentEdit;
