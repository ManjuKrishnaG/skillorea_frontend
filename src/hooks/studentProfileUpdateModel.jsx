import React, { useState, useEffect, useRef } from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import { useFormik } from "formik";
import { FiSearch } from "react-icons/fi";
import { BsFillPatchCheckFill } from "react-icons/bs";

import {
  add_school_validation_Schema,
  student_profile_update_Schema,
} from "../utils/validationSchemas.js";
import useFetchData from "./useFetchData.js";
import {
  city_list,
  country_list,
  get_group,
  get_stream,
  get_Student_subject_list_api,
  getStudentBoardApi,
  getStudentGradeApi,
  school_filter,
  state_list,
} from "../api_services/apiService.js";
import { useUserActivityContext } from "./userActivityContext.jsx";
import Select, { components } from "react-select";
import { useAuth } from "./AuthContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import {
  completeProfile,
  schoolcreate,
  verify_referral,
} from "../redux/student/studentSlice.js";
import { toastError, toastSuccess } from "../utils/toastUtils.js";
import { FaSpinner } from "react-icons/fa";
import { get_stuent_subject } from "../redux/student/testSlice.js";

const StudentProfileUpdateModal = () => {
  const [showIntroModal, setShowIntroModal] = useState(true); // always open initially
  const [showSequenceModal, setShowSequenceModal] = useState(false);
  const [step, setStep] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedMedium, setSelectedMedium] = useState("");
  const [subjectList, setSubjectList] = useState([])
  const [mobile, setMobile] = useState("");
  const [cities, setCities] = useState([]);
  const [showInput, setShowInput] = useState(false);

  const { data: country } = useFetchData(country_list);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [upload_profile_pic_continue_btn, set_upload_profile_pic_continue_btn] =
    useState(true);
  const [
    parent_mobile_number_continue_btn,
    set_parent_mobile_number_continue_btn,
  ] = useState(true);
  const [student_stream_continue_btn, set_student_stream_continue_btn] =
    useState(true);

  const [school_continue_btn, set_school_continue_btn] = useState(true);
  const [refer_continue_btn, set_refer_continue_btn] = useState(true);

  const [board_continue_btn, set_board_continue_btn] = useState(true);
  const [grade_continue_btn, set_grade_continue_btn] = useState(true);
  const [medium_continue_btn, set_medium_continue_btn] = useState(true);
  const [location_continue_btn, set_location_continue_btn] = useState(true);
  const [preview_continue_btn, set_preview_continue_btn] = useState(true);
  const [states, setStates] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [stateName, setStateName] = useState(""); // for state name
  const [city, setCity] = useState("");
  const [cityName, setCityName] = useState("");
  const [state, setState] = useState(null);
  const [school, setSchool] = useState("");
  const [showStreamModel, setShowStreamModel] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState({
    _id: "",
    name: "",
  });
  const [selectedStream, setSelectedStream] = useState({
    _id: "",
    name: "",
  });
  const [group, setGroup] = useState("");
  const [stream, setStream] = useState("");

  const dispatch = useDispatch();
  const { user } = useAuth();

  const handleIntroClose = () => setShowIntroModal(false);

  const handleStartSequence = () => {
    setShowIntroModal(false);
    setShowSequenceModal(true);
  };

  const handleNext = () => {
    if (step === 9) {
      handleSequenceClose();
      setTimeout(() => {
        setShowSuccessModal(true);
      }, 400); // 👈 Ideal smooth delay
    } else {
      setStep(step + 1);
    }
  };

  const [active, setActive] = useState("");

  const subjects = [
    "English",
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology",
  ];


  const NoOptionsMessage = (props) => {
    return (
      <components.NoOptionsMessage {...props}>
        <span>
          No school found.{" "}
          <span
            style={{ color: "#007bff", cursor: "pointer" }}
            onClick={(e) => {
              e.preventDefault();
              setShowInput(true);
              setSchool(""); // Clear selected school if needed
              formik.setFieldValue("school_name", "");
              formik.setFieldValue("school_id", "");
              set_school_continue_btn(true);
              // Close the select dropdown
              props.selectProps.onMenuClose();
              return;
            }}
          >
            + Add Other School
          </span>
        </span>
      </components.NoOptionsMessage>
    );
  };

  const handleSuccessClose = () => setShowSuccessModal(false);

  const handleBack = () => {
    if (step > 1) {
      if (step === 8 && !showStreamModel) return setStep(6);
      setStep((prev) => prev - 1);
    }
  };

  const handleSequenceClose = () => {
    setShowSequenceModal(false);
    setStep(1); // Reset if needed
  };
  const fileInputRef = useRef(null);
  const [image, setImage] = useState(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  // State management

  // Fetch states function
  useEffect(() => {
    const fetchValues = async () => {
      try {
        const state = await state_list({ country_id: 101 });
        console.log("stateee", state.data);
        setStates(state.data);
      } catch (error) {
        console.error("Error fetching state:", error);
      }
    };

    fetchValues();
  }, []);

  useEffect(() => {
    const fetchValues = async () => {
      try {
        const state = await city_list({ state_id: 35 });
        setCities(state.data);
      } catch (error) {
        console.error("Error fetching state:", error);
      }
    };

    fetchValues();
  }, []);

  const fetchFilteredSchools = async () => {
    try {
      if (city && selectedBoard) {
        const response = await school_filter({
          country_id: 101,
          state_id: 35,
          city_id: city,
          board: selectedBoard,
        });
        setFilteredSchools(response.schools);
      }
    } catch (error) {
      console.error("Error fetching filtered schools:", error);
      console.error("Error fetching schools:", error);
    }
  };

  const { referralVerifyLoading } = useSelector((state) => state.student);

  useEffect(() => {
    fetchFilteredSchools();
  }, [city, selectedBoard]);

  const stateOptions = states?.map((state) => ({
    value: state.id,
    label: state.name,
  }));

  const cityOptions = cities?.map((city) => ({
    value: city.id,
    label: city.name,
  }));

  // const schoolOptions = filteredSchools?.map(school => ({
  //   value: school._id,
  //   label: school.school_name,
  // }));


  const schoolOptions = [
    ...filteredSchools?.map((school) => ({
      label: school.school_name,
      value: school._id,
    })),
    {
      label: "➕ Add Other",
      value: "add_other",
    },
  ];

  const indiaCountry = country?.find((c) => c.id === "101") || {
    id: "101",
    name: "India",
  };

  const stateTamilNadu = states?.find((s) => s.id === "35") || {
    id: "35",
    name: "Tamil Nadu",
  };

  const { data: student_boards } = useFetchData(getStudentBoardApi);
  const [referredBy, setReferredBy] = useState("");
  const {
    data: grades,
    loading: gradesLoading,
    error: gradesError,
  } = useFetchData(getStudentGradeApi);

  const custom_react_select_Styles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: "#fff",
      borderColor: state.isFocused ? "#86b7fe" : "#ced4da",
      boxShadow: state.isFocused ? "0 0 0 0.2rem rgba(13,110,253,.25)" : "none",
      borderRadius: "0.375rem",
      minHeight: "38px",
      outline: "none !important",
      border: state.isFocused
        ? "1px solid #86b7fe !important"
        : "1px solid #ced4da !important",
      "&:hover": {
        borderColor: "#86b7fe",
      },
    }),
    input: (base) => ({
      ...base,
      padding: "0px",
      boxShadow: "none !important",
      outline: "none !important",
      border: "none !important",
      backgroundColor: "transparent !important",
      // Add these to target the actual input element
      "& input": {
        outline: "none !important",
        boxShadow: "none !important",
        border: "none !important",
      },
    }),
    // Target all possible container elements
    container: (base) => ({
      ...base,
      outline: "none !important",
      boxShadow: "none !important",
    }),
    valueContainer: (base) => ({
      ...base,
      outline: "none !important",
      boxShadow: "none !important",
    }),
    singleValue: (base) => ({
      ...base,
      outline: "none !important",
    }),
    indicatorSeparator: () => ({ display: "none" }),
    menu: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#e9ecef" : "#fff",
      color: "#212529",
      cursor: "pointer",
    }),
  };

  const school_formik = useFormik({
    initialValues: {
      school_name: "",
      country_name: indiaCountry.name,
      country_id: indiaCountry.id,
      state_name: stateTamilNadu.name,
      state_id: stateTamilNadu.id,
      school_type: "default",
      city_id: "",
      city_name: "",
    },
    validationSchema: add_school_validation_Schema,

    onSubmit: async (values, { resetForm }) => {
      // console.log("Form Values:", values); // Log form values to console
      try {
        // Get the latest city values from main formik right before submission
        const currentValues = {
          ...values,
          country_name: indiaCountry.name,
          country_id: indiaCountry.id,
          state_name: stateTamilNadu.name,
          state_id: stateTamilNadu.id,
          city_id: formik.values.city_id,
          city_name: formik.values.city_name,
          board_name: formik.values.student_board_name,
        };
        const result = await dispatch(schoolcreate(currentValues));
        if (schoolcreate.fulfilled.match(result)) {
          const { statusCode, message, school } = result.payload;
          if (statusCode === 201) {
            fetchFilteredSchools();
            toastSuccess(message || "School Added successfully!");
            resetForm();
            setShowInput(false);

            school_formik.setFieldValue("country_id", indiaCountry.id);
            school_formik.setFieldValue("country_name", indiaCountry.name);

            school_formik.setFieldValue("state_id", stateTamilNadu.name);
            school_formik.setFieldValue("state_name", stateTamilNadu.id);

            school_formik.setFieldValue("city_id", formik.values.city_id);
            school_formik.setFieldValue("city_name", formik.values.city_name);

            formik.setFieldValue("school_id", school._id);
            formik.setFieldValue("school_name", school.school_name);
            // Close modal on success
          } else if (statusCode === 400) {
            // Handle specific errors for fields
            toastError(message || "Something went wrong. Please try again.");
          } else if (statusCode === 500) {
            toastError(message || "Something went wrong. Please try again.");
          } else {
            toastError(message);
          }
        } else if (schoolcreate.rejected.match(result)) {
          const { statusCode, message } = result.payload;
          if (statusCode && statusCode !== 201) {
            toastError(message);
          }
        }
      } catch (error) {
        console.error("Unexpected Error:", error);
        //toastError('Something went wrong. Please try again.');
      }
    },
  });

  useEffect(() => {
    if (!selectedClass) return;
    const getStream = async () => {
      const response = await get_stream();
      console.log("response stream", response);
      setStream(response.data || []);
    };
    getStream();
  }, [selectedClass]);

  useEffect(() => {
    if (!selectedStream) return;
    const getGroup = async () => {
      const response = await get_group({ stream_id: selectedStream });
      setGroup(response.data || []);
    };
    getGroup();
  }, [selectedStream]);

  const [verified, setVerified] = useState(false);

  const checkReferralCode = async () => {
    if (!formik.values.referralCode) {
      toastError("Please enter a referral code.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("referralCode", formik.values.referralCode);
      const response = await dispatch(verify_referral(formData));
      if (verify_referral.fulfilled.match(response)) {
        console.log("Referral code verified successfully:", response);
        const { referredBy } = response.payload;
        setVerified(true);
        set_refer_continue_btn(false);
        toastSuccess("Referral code verified successfully!");
        setReferredBy(referredBy || "");
      } else if (verify_referral.rejected.match(response)) {
        console.log("Failed to verify referral code:", response.payload);
        toastError(
          response.payload?.message ||
            "Invalid referral code. Please try again."
        );
      }
    } catch (error) {
      console.error("Error verifying referral code:", error);
      toastError("Failed to verify referral code. Please try again.");
    }
  };


  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <div className="py-2 px-2">
              <div className="d-flex justify-content-start align-items-center">
                <h5 className="fw-semibold">Upload your Profile Picture </h5>
              </div>
              <p>
                Let's make your profile shine! You can easily upload your
                picture here. A Personalize your journey with Skillorea today.
              </p>

              <div className="text-center mt-4">
                <div className="profile-pic-wrapper mx-auto">
                  <img
                    src={image || "https://i.imgur.com/QCNbOAo.png"}
                    alt="Profile"
                    className="img-fluid rounded-circle mb-2"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div className="text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    ref={fileInputRef}
                    style={{
                      display: "none",
                    }}
                  />

                  <button
                    type="button"
                    onClick={handleButtonClick}
                    style={{
                      padding: "10px 10px",
                      backgroundColor: "white",
                      color: "#111",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Upload Photo"
                  >
                    +
                  </button>
                </div>
                <p className="text-danger small mt-3">
                  *Note : Please ensure your picture is clear and appropriate
                  for your profile.
                </p>
                <p className="text-danger small mt-3">{errorMessage}</p>
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="py-2 px-2">
              <h5 className="fw-semibold">Select Your Gender [Optional]</h5>
              <div className="row g-3 py-3">
                {["Male", "Female", "Others"].map((gender) => (
                  <div className="col-6" key={gender}>
                    <div
                      className={`gender-option text-center py-2 rounded ${
                        selectedGender === gender ? "active" : ""
                      }`}
                      onClick={() => {
                        setSelectedGender(gender);
                        formik.setFieldValue("student_gender", gender);
                      }}
                    >
                      {gender === "Male" && "♂️ Male"}
                      {gender === "Female" && "♀️ Female"}
                      {gender === "Others" && "Others"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="py-2 px-2">
              <p>
                Help us keep you connected. Add your parents’ mobile number to
                stay in touch!
              </p>
              <p className="fw-semibold mb-1">Parent Email</p>
              {/* <input
                type="email"
                placeholder="Enter parent email"
                className={`form-control mt-3 ${formik.touched.parent_email && formik.errors.parent_email ? 'is-invalid' : ''
                  }`}
                name="parent_email"
                value={formik.values.parent_email}
                onChange={(e) => {
                  formik.setFieldValue('parent_email', e.target.value);
                  handleEmailChange(e);
                }}

                onBlur={formik.handleBlur}
              /> */}
              <input
                type="email"
                placeholder="Enter parent email"
                className={`form-control mt-3 ${
                  formik.touched.parent_email && formik.errors.parent_email
                    ? "is-invalid"
                    : ""
                }`}
                name="parent_email"
                value={formik.values.parent_email}
                onChange={handleEmailChange} // Use the new handler
                onBlur={formik.handleBlur}
              />
              {formik.errors.parent_email && formik.touched.parent_email && (
                <div className="text-danger my-2">
                  {formik.errors.parent_email}
                </div>
              )}
            </div>

            <div className="py-2 px-2">
              <p className="fw-semibold mb-1">Parent Mobile Number</p>
              <div className="input-group mt-3">
                <span className="input-group-text">+91</span>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  className={`form-control ${
                    formik.touched.parent_mobile_number &&
                    formik.errors.parent_mobile_number
                      ? "is-invalid"
                      : ""
                  }`}
                  name="parent_mobile_number"
                  value={mobile}
                  maxLength={10}
                  onChange={handlePhoneNumberChange}
                  onBlur={formik.handleBlur}
                />
              </div>
              {formik.errors.parent_mobile_number &&
                formik.touched.parent_mobile_number && (
                  <div className="text-danger my-2">
                    {formik.errors.parent_mobile_number}
                  </div>
                )}
            </div>
          </>
        );
      case 4:
        return (
          <>
            <div className="py-2 px-2">
              <p>
                Please select your location details. This helps us provide
                relevant content and support.{" "}
              </p>

              <h5 className="fw-semibold mb-3 fs-5">Select Your Location</h5>

              <div className="row g-3">
                <div className="col-12 col-md-12">
                  <select
                    className="w-100 form-select small fw-semibold text-muted"
                    name="country_name"
                    disabled
                    value={formik.values.country_name}
                  >
                    <option value={indiaCountry.id}>{indiaCountry.name}</option>
                  </select>
                  {formik.touched.country_name && formik.errors.country_name ? (
                    <div className="small" style={{ color: "red" }}>
                      {formik.errors.country_name}
                    </div>
                  ) : null}
                </div>
                <div className="col-12 col-md-12">
                  <Select
                    className="w-100 small fw-semibold text-muted" // Bootstrap width
                    styles={custom_react_select_Styles}
                    placeholder="Select State"
                    value={
                      stateOptions.find((option) => option.value === state) ||
                      null
                    }
                    onChange={(selected) => {
                      setState(selected?.value || "");
                      setStateName(selected?.label || "");
                      formik.setFieldValue("state_id", selected?.value || "");
                      formik.setFieldValue("state_name", selected?.label || "");
                    }}
                    options={stateOptions}
                  />
                </div>
                <div className="col-12 col-md-12">
                  <Select
                    className="w-100 small fw-semibold text-muted" // Bootstrap width
                    styles={custom_react_select_Styles}
                    placeholder="Select City"
                    isDisabled={!state}
                    value={
                      cityOptions.find((option) => option.value === city) ||
                      null
                    }
                    onChange={(selected) => {
                      setCity(selected?.value || "");
                      setCityName(selected?.label || "");
                      formik.setFieldValue("city_id", selected?.value || "");
                      formik.setFieldValue("city_name", selected?.label || "");
                      set_location_continue_btn(false);
                    }}
                    options={cityOptions}
                  />
                </div>
              </div>
            </div>
          </>
        );
      case 5:
        return (
          <>
            <div className="py-2 px-2">
              <p>
                Let’s personalize your learning! Select your education board to
                match your curriculum.{" "}
              </p>

              <h5 className="fw-semibold">Select Your Board</h5>
              {/* <div class="input-group my-3 ">
                <span class="input-group-text" id="basic-addon1"><FiSearch /></span>
                <input type="search" class="form-control" placeholder="Find Your Board" onChange={(e) => setSearchText(e.target.value)} />
              </div> */}
              <div className="row g-3 py-3">
                {student_boards
                  ?.filter((board) =>
                    board.board_name
                      .toLowerCase()
                      .includes(searchText.toLowerCase())
                  )
                  .map((board) => (
                    <div className="col-3" key={board._id}>
                      <div
                        className={`gender-option text-center py-2 rounded small ${
                          selectedBoard === board.board_name ? "active" : ""
                        }`}
                        onClick={() => {
                          setSelectedBoard(board.board_name);
                          formik.setFieldValue("student_board_id", board._id);
                          formik.setFieldValue(
                            "student_board_name",
                            board.board_name
                          );
                          set_board_continue_btn(false);
                        }}
                      >
                        {board.board_name}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </>
        );
      case 6:
        return (
          <>
            <div className="py-2 px-2">
              <p>
                Let’s find the perfect lessons for you! Select your current
                class to continue.{" "}
              </p>
              <h5 className="fw-semibold">What Class are you in?</h5>
              <div className="row g-3 py-3">
                {grades?.map((cls) => (
                  <div className="col-4 col-md-3 col-lg-2" key={cls._id}>
                    <div
                      className={`gender-option text-center py-2 rounded small ${
                        selectedClass === cls.grade_name ? "active" : ""
                      }`}
                      onClick={() => {
                        setSelectedClass(cls.grade_name);
                        const streamGrades = ["11", "12"];
                        const gradeName = String(cls.grade_name || "");

                        const showStream = streamGrades.some((grade) =>
                          gradeName.includes(grade)
                        );

                        setShowStreamModel(showStream);
                        formik.setFieldValue(
                          "student_grade_name",
                          cls.grade_name
                        );
                        set_grade_continue_btn(false);
                        formik.setFieldValue("student_grade_id", cls._id);
                      }}
                    >
                      {cls.grade_name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
      // NEW CASE 7 — Group & Stream
      case 7:
        return showStreamModel ? (
          <>
            <div className="py-2 px-2">
              <h5 className="fw-semibold fs-6">Select Your Stream</h5>
              <select
                className="form-select mb-3 small fw-semibold text-muted"
                style={{ fontSize: "15px" }}
                value={selectedStream?._id || ""}
                onChange={(e) => {
                  const selectedId = e.target.value;
                  const selected = stream.find((s) => s._id === selectedId);
                  const selectedObj = {
                    _id: selectedId,
                    name: selected?.stream_name || "",
                  };
                  setSelectedStream(selectedObj);
                  formik.setFieldValue("stream_id", selectedId);
                }}
              >
                <option
                  value=""
                  disabled
                  className="small fw-semibold text-muted"
                >
                  Select Stream
                </option>
                {stream && stream.length > 0 ? (
                  stream.map((s) => (
                    <option
                      key={s._id}
                      value={s._id}
                      className="small fw-semibold text-muted"
                    >
                      {s.stream_name}
                    </option>
                  ))
                ) : (
                  <option
                    value="Maths"
                    className="small fw-semibold text-muted"
                  >
                    No Stream
                  </option>
                )}
              </select>

              {/* Group */}
              <p className="fw-semibold fs-5 mb-3">What group are you in?</p>

              <h5 className="fw-semibold fs-6">Select Your Group</h5>
              <select
                className="form-select mb-3 small fw-semibold text-muted"
                style={{ fontSize: "15px" }}
                value={selectedGroup?._id || ""}
                disabled={!selectedStream}
                onChange={(e) => {
                  const selectedId = e.target.value;
                  const selected = group.find((g) => g._id === selectedId);
                  setSelectedGroup({
                    _id: selectedId,
                    name: selected?.group_name || "",
                  });
                  formik.setFieldValue("group_id", selectedId);
                  set_student_stream_continue_btn(false);
                }}
              >
                <option
                  value=""
                  disabled
                  className="small fw-semibold text-muted"
                >
                  Select Group
                </option>
                {group && group.length > 0 ? (
                  group.map((g) => (
                    <option
                      key={g._id}
                      value={g._id}
                      className="small fw-semibold text-muted"
                    >
                      {g.group_name}
                    </option>
                  ))
                ) : (
                  <option
                    value="Commerce"
                    className="small fw-semibold text-muted"
                  >
                    No Groups
                  </option>
                )}
              </select>
              <div className="d-flex gap-2 flex-wrap">
                {loading ? <span>Loading...</span> : subject && formik.values.group_id && formik.values.stream_id && subject.length === 0 ? <span>No subjects found</span> : subject.map((sub, i) => (
                  <button
                    key={i}
                    // onClick={() => setActive(sub.title)}
                    className={`subject-btn ${
                      active === sub.title ? "active" : ""
                    }`}
                  >
                    {sub.title}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          setStep(8)
        );

      // // SHIFTED CASE 8 — Medium
      // case 8:
      //   return (
      //     <>
      //       <div className="py-2 px-2">
      //         <p>
      //           Let's make learning perfect for you. Please select your
      //           preferred medium.{" "}
      //         </p>
      //         <h5 className="fw-semibold">Select Your Medium</h5>
      //         <div className="row g-3 py-3">
      //           {/* {["English Medium", "Tamil Medium"].map((medium) => ( */}
      //           {["English Medium"].map((medium) => (
      //             <div className="col-3" key={medium}>
      //               <div
      //                 className={`gender-option text-center py-2 rounded small ${selectedMedium === medium ? "active" : ""
      //                   }`}
      //                 onClick={() => {
      //                   setSelectedMedium(medium);
      //                   formik.setFieldValue("medium", medium);
      //                   set_medium_continue_btn(false);
      //                 }}
      //               >
      //                 {medium}
      //               </div>
      //             </div>
      //           ))}
      //         </div>
      //       </div>
      //     </>
      //   );

      // SHIFTED CASE 9 — School
      case 8:
        return (
          <>
            <div className="py-2 px-2">
              <p>
                Let’s build your learning journey. Add your school name to get
                started!
              </p>
              <p className="fw-semibold mb-1">Enter Your School Name</p>

              <Select
                className="w-100"
                styles={custom_react_select_Styles}
                placeholder="Enter your school name"
                disabled={!selectedBoard || !selectedClass}
                components={{ NoOptionsMessage }}
                value={
                  filteredSchools
                    .map((school) => ({
                      label: school.school_name,
                      value: school._id,
                    }))
                    .find((option) => option.value === school) || null
                }
                options={schoolOptions}
                onChange={(selectedOption) => {
                  const selectedValue = selectedOption?.value;

                  if (!selectedValue) return;

                  if (selectedValue === "add_other") {
                    setShowInput(true);
                    setSchool("");
                    formik.setFieldValue("school_name", "");
                    formik.setFieldValue("school_id", "");
                    set_school_continue_btn(true);
                    return;
                  }

                  setShowInput(false);

                  const selectedSchool = filteredSchools.find(
                    (school) => school._id === selectedValue
                  );

                  setSchool(selectedValue);
                  formik.setFieldValue(
                    "school_name",
                    selectedSchool?.school_name || ""
                  );
                  formik.setFieldValue("school_id", selectedSchool?._id || "");
                  set_school_continue_btn(false);
                }}
              />

              {showInput && (
                <div
                  className="w-100 my-2 shadow-sm border rounded p-3"
                  style={{
                    zIndex: 1000,
                    backgroundColor: "rgba(255, 255, 255, 0.75)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    borderRadius: "10px",
                  }}
                >
                  <input
                    type="text"
                    className={`form-control ${
                      school_formik.touched.school_name &&
                      school_formik.errors.school_name
                        ? "is-invalid"
                        : ""
                    }`}
                    placeholder="Enter Other School Name"
                    {...formik.getFieldProps("school_name")}
                    onChange={(e) => {
                      const value = e.target.value;
                      formik.setFieldValue("school_name", value);
                      formik.setFieldValue("school_type", "custom");
                      set_school_continue_btn(value === "");
                    }}
                  />
                  {school_formik.touched.school_name &&
                    school_formik.errors.school_name && (
                      <div className="invalid-feedback">
                        {school_formik.errors.school_name}
                      </div>
                    )}
                  <div className="d-flex gap-2 mt-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => {
                        setShowInput(false);
                        if (formik.values.school_id) {
                          const prevSchool = filteredSchools.find(
                            (s) => s._id === formik.values.school_id
                          );
                          if (prevSchool) {
                            formik.setFieldValue(
                              "school_name",
                              prevSchool.school_name
                            );
                          }
                        } else {
                          set_school_continue_btn(true);
                          formik.setFieldValue("school_name", "");
                          formik.setFieldValue("school_type", "default");
                        }
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        );

      // SHIFTED CASE 10 — Profile Summary
      // case 9:
      //   return (
      //     <>
      //       <div className="py-2 px-2">
      //         <p>Referral Code available</p>
      //         <p className="fw-semibold mb-1">Enter Your Referral Code</p>
      //         <div className="d-flex mt-3">
      //           <input
      //             type="text"
      //             placeholder="Enter Referral Code"
      //             className={`form-control ${formik.touched.referralCode && formik.errors.referralCode
      //               ? "is-invalid"
      //               : ""
      //               }`}
      //             name="referralCode"
      //             value={formik.values.referralCode}
      //             onChange={(e) => {
      //               formik.setFieldValue("referralCode", e.target.value);
      //             }}
      //             onBlur={formik.handleBlur}
      //           />
      //           <button
      //             onClick={() => checkReferralCode()}
      //             className={`ms-1 align-items-center border-0 gap-2 ${verified ? "#008000" : "btn-css"
      //               }`}
      //             aria-pressed={verified}
      //             disabled={referralVerifyLoading}
      //           >
      //             {verified ? (
      //               <>
      //                   <span className="ms-2 fs-4" style={{ color: '#008000' }}>
      //                 <BsFillPatchCheckFill />
      //               </span>
      //           {/* <span>Referred By : {referredBy}</span> */}

      //               </>

      //             ) : (
      //             referralVerifyLoading ?  <FaSpinner className="animate-spin mx-2" /> : "verify"
      //             )}
      //           </button>
      //         </div>
      //         {formik.errors.referralCode && formik.touched.referralCode && (
      //           <div className="text-danger my-2">{formik.errors.referralCode}</div>
      //         )}
      //       </div>
      //     </>
      //   );

      case 9:
        return (
          <>
            <div className="py-2 px-2">
              <h5 className="fw-bold mb-4" style={{ color: "#070759" }}>
                Profile Details
              </h5>
              <Row className="align-items-start mb-4">
                <Col xs={12} md={2} className="text-center mb-3 mb-md-0">
                  <div className="profile-pic-wrapper mx-auto">
                    <img
                      src={image || "https://i.imgur.com/QCNbOAo.png"}
                      alt="Profile"
                      className="profile-pic img-fluid rounded-circle"
                    />
                  </div>
                </Col>
                <h6 className="fw-bold mt-3" style={{ color: "#070759" }}>
                  Personal Details
                </h6>
                <Col xs={12} md={12}>
                  <Row>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Name</small>
                      <br />
                      <span className="fw-semibold">
                        {user?.first_name || ""} {user?.last_name || ""}
                      </span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Email address</small>
                      <br />
                      <span className="fw-semibold">{user?.email || ""}</span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Mobile Number</small>
                      <br />
                      <span className="fw-semibold">
                        +91 {user?.student_mobile_number}
                      </span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Parent Mobile Number</small>
                      <br />
                      <span className="fw-semibold">
                        +91 {formik.values.parent_mobile_number}
                      </span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Gender</small>
                      <br />
                      <span className="fw-semibold">
                        {formik.values.student_gender || "Not Selected"}
                      </span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Parent Email</small>
                      <br />
                      <span className="fw-semibold">
                        {formik.values.parent_email}
                      </span>
                    </Col>
                  </Row>
                </Col>
              </Row>
              <hr />
              <h6 className="fw-bold" style={{ color: "#070759" }}>
                Address Details
              </h6>
              <Row className="mb-4">
                <Col xs={6} className="mb-2">
                  <small className="text-muted">Country</small>
                  <br />
                  <span className="fw-semibold">India</span>
                </Col>
                <Col xs={6} className="mb-2">
                  <small className="text-muted">State</small>
                  <br />
                  <span className="fw-semibold">
                    {formik.values.state_name}
                  </span>
                </Col>
                <Col xs={6} className="mb-2">
                  <small className="text-muted">City</small>
                  <br />
                  <span className="fw-semibold">{formik.values.city_name}</span>
                </Col>
              </Row>
              <hr />
              <h6 className="fw-bold" style={{ color: "#070759" }}>
                Education Details
              </h6>
              <Row className="mb-4">
                <Col xs={6} className="mb-2">
                  <small className="text-muted">School Name</small>
                  <br />
                  <span className="fw-semibold">
                    {formik.values.school_name}
                  </span>
                </Col>
                <Col xs={6} className="mb-2">
                  <small className="text-muted">Board</small>
                  <br />
                  <span className="fw-semibold">
                    {formik.values.student_board_name}
                  </span>
                </Col>
                <Col xs={6} className="mb-2">
                  <small className="text-muted">Grade</small>
                  <br />
                  <span className="fw-semibold">
                    {formik.values.student_grade_name}
                  </span>
                </Col>
                {/* <Col xs={6} className="mb-2">
                  <small className="text-muted">Medium</small>
                  <br />
                  <span className="fw-semibold">{formik.values.medium}</span>
                </Col> */}
                {selectedClass?.includes("11") ||
                selectedClass?.includes("12") ? (
                  <>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Group</small>
                      <br />
                      <span className="fw-semibold">{selectedGroup.name}</span>
                    </Col>
                    <Col xs={6} className="mb-2">
                      <small className="text-muted">Stream</small>
                      <br />
                      <span className="fw-semibold">{selectedStream.name}</span>
                    </Col>
                  </>
                ) : (
                  <></>
                )}
              </Row>
            </div>
          </>
        );

      default:
        return <p>Step {step} content here...</p>;
    }
  };

  const fileRef = useRef(null);

 
  useEffect(() => {
    document.querySelectorAll("[data-translate]").forEach((el) => {
      if (!el.hasAttribute("data-original")) {
        el.setAttribute("data-original", el.textContent.trim());
      }
    });
  }, []);

  const formik = useFormik({
    initialValues: {
      parent_email: "",
      parent_mobile_number: "",
      stream_id: null,
      group_id: null,
      stream_name: "",
      grade_name: "",
      country_id: "101",
      country_name: "India",
      city_id: "",
      city_name: "",
      state_id: "",
      state_name: "",
      school_id: "",
      school_type: "default",
      school_name: "",
      student_grade_id: "",
      student_grade_name: "",
      student_board_id: "",
      student_board_name: "",
      medium: "",
      profile_image: null,
      student_gender: "",
      referralCode: "",
    },
    validationSchema: student_profile_update_Schema,
    onSubmit: async (values, { setSubmitting, setErrors, resetForm }) => {
      try {
        const dataToSend = { ...values };
        delete dataToSend.profile_image;

        const formData = new FormData();
        formData.append("data", JSON.stringify(dataToSend));

        const fileToUpload = values.profile_image || fileRef.current;

        if (fileToUpload) {
          console.log("Appending file:", fileToUpload);
          formData.append("student_profile_img", fileToUpload);
        } else {
          console.log("No file to upload");
        }

        const response = await dispatch(completeProfile(formData));
        console.log("respo", response);
        if (completeProfile.fulfilled.match(response)) {
          toastSuccess("Profile updated successfully");
          handleSequenceClose();
          setTimeout(() => {
            setShowSuccessModal(true);
            resetForm();
            setImage(null);
            fileRef.current = null;
          }, 400);
          return;
        }
        if (completeProfile.rejected.match(response)) {
          toastError(response.payload || "Failed to update profile");

          throw new Error(response.payload || "Failed to update profile");
          return;
        }
      } catch (error) {
        if (error.fieldErrors) {
          setErrors(error.fieldErrors);
        }
      } finally {
        setSubmitting(false);
      }
    },
  });


  
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setErrorMessage("");
    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image file");
        return;
      }
      const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
      const maxFileSize = 2 * 1024 * 1024; // 2 MB

      if (!allowedFileTypes.includes(file.type)) {
        setErrorMessage(
          "Invalid file type. Only JPEG, PNG, and JPG formats are allowed."
        );
        setTimeout(() => setErrorMessage(""), 4000);
        return;
      }
      if (file.size > maxFileSize) {
        setErrorMessage(
          "File size exceeds the 2MB limit. Please upload a smaller file."
        );
        return;
      }
      const imageURL = URL.createObjectURL(file);
      setImage(imageURL);
      fileRef.current = file;
      formik.setFieldValue("profile_image", file);

      set_upload_profile_pic_continue_btn(false);
    }
  };

  const handlePhoneNumberChangeold = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 10); // Keep only digits, limit to 10
    setMobile(value); // Update state
    // Check if value is not empty and doesn't start with 6-9
    if (!value) {
      set_parent_mobile_number_continue_btn(true);
    } else if (value.length < 10) {
      set_parent_mobile_number_continue_btn(true);
    } else if (value && !/^[6-9]/.test(value)) {
      formik.setFieldError(
        "parent_mobile_number",
        "Mobile number must start with 6, 7, 8, or 9"
      );
      set_parent_mobile_number_continue_btn(true);
    } else {
      formik.setFieldError("parent_mobile_number", ""); // Clear error
      formik.setFieldValue("parent_mobile_number", value);
      set_parent_mobile_number_continue_btn(false);
    }
  };

  // Add this useEffect to your component
  useEffect(() => {
    const emailValid =
      formik.values.parent_email && !formik.errors.parent_email;
    const phoneValid =
      mobile &&
      mobile.length === 10 &&
      /^[6-9]/.test(mobile) &&
      !formik.errors.parent_mobile_number;

    // Enable button only if both are valid
    if (phoneValid && emailValid) {
      set_parent_mobile_number_continue_btn(false);
    } else {
      set_parent_mobile_number_continue_btn(true);
    }
  }, [
    formik.values.parent_email,
    formik.errors.parent_email,
    formik.errors.parent_mobile_number,
    mobile,
  ]);

  // Simplified handlers
  const handlePhoneNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setMobile(value);

    if (!value || value.length < 10) {
      // Invalid phone
    } else if (!/^[6-9]/.test(value)) {
      formik.setFieldError(
        "parent_mobile_number",
        "Mobile number must start with 6, 7, 8, or 9"
      );
    } else {
      formik.setFieldError("parent_mobile_number", "");
      formik.setFieldValue("parent_mobile_number", value);
    }
  };

  const handleEmailChange = (e) => {
    formik.setFieldValue("parent_email", e.target.value);
  };
  const { subject, loading } = useSelector((state) => state.studentTest)
  console.log("subjects from list", subject)
  useEffect(() => {
    if (!formik.values.student_board_id || !formik.values.student_grade_id || !formik.values.stream_id || !formik.values.group_id) return
    const formData = new FormData()
    formData.append("boardId", formik.values.student_board_id)
    formData.append("gradeId", formik.values.student_grade_id)
      formData.append("groupId", formik.values.group_id)
      formData.append("boardId", formik.values.stream_id)

    dispatch(get_stuent_subject(formData))
  }, [formik.values.student_board_id, formik.values.student_grade_id, formik.values.group_id, formik.values.stream_id])


  return (
    <>
      {/* Intro Modal */}
      {/* ✅ Intro Modal */}
      <Modal show={showIntroModal} centered backdrop="static" keyboard={false}>
        <Modal.Header>
          <Modal.Title className="d-flex justify-content-center w-100">
            <img
              src="/images/logo/new_logo.png"
              alt=""
              style={{ width: "150px" }}
            />
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-1">
          <p className="text-center fw-bold fs-5" style={{ color: "#070759" }}>
            Complete your Profile
          </p>
          <p className="text-center fw-semibold small text-muted">
            Tap into the full power of Skillorea by adding your skills and
            experience. Let’s get started
          </p>
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button
            onClick={handleStartSequence}
            className="btn btn-custom px-5"
            style={{ fontSize: "12px" }}
          >
            Go to Profile
          </Button>
        </Modal.Footer>
      </Modal>
      {/* 👉 Sequence Modal  */}

      {/* 👉 Sequence Modal  Update your profile picture*/}
      <Modal
        show={showSequenceModal}
        onHide={handleSequenceClose}
        centered
        size="lg"
        backdrop="static"
        keyboard={false}
      >
        {step !== 9 && (
          <Modal.Header style={{ backgroundColor: "#170645", color: "#fff" }}>
            <Modal.Title className="w-100 text-center py-2">
              <span className="text-white">Update your profile</span>
              <p className="fw-normal small mt-2 mb-0">
                Let’s personalize your Skillorea experience. Share a few details
                to get started!
              </p>
            </Modal.Title>
          </Modal.Header>
        )}
        <Modal.Body>
          <div>{renderStepContent()}</div>
        </Modal.Body>

        <Modal.Footer>
          {step === 1 && (
            <Button
              className="w-100"
              style={{
                padding: "10px 0",
                backgroundColor: "#06103B",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
              }}
              onClick={handleNext}
              disabled={upload_profile_pic_continue_btn}
            >
              Continue
            </Button>
          )}

          {step > 1 && step < 9 && (
            <>
              <Button
                className="w-50"
                onClick={handleBack}
                style={{
                  padding: "10px 0",
                  backgroundColor: "white",
                  color: "#111",
                  border: "1px solid #d1d5db",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                Back
              </Button>
              <Button
                className="w-50"
                style={{
                  padding: "10px 0",
                  backgroundColor: "#06103B",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
                onClick={handleNext}
                disabled={
                  step === 3
                    ? parent_mobile_number_continue_btn
                    : step === 4
                    ? location_continue_btn
                    : step === 5
                    ? board_continue_btn
                    : step === 6
                    ? grade_continue_btn
                    : step === 7
                    ? showStreamModel
                      ? student_stream_continue_btn
                      : medium_continue_btn
                    : // : step === 8
                    //   ? medium_continue_btn
                    step === 8
                    ? school_continue_btn
                    : false
                }
              >
                Continue
              </Button>
            </>
          )}

          {step === 9 && (
            <div className="d-flex justify-content-between w-100 gap-2">
              <Button
                className="w-50"
                onClick={handleBack}
                style={{
                  padding: "10px 0",
                  backgroundColor: "white",
                  color: "#111",
                  border: "1px solid #d1d5db",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                Back
              </Button>
              <Button
                className="w-50"
                style={{
                  padding: "10px 0",
                  backgroundColor: "#06103B",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
                onClick={formik.handleSubmit}
                // disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
              >
                {formik.isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          )}
        </Modal.Footer>
      </Modal>
      <Modal show={showSuccessModal} onHide={handleSuccessClose} centered>
        <Modal.Header>
          <Modal.Title className="d-flex justify-content-center w-100">
            <img
              src="/images/logo/new_logo.png"
              alt=""
              style={{ width: "150px" }}
            />
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-1">
          <p className="text-center fw-bold fs-5" style={{ color: "#070759" }}>
            Your Profile Completed Successfully{" "}
          </p>
          <p className="text-center fw-semibold small text-muted">
            Great! Your profile is now complete. You're all set to explore
            Skillorea's personalized learning. Get ready to discover your
            tailored content and exciting features!
          </p>
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button
            className="btn"
            style={{
              padding: "10px 30px",
              backgroundColor: "#170645",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
            }}
            onClick={() => {
              handleSuccessClose();
              handleSequenceClose();
              window.location.reload();
            }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <style jsx>{`
        .gender-option {
          border: 1px solid #ccc;
          background-color: #f8f9fa;
          color: #6c757d;
          cursor: pointer;
          font-weight: 500;
          transition: 0.3s ease;
        }

        .gender-option.active {
          border-color: #070759;
          background-color: #e6e9ff;
          color: #070759;
        }

        .profile-pic-wrapper {
          width: 120px;
          height: 120px;
          overflow: hidden;
          border-radius: 50%;
        }

        .profile-pic {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 576px) {
          .profile-pic-wrapper {
            width: 100px;
            height: 100px;
          }
        }

        .modal-footer {
          flex-wrap: nowrap !important;
        }
        .btn-css {
          padding: 10px 0;
          width: 120px;
          background-color: #06103b;
          color: white;
          border: none;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        }

        .subject-btn {
  background-color: #f5f5ff;  /* light purple shade */
  border: none !important;
  border-radius: 8px;
  padding: 6px 16px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.subject-btn:hover {
  background-color: #e0e0ff;
}

.subject-btn.active {
  border: 1px solid #070759;
  color: #070759;
  font-weight: 600;
}

      `}</style>
    </>
  );
};

export default StudentProfileUpdateModal;
