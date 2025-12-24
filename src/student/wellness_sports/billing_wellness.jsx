import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { book_slot } from "../../redux/super_admin/wellnessSlice.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import { show_credit_point } from "../../api_services/apiService.js";
import { useTranslation } from "react-i18next";
import { Form } from "react-bootstrap";
import { get_slots_data_by_date } from "../../redux/student/wellnessSlice.js";

const Billing_Wellness = () => {
  const { t } = useTranslation();
  const { translations } = useSelector((state) => state.language);
  const [showPopup, setShowPopup] = React.useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = React.useState(false);
  const [tempres, setTempres] = useState({
    no_of_days: 0,
    credit_points: 0,
    no_of_hours: "1"
  });

  const { id } = useParams();
  const [freeCredit, setFreeCredit] = useState(null);

  const [bookLoading, setBookLoading] = useState(false);
  const location = useLocation();
  const bookingDetails = location.state?.bookedDetails;
  const locality_id = location.state?.locality_id;
  const detailedAcademyView = location.state?.detailedAcademyView;
  const AcademyView = location.state?.AcademyView;
  const category_id = location.state?.subcategory_id;
  const vendor_id = location.state?.vendor_id;
  const slot_id = location.state?.slot_id;
  const [isWalletSelected, setIsWalletSelected] = useState(false);
  const subcategory_id = location.state?.subcategory_id;
  const time = location.state?.time;
  const [isToggled, setIsToggled] = React.useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const duration = location.state?.duration;
  const user_id = bookingDetails?.user_id;
  const academy_id = bookingDetails?.academy_id;

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const confirmModal = () => {
    setShowPopup(true);
  };

  const handleCancel = () => {
    setShowPopup(false);
  };

  // Fetch slots data when component mounts or dependencies change
  useEffect(() => {
    const getAllSlots = async () => {
      if (vendor_id && subcategory_id && user_id) {
        const formData = new FormData();
        formData.append("vendor_id", vendor_id);
        formData.append('subcategory_id', subcategory_id);
        formData.append("academy_id", academy_id || null);
        formData.append("student_id", user_id);

        try {
          const response = await dispatch(get_slots_data_by_date(formData));
          console.log(response, "response>>>>>>>>>>>>>>>>>billing screen");

          setTempres({
            no_of_days: response.payload?.no_of_days || 0,
            credit_points: response.payload?.credit_points || 0,
            no_of_hours: response.payload?.data?.[0]?.slots?.[0]?.no_of_hours?.replace(/\.0+$/, '') || "1"
          });
        } catch (error) {
          setTempres({
            no_of_days: 0,
            credit_points: 0,
            no_of_hours: "1"
          });
          console.error("Error fetching slots:", error);
        }
      }
    };

    getAllSlots();
  }, [vendor_id, subcategory_id, user_id, academy_id, dispatch]);

  const handleBook = async () => {
    if (!bookingDetails) {
      toastError("Booking details not found");
      return;
    }

    try {
      setBookLoading(true);
      const formData = new FormData();
      formData.append("slotId", slot_id);
      formData.append("user_id", bookingDetails.user_id);
      formData.append("user_phone_number", bookingDetails.user_phone_number);
      formData.append("academy_id", bookingDetails.academy_id);
      formData.append("booking_date", bookingDetails.booking_date);
      formData.append("slot_time", bookingDetails.slot_time);
      formData.append("vendor_id", vendor_id);
      formData.append("status", bookingDetails.status);
      formData.append("payment_status", bookingDetails.payment_status);
      formData.append("locality_id", locality_id);
      formData.append("category_id", category_id);
      formData.append("subcategory_id", subcategory_id);

      const response = await dispatch(book_slot(formData));

      // Check if the response indicates success
      if (response.payload?.statusCode === 201 || response.payload?.success) {
        setBookLoading(false);
        setShowPopup(false);
        toastSuccess("Slot Booking successful!");
        
        // Show success popup
        setShowConfirmPopup(true);

        // Refresh slots data after successful booking
        const refreshFormData = new FormData();
        refreshFormData.append("vendor_id", vendor_id);
        refreshFormData.append('subcategory_id', subcategory_id);
        refreshFormData.append("academy_id", academy_id || null);
        refreshFormData.append("student_id", user_id);

        await dispatch(get_slots_data_by_date(refreshFormData));

        // Use setTimeout with proper cleanup
        const timer = setTimeout(() => {
          setShowConfirmPopup(false);
          navigate("/wellness_sports/history");
        }, 2000);

        // Cleanup function to clear timeout if component unmounts
        return () => clearTimeout(timer);
      } else {
        toastError("Booking Failed: " + (response.payload?.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Booking error:", error);
      toastError("Booking Failed: " + (error.message || "Network error"));
    } finally {
      setBookLoading(false);
    }
  };

  const [day, month, year] = bookingDetails?.booking_date?.split("-") || ["", "", ""];
  const monthName = new Date(`${year}-${month}-01`).toLocaleString("default", {
    month: "long",
  });

  useEffect(() => {
    if (translations) {
      const timer = setTimeout(() => {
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

      return () => clearTimeout(timer);
    }
  }, [translations]);

  useEffect(() => {
    const fetchFreeCredit = async () => {
      try {
        const response = await show_credit_point();
        setFreeCredit(response.data?.creditPoints);
      } catch (error) {
        console.error("Error fetching credit points:", error);
      }
    };

    fetchFreeCredit();
  }, []);

  const getHoursDiff = (timeRange) => {
    if (!timeRange) return null;

    const [start, end] = timeRange.split(" - ");
    const startDate = new Date(`1970-01-01 ${start}`);
    const endDate = new Date(`1970-01-01 ${end}`);
    const diff = (endDate - startDate) / (1000 * 60 * 60);

    return diff;
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-4">
            <div className="mt-4">
              <span
                onClick={() => navigate(-1)}
                className="text-decoration-none fw-semibold"
                style={{
                  color: "#170645",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                <span data-translate data-original="Back">
                  Back
                </span>
              </span>
            </div>

            <div className="row mt-5 mb-5">
              <div className="d-flex justify-content-center align-items-center">
                <div className="container">
                  <div className="row justify-content-center">
                    <div className="col-lg-12">
                      <div className="row">
                        <div className="col-md-7 mb-3">
                          <div className="card border-0 shadow p-3 small">
                            <p className="text-center fw-semibold">
                              How would you like to pay?
                            </p>
                            <div
                              className="p-3 border-0 rounded  d-flex align-items-center justify-content-between"
                              style={{ backgroundColor: "#f2f3ff" }}
                            >
                              <div className="d-flex align-items-center">
                                <img
                                  src="/images/default.png"
                                  alt="Skillorea Wallet"
                                  style={{
                                    width: "30px",
                                    height: "40px",
                                    marginRight: "10px",
                                  }}
                                />
                                <span style={{ fontWeight: "500" }}>
                                  Skillorea Wallet
                                </span>
                              </div>
                              <Form.Check
                                type="radio"
                                name="wallet"
                                onChange={() => setIsWalletSelected(true)}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-5 mb-3">
                          <div className="card p-3 shadow border-0">
                            <p className="text-center fw-semibold">
                              Booking Summary
                            </p>
                            <div className="d-flex justify-content-center align-items-center">
                              <div className="container">
                                <div className="row justify-content-center">
                                  <div className="col-lg-12">
                                    <div className="row g-3">
                                      <div className="col-5 fw-semibold text-muted">
                                        No. of Days
                                      </div>
                                      <div className="col-1">:</div>
                                      <div className="col-6">{tempres.no_of_days}</div>

                                      <div className="col-5 fw-semibold text-muted">
                                        No. of Hours
                                      </div>
                                      <div className="col-1">:</div>
                                      <div className="col-6">{tempres.no_of_hours} hr</div>

                                      <div className="col-5 fw-semibold text-muted">
                                        Credit Points
                                      </div>
                                      <div className="col-1">:</div>
                                      <div className="col-6">{tempres.credit_points}</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <button
                              className="btn btn-custom w-100 mt-4"
                              onClick={confirmModal}
                              disabled={!isWalletSelected}
                            >
                              Book Now
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Popup */}
      {showPopup && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{ maxWidth: "700px" }}
          >
            <div className="modal-content">
              <div className="modal-header d-flex flex-column align-items-center">
                <img
                  alt="logo"
                  src="/images/logo/new_logo.png"
                  className="mt-3 mb-2 logo"
                  style={{ display: "block", margin: "0 auto" }}
                />
                <h2 className="modal-title" style={{ color: "blue" }}>
                  <span>{t("wellness_sports.confirmyourbooking")}</span>
                </h2>
              </div>
              <div className="modal-body">
                <div className="d-flex justify-content-between">
                  <div className="text-start">
                    <div className="row">
                      <div className="col-8">
                        <p className="fw-semibold m-0">
                          <span>
                            {t("wellness_sports.please_review_yourbooking")}
                          </span>
                          <br /> <br />
                          <span>{detailedAcademyView?.academy_name}</span>{" "}
                          <p className="fw-semibold m-0">
                            {detailedAcademyView?.address}
                          </p>
                        </p>
                      </div>
                      <div className="col">
                        <div
                          className="border-0 rounded p-3 text-center"
                          style={{
                            backgroundColor: "#F8F8F8",
                            fontSize: "1.2rem",
                            fontWeight: "bold",
                            color: "#2E3192",
                            minWidth: "120px",
                          }}
                        >
                          {day} <br />
                          <span
                            className="small"
                            style={{ fontSize: "15px", color: "#555" }}
                          >
                            {monthName} {year}
                          </span>
                          <br />
                          <span
                            className="small"
                            style={{ fontSize: "15px", color: "#333" }}
                          >
                            {bookingDetails?.slot_time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  onClick={handleBook}
                  type="button"
                  className="btn btn-custom px-1 rounded-2"
                  disabled={bookLoading}
                >
                  {bookLoading
                    ? t("wellness_sports.pleaseWait")
                    : t("wellness_sports.confirm")}
                </button>
                <button
                  onClick={handleCancel}
                  type="button"
                  className="btn btn-secondary rounded-2"
                >
                  {t("wellness_sports.cancel")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Confirmation Popup */}
      {showConfirmPopup && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <div className="modal-header d-flex flex-column align-items-center border-0">
                <img
                  alt="logo"
                  src="/images/logo/new_logo.png"
                  className="mt-3"
                  style={{ width: "150px" }}
                />
                <h2
                  className="modal-title fw-bold mt-2"
                  style={{ color: "#2E3192" }}
                >
                  {t("wellness_sports.confirmyourbooking")}
                </h2>
              </div>

              <div className="modal-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-start">
                    <p className="fw-semibold m-0">
                      {t("wellness_sports.confirmwaiting")}
                    </p>
                    <br />
                    <span className="fw-semibold m-0">
                      {detailedAcademyView?.academy_name}
                    </span>
                    <p className="fw-semibold m-0">
                      {detailedAcademyView?.address}
                    </p>
                  </div>

                  <div
                    className="border rounded p-3 text-center"
                    style={{
                      backgroundColor: "#F8F8F8",
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      color: "#2E3192",
                      minWidth: "120px",
                    }}
                  >
                    {day} <br />
                    <span style={{ fontSize: "1rem", color: "#555" }}>
                      {monthName} {year}
                    </span>
                    <br />
                    <span style={{ fontSize: "1rem", color: "#333" }}>
                      {bookingDetails?.slot_time}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing_Wellness;