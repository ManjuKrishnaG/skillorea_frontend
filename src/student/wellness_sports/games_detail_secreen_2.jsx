import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  read_category_detail,
  setDetailedView,
} from "../../redux/super_admin/wellnessSlice.js";
import { useAuth } from "../../hooks/AuthContext.jsx";
import { FaSpinner } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Games_Detail_Second_Page = () => {
  const { t } = useTranslation();
  const { translations } = useSelector((state) => state.language);
  const [isToggled, setIsToggled] = React.useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const [academyId, setAcademyId] = useState(null);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
  const navigate = useNavigate();
  const vendor_id = location.state?.vendor_id || "";
  const [shopOpen, setShopOpen] = useState(false);
  const category_id = location.state?.category_id || "";
  const subcategory_id = location.state?.subcategory_id || "";
  const academic_id = location.state?.academy_id || "";
  const locality_id = location.state?.locality_id || "";
  const id = location.state?.id;
  const { loading, detailedView } = useSelector((state) => state.wellness);
  const [detailedAcademyView, setDetailedAcademyView] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [availableDays, setAvailableDays] = useState([]);
  const [laoding, setLoading] = useState(true);
  const { user } = useAuth();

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

  const fetchDetailView = async () => {
    if (!vendor_id || !category_id) return;
    try {
      const formData = new FormData();
      formData.append("vendor_id", vendor_id);
      formData.append("category_id", category_id);
      formData.append("subcategory_id", subcategory_id);
      formData.append("academy_id", academic_id);
      const response = await dispatch(read_category_detail(formData));
      console.log("response", response.payload?.data);
      if (response.payload?.data?.shop_time === true) {
        setShopOpen(true);
      }
      dispatch(setDetailedView(response.payload.data));
      setAcademyId(response.payload?.data?.academy_id);
      console.log("academy details ", response.payload?.data);
      setDetailedAcademyView(response.payload.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDetailView();
  }, [vendor_id, category_id, dispatch, user]);
  console.log("detailedAcademyView", detailedAcademyView);

  useEffect(() => {
    if (detailedAcademyView?.available_days) {
      setAvailableDays([...detailedAcademyView.available_days]);
    }
  }, [detailedAcademyView]);

  const DefaultDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-4">
            {/* <a href="/tuition/self-learning" className="small text-dark text-decoration-none">
                            <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                        </a> */}

            <div className="mt-4">
              {/* <strong style={{ color: '#170645', fontSize: '24px' }}>Indoor Games</strong> */}
              <div
                onClick={() => window.history.back()}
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
                </span>{" "}
              </div>
            </div>
            {loading ? (
              <FaSpinner className="animate-spin mx-2" />
            ) : detailedAcademyView === undefined ? (
              "The academy has been removed"
            ) : (
              detailedAcademyView && (
                <>
                  <div className="row g-3 mt-3">
                    <div className="col-6">
                      <div className="row">
                        <div class="col-md-3 col-4">
                          {detailedAcademyView?.academy_sub_images &&
                            detailedAcademyView?.academy_sub_images.map(
                              (item, index) => (
                                <div
                                  key={index}
                                  onClick={() => {
                                    setActiveIndex(index);
                                  }}
                                  class="nav flex-column nav-pills me-3 rounded-3"
                                  id="v-pills-tab"
                                  role="tablist"
                                  aria-orientation="vertical"
                                >
                                  <div
                                    class={`${
                                      index === activeIndex ? "active" : ""
                                    } nav-link mb-1 p-1`}
                                    id="v-pills-home-tab"
                                    data-bs-toggle="pill"
                                    data-bs-target="#v-pills-home"
                                    type="button"
                                    role="tab"
                                    aria-controls="v-pills-home"
                                    aria-selected="true"
                                  >
                                    <img
                                      src={item}
                                      class="img-fluid w-100 h-auto rounded-3"
                                      alt="Thumbnail 1"
                                    />
                                  </div>
                                </div>
                              )
                            )}
                        </div>
                        <div class="col-md-9 col-8">
                          <div class="tab-content" id="v-pills-tabContent">
                            <div
                              class="tab-pane fade show active"
                              id="v-pills-home"
                              role="tabpanel"
                              aria-labelledby="v-pills-home-tab"
                              tabindex="0"
                            >
                              <img
                                src={
                                  detailedAcademyView?.academy_sub_images[
                                    activeIndex
                                  ]
                                }
                                class="img-fluid w-100 rounded-3"
                                alt="Main Image 1"
                                style={{ height: "250px" }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div class="px-3">
                        <p class="fw-semibold fs-5">
                          <span
                            data-translate
                            data-original={
                              detailedAcademyView?.academy_name_original
                            }
                          >
                            {detailedAcademyView?.academy_name}
                          </span>
                        </p>
                        <div class="d-flex align-items-center">
                          {/* <div class="rating">
                                                    <i class="fas fa-star" style={{ color: '#FFC633' }}></i>
                                                    <i class="fas fa-star" style={{ color: '#FFC633' }}></i>
                                                    <i class="fas fa-star" style={{ color: '#FFC633' }}></i>
                                                    <i class="fas fa-star" style={{ color: '#FFC633' }}></i>
                                                    <i class="fas fa-star-half-alt" style={{ color: '#FFC633' }}></i>
                                                </div> */}
                          {/* <span class="ms-2 text-muted">4.5/5</span> */}
                        </div>
                        {/* <div class="d-flex align-items-center mt-3"> */}
                        {/* <h4 class="fw-bold mb-0 small">Rs.1000.00</h4> */}
                        {/* <span class="ms-2 text-danger rounded-4 small px-1 py-0 ">-40%</span> */}
                        {/* </div> */}
                        <div class="d-flex align-items-center">
                          <i class="far fa-clock me-3"></i>
                          <span className="small">
                            <span>{t("wellness_sports.today")}</span> :{" "}
                            {detailedAcademyView.open_time}
                          </span>
                          <span
                            className="ms-5 fw-semibold"
                            style={{
                              backgroundColor: detailedAcademyView?.shop_time
                                ? "#E6F9E6"
                                : "#FDE6E6",
                              color: detailedAcademyView?.shop_time
                                ? "#0B6623"
                                : "#B22222",
                              border: detailedAcademyView?.shop_time
                                ? "1px solid #0B6623"
                                : "1px solid #B22222",
                              padding: "4px 12px",
                              borderRadius: "20px",
                              fontSize: "13px",
                              display: "inline-block",
                              minWidth: "70px",
                              textAlign: "center",
                            }}
                          >
                            {detailedAcademyView?.shop_time
                              ? t("wellness_sports.open")
                              : "Closed"}
                          </span>
                        </div>
                        <div class="d-flex align-items-center mt-3">
                          <i class="fas fa-map-marker-alt me-3"></i>
                          <span class="text-decoration-none text-dark small">
                            <span
                              data-translate
                              data-original={
                                detailedAcademyView?.address_original
                              }
                            >
                              {detailedAcademyView?.address}
                            </span>
                            <br />
                            <span
                              data-translate
                              data-original={
                                detailedAcademyView?.locality_name_original
                              }
                            >
                              {detailedAcademyView?.locality_name} -{" "}
                              {detailedAcademyView.pincode || null}
                            </span>
                          </span>
                        </div>
                        <button
                          disabled={detailedAcademyView.available_slots === 0}
                          onClick={() => {
                            navigate(`/wellness_sports/game/detail/book_now`, {
                              state: {
                                detailedAcademyView: detailedAcademyView,
                                vendor_id: vendor_id,
                                academy_id: academyId,
                                category_id: category_id,
                                locality_id: locality_id,
                                subcategory_id: subcategory_id,
                              },
                            });
                          }}
                          className="btn mt-4 btn-custom px-5 py-2"
                        >
                          {detailedAcademyView.available_slots > 0 ? (
                            <span>
                              {t("wellness_sports.check_your_availability")}
                            </span>
                          ) : (
                            <span>No Slots Available</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div class="mb-3">
                      <p class="fw-semibold small">
                        <span>{t("wellness_sports.description")}</span>
                      </p>
                      <p class="text-muted small">
                        <span
                          data-translate
                          data-original={
                            detailedAcademyView?.description_original
                          }
                        >
                          {detailedAcademyView?.description}
                        </span>
                      </p>
                    </div>

                    <div class="mb-3">
                      <p class="fw-semibold small">
                        <span>{t("wellness_sports.amenities")}</span>
                      </p>
                      <div class="d-flex flex-wrap gap-2">
                        {detailedAcademyView?.amenities?.map((item, index) => (
                          <span
                            key={index}
                            className="badge-custom"
                            data-translate
                            data-original={
                              detailedAcademyView?.amenities_original?.[
                                index
                              ] || ""
                            }
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div class="mb-2">
                      <p class="fw-semibold mt-3 small">
                        <span>{t("wellness_sports.dayandtime")}</span>
                      </p>
                      <p class="mb-2 text-muted small fw-semibold">
                        <span>{t("wellness_sports.timing")}</span> :{" "}
                        {detailedAcademyView.open_time}
                      </p>
                      <div class="d-flex flex-wrap gap-2 mt-3">
                        {DefaultDays.map((item) => (
                          <button
                            class={`btn ${
                              availableDays?.includes(item)
                                ? "day-btn"
                                : "day-btn-light"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      {/* <button 
  disabled={  detailedAcademyView.available_slots === 0} 
  onClick={() => {
    navigate(`/wellness_sports/game/detail/book_now/`, { 
      state: { 
        detailedAcademyView: detailedAcademyView, 
        vendor_id: vendor_id, 
        academy_id: academyId, 
        category_id: category_id, 
        locality_id: locality_id, 
        subcategory_id: subcategory_id
      }
    })
  }} 
  className="btn mt-4 btn-custom px-5 fs-6 py-2"
>
  { detailedAcademyView.available_slots > 0 ? 
    <span>{t('wellness_sports.check_your_availability')}</span> : 
      <span>No Slots Available</span>
  }
</button> */}
                    </div>
                  </div>
                </>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games_Detail_Second_Page;
