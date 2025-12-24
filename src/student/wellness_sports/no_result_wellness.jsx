import React, { useState, useEffect } from "react";
import Select from "react-select";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import NoResultImage from "../../assets/images/no_result_wellness.png";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import { Link, useLocation } from "react-router-dom";
import "../../styles/dashboard.css";
import { area_list } from "../../api_services/apiService.js";
import { wellness_get_near_by_area } from "../../api_services/super_admin/apiService.js";
import { useDispatch, useSelector } from "react-redux";
import {
  Get_by_location,
  setSportsDetails,
} from "../../redux/super_admin/wellnessSlice.js";

const WellnessNoResult = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [locationModal, setLocationModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isToggled, setIsToggled] = React.useState(false);
  const [selectedNearByArea, setSelectedNearByArea] = useState(null);
  const location = useLocation();
  const dispatch = useDispatch();
  const { sportsDetails } = useSelector((state) => state.wellness);

  const {
    category_id,
    subcategory_id,
    location_id,
    cityName,
    areaName,
    pinCode,
    longitude,
    latitude,
  } = location.state || {};

  const [cityAndLocality, setCitiesAndLocality] = useState({
    city_name: cityName || "",
    locality_name: areaName || "",
    pincode: pinCode || "",
  });

  const [nearByLocalities, setNearByLocalities] = useState({
    nearBylocalitiesData: [],
  });

  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const handleClose = () => {
    setLocationModal(false);
    // navigate("/wellness_sports_category");
  };

  const handleSubmit = async () => {
    if (!selectedNearByArea) {
      alert("Please select a nearby area");
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        category_id,
        subcategory_id,
        location_id: selectedNearByArea,
      };

      // Simulate API call - replace with your actual API call
      const response = await dispatch(Get_by_location(payload)).unwrap();
      const data = response.data || [];

      if (data && data.length > 0) {
        dispatch(setSportsDetails(data));
        navigate(`/wellness_sports/game`, {
          state: {
            sportsDetails: data,
            category_id,
            locality_id: selectedNearByArea || null,
            subcategory_id: data[0]?.subcategory_id || null,
            academy_id: data[0]?.academy_id || null,
          },
        });
        // If there are results, navigate to wellness_sports/game
      } else {
        navigate("/wellness_sports/game");
      }
    } catch (error) {
      navigate("/wellness_sports/game");
    } finally {
      setIsLoading(false);
      setLocationModal(false);
    }
  };

  useEffect(() => {
    const fetchCityAndLocality = async () => {
      if (!location_id) return;
      try {
        const response = await area_list({ locality_id: location_id });

        if (response.statusCode === 200 && response.data) {
          setCitiesAndLocality({
            city_name: response.data.city_name,
            locality_name: response.data.locality_name,
            pincode: response.data.pincode,
          });
        }
      } catch (error) {
        console.error("Error fetching city/locality:", error);
      }
    };

    fetchCityAndLocality();
  }, [location_id]);

  useEffect(() => {
    const fetchNearByLocality = async () => {
      try {
        // Build payload dynamically
        const payload = {
          category_id,
          subcategory_id,
        };

        // ✅ Add only if available
        if (latitude) payload.latitude = latitude;
        if (longitude) payload.longitude = longitude;

        // ✅ Add address only if you have valid city/locality/pincode
        const { city_name, locality_name, pincode } = cityAndLocality || {};
        if (city_name || locality_name || pincode) {
          payload.address = `Tamilnadu,${city_name || ""},${
            locality_name || ""
          },${pincode || ""}`;
        }

        const response = await wellness_get_near_by_area(payload);

        if (response.statusCode === 201 && response.data) {
          setNearByLocalities({
            nearBylocalitiesData: response.data || [],
          });
        }
      } catch (error) {
        console.error("Error fetching nearby localities:", error);
      }
    };

    fetchNearByLocality();
  }, [
    category_id,
    subcategory_id,
    location_id,
    latitude,
    longitude,
    cityAndLocality,
  ]);

  const handleAreaChange = (event) => {
    setSelectedNearByArea(event.target.value);
  };

  const custom_react_select_Styles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: "#fff",
      borderColor: state.isFocused ? "#86b7fe" : "#ced4da",
      boxShadow: state.isFocused ? "0 0 0 0.2rem rgba(13,110,253,.25)" : "none",
      borderRadius: "0.375rem",
      minHeight: "38px",
      "&:hover": { borderColor: "#86b7fe" },
    }),
    menu: (base) => ({ ...base, zIndex: 9999 }),
  };

  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid mt-4">
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "70vh" }}
              >
                <div className="text-center">
                  <img src={NoResultImage} alt="" />
                  <h6 className="mt-3 fw-semibold">
                    There is no academy available
                  </h6>
                  <p className="mb-1">
                    <small>Kindly change your location and try again</small>
                  </p>
                  <div className="d-flex mt-4">
                    <button
                      to="#"
                      style={{
                        // padding: "10px 20px",
                        backgroundColor: "white",
                        color: "#111",
                        border: "1px solid #070759",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                      className="fw-semibold small px-4"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocationModal(true);
                      }}
                    >
                      Find Near By
                    </button>
                    <button
                      to="#"
                      className="btn btn-custom fw-semibold small ms-3 px-5 rounded-2"
                      onClick={(e) => {
                        e.preventDefault();
                        setLocationModal(true);
                      }}
                    >
                      Update
                    </button>
                  </div>
                </div>
              </div>

              {/* ✅ Location Select Modal */}
              {locationModal && (
                <div
                  className="modal fade show d-block"
                  tabIndex="-1"
                  role="dialog"
                  style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                  onClick={(e) => {
                    // Close modal when clicking outside the content
                    if (e.target === e.currentTarget) {
                      setLocationModal(false);
                    }
                  }}
                >
                  <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div
                      className="modal-content"
                      style={{
                        backgroundColor: "rgba(1,10,67, 0.95)",
                        backgroundImage:
                          "linear-gradient(180deg, rgba(1,10,67,0.95) 49%, rgba(37,49,211,0.95) 91%)",
                      }}
                    >
                      <div className="modal-header border-0">
                        <h5 className="modal-title w-100 text-center text-white">
                          {t("wellness_sports.select_location")}
                        </h5>
                      </div>

                      <div className="modal-body">
                        <div className="d-flex justify-content-center gap-3">
                          <select
                            className="form-select"
                            disabled
                            value="Tamil Nadu"
                          >
                            <option>Tamil Nadu</option>
                          </select>

                          <select
                            className="form-select"
                            disabled
                            value={cityAndLocality.city_name}
                          >
                            <option>{cityAndLocality.city_name}</option>
                          </select>

                          <select
                            className="form-select"
                            value={selectedNearByArea || ""}
                            onChange={handleAreaChange}
                          >
                            <option value="">Select Nearby Area</option>
                            {nearByLocalities.nearBylocalitiesData.map(
                              (locality) => (
                                <option key={locality._id} value={locality._id}>
                                  {locality.locality_name}
                                </option>
                              )
                            )}
                          </select>
                        </div>

                        <div className="text-center mt-4">
                          <button
                            disabled={isLoading || !selectedNearByArea}
                            onClick={handleSubmit}
                            className="btn btn-custom px-4 py-2 rounded-3"
                          >
                            {isLoading
                              ? t("wellness_sports.submitting")
                              : t("wellness_sports.submit")}
                          </button>
                          <button
                            onClick={handleClose}
                            className="btn btn-custom px-4 py-2 mx-3 rounded-3"
                          >
                            {t("wellness_sports.cancel")}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <style>
          {`
          select.form-select {
            font-size: 14px;
            font-weight: 500;
            color:hsl(0, 0%, 50%);
          }
          .css-1jqq78o-placeholder,
          .css-19bb58m{
            font-size: 14px;
            font-weight: 500;
          }
          `}
        </style>
      </div>
    </>
  );
};

export default WellnessNoResult;
