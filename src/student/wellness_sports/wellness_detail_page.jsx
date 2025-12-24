import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Get_by_location,
  setSportsDetails,
  wellness_detail_list_data,
} from "../../redux/super_admin/wellnessSlice.js";
import { ImageOff } from "lucide-react";
import { city_list } from "../../api_services/apiService.js";
import { wellness_get_area } from "../../api_services/super_admin/apiService.js";
import Select from "react-select";
import { FaSpinner } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const ImageWrapper = ({ imageUrl, altText }) => {
  const [imageError, setImageError] = useState(false);
  const handleImageError = () => setImageError(true);

  if (imageError || !imageUrl) {
    return (
      <div
        className="img-wrapper d-flex align-items-center justify-content-center bg-light"
        style={{ width: "100%", height: "200px", borderRadius: "12px" }}
      >
        <div className="text-center">
          <ImageOff className="text-muted" size={48} />
          <p className="text-muted mt-2">No Image Available</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="img-wrapper position-relative rounded-3"
      style={{ width: "100%", paddingTop: "75%", overflow: "hidden" }}
    >
      <img
        src={imageUrl}
        alt={altText}
        className="position-absolute top-0 start-0 w-100 h-100 object-cover"
        style={{ objectFit: "cover" }}
        onError={handleImageError}
      />
    </div>
  );
};

const Wellness_Detail_Page = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const category_id = location.state?.category_id || null;

  const [wellnessDetaildata, setWellnessDetaildata] = useState([]);
  const [error, setError] = useState(false);
  const [gamesLoading, setGamesLoading] = useState(true);

  const [locationModal, setLocationModal] = useState(false);
  const [cities, setCities] = useState([]);
  const [city, setCity] = useState(null);
  const [cityName, setCityName] = useState("");
  const [area, setArea] = useState([]);
  const [currentArea, setCurrentArea] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);

  const { sportsDetails } = useSelector((state) => state.wellness);

  // Fetch subcategories
  useEffect(() => {
    const fetchSubcategories = async () => {
      if (!category_id) return;
      try {
        const formData = new FormData();
        formData.append("category_id", category_id);
        const response = await dispatch(
          wellness_detail_list_data(formData)
        ).unwrap();
        if (response.statusCode === 201) {
          setWellnessDetaildata(response.category || []);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setGamesLoading(false);
      }
    };
    fetchSubcategories();
  }, [category_id, dispatch]);

  // Fetch cities
  useEffect(() => {
    const fetchCities = async () => {
      const formData = new FormData();
      formData.append("state_id", "35");
      const response = await city_list(formData);
      setCities(response.data || []);
    };
    fetchCities();
  }, []);

  // Fetch areas for selected city
  useEffect(() => {
    const fetchAreas = async () => {
      if (!city) return;
      const formData = new FormData();
      formData.append("city_id", city);
      formData.append("category_id", category_id);
      const response = await wellness_get_area(formData);
      setArea(response.data || []);
    };
    fetchAreas();
  }, [city, category_id]);

  const handleSubcategoryClick = (subcategory_id) => {
    setSelectedSubcategory(subcategory_id); // ✅ store clicked subcategory
    setCurrentArea(null); // reset area selection each time
    setLocationModal(true); // open modal
  };

  const handleSubmit = async () => {
    if (!currentArea) {
      alert("Please select your area");
      return;
    }
    if (!selectedSubcategory) {
      alert("Please select a subcategory");
      return;
    }

    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("category_id", category_id);
      formData.append("subcategory_id", selectedSubcategory);
      formData.append("location_id", currentArea);

      const response = await dispatch(Get_by_location(formData)).unwrap();
      const data = response.data || [];

      console.log(data, "data for empty game academy");


      if (!data.length) {
        // ✅ Navigate to noresult page with location_id (currentArea)
        navigate("/noresult", {
          state: {
            selectedCity: city,
            selectedArea: currentArea, // This is the location_id
            location_id: currentArea, // Explicitly pass location_id
            category_id: category_id,
            subcategory_id: selectedSubcategory,
            cityName: cityName,
            areaName:
              area.find((a) => a._id === currentArea)?.locality_name || "",
          },
        });
      } else {

        dispatch(setSportsDetails(data));
        navigate(`/wellness_sports/game`, {
          state: {
            sportsDetails: data,
            category_id,
            locality_id: currentArea,
            subcategory_id: selectedSubcategory,
            academy_id: data[0]?.academy_id || null,
          },
        });
      }
    } catch (err) {


      navigate("/no-result", {
        state: {
          message: "Something went wrong. Please try again later.",
          category_id: category_id,
          subcategory_id: selectedSubcategory,
          location_id: currentArea,
          selectedArea: currentArea,
          selectedCity: city,
        },
      });
    } finally {
      setIsLoading(false);
      setLocationModal(false);
    }
  };

  const handleClose = () => {
    setCity(null);
    setCurrentArea(null);
    setLocationModal(false);
  };

  const customSelectStyles = {
    control: (base) => ({ ...base, minHeight: "38px" }),
    menu: (base) => ({ ...base, zIndex: 9999 }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  return (
    <div className="dashboard">
      <Navbar />
      <div id="wrapper">
        <Sidebar />
        <div id="page-content-wrapper" className="container-fluid mt-4">
          {error ? (
            <div className="text-center text-danger mt-5">
              Failed to load wellness details.
            </div>
          ) : gamesLoading ? (
            <FaSpinner className="animate-spin mx-2" />
          ) : wellnessDetaildata.length === 0 ? (
            <div className="text-center text-muted p-3">No Games Found</div>
          ) : (
            <>
              {/* --- Top Section: Find Your Location + Back Button --- */}
              <div className="d-flex justify-content-between align-items-center mt-4 mb-3 flex-wrap">
                {/* Location Input */}
                <div className="input-group w-25 mb-2 mb-md-0">
                  <input
                    type="search"
                    className="form-control py-1"
                    style={{ fontSize: "13px" }}
                    placeholder={t("wellness_sports.search_location")}
                    value={
                      currentArea
                        ? (area?.find((a) => a._id === currentArea)
                          ?.locality_name || "") +
                        (cityName ? ", " + cityName : "")
                        : ""
                    }
                    onClick={() => setLocationModal(true)}
                    readOnly
                  />
                  <button
                    className="btn border"
                    type="button"
                    style={{ zIndex: "0" }}
                    onClick={() => setLocationModal(true)}
                  >
                    <img
                      src="\images\Vector.png"
                      alt=""
                      style={{ width: "18px" }}
                    />
                  </button>
                </div>

                {/* Back Button */}
                <a
                  href="/wellness_sports"
                  className="text-decoration-none fw-semibold d-flex align-items-center"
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
                </a>
              </div>

              <div className="row g-3">
                {wellnessDetaildata.map((item, idx) => (
                  <div
                    key={idx}
                    className="col-12 col-sm-6 col-md-3"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSubcategoryClick(item.subcategory_id)}
                  >
                    <ImageWrapper
                      imageUrl={item.subcategory_image}
                      altText={item.subcategory_name}
                    />
                    <p className="text-center mt-2 fw-semibold">
                      {item.subcategory_name}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Modal - Old Design */}
          {locationModal && (
            <div
              className="modal fade show d-block"
              tabIndex="-1"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            >
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div
                  className="modal-content"
                  style={{
                    backgroundColor: "rgba(1,10,67, 0.95)",
                    backgroundImage:
                      "linear-gradient(180deg, rgba(1,10,67,0.95) 49%, rgba(37, 49, 211, 0.95) 91%)",
                  }}
                >
                  <div className="modal-header border-0">
                    <h5
                      className="modal-title w-100 text-center text-white"
                      id="modalTitle"
                    >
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
                      <Select
                        className="w-100"
                        styles={customSelectStyles}
                        placeholder={t("wellness_sports.select_city")}
                        value={cities
                          .map((c) => ({ label: c.name, value: c._id }))
                          .find((o) => o.value === city)}
                        onChange={(selected) => {
                          setCity(selected?.value || "");
                          setCityName(selected?.label || "");
                        }}
                        options={cities.map((c) => ({
                          label: c.name,
                          value: c._id,
                        }))}
                      />
                      <Select
                        className="w-100"
                        styles={customSelectStyles}
                        placeholder={t("wellness_sports.select_area")}
                        isDisabled={!city}
                        value={area
                          .map((a) => ({
                            label: a.locality_name,
                            value: a._id,
                          }))
                          .find((o) => o.value === currentArea)}
                        onChange={(selected) =>
                          setCurrentArea(selected?.value || "")
                        }
                        options={area.map((a) => ({
                          label: a.locality_name,
                          value: a._id,
                        }))}
                      />
                    </div>
                    <div className="text-center mt-4">
                      <button
                        disabled={isLoading || !city || !currentArea}
                        onClick={handleSubmit}
                        className="btn btn-custom px-4 py-2 rounded-3"
                      >
                        {isLoading
                          ? t("wellness_sports.submitting")
                          : t("wellness_sports.submit")}
                      </button>
                      <button
                        onClick={handleClose}
                        aria-label="Close"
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
  );
};

export default Wellness_Detail_Page;
