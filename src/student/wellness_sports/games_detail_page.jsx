import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const Games_Detail_Page = () => {
  const { translations } = useSelector((state) => state.language);
  const navigate = useNavigate();
  const location = useLocation();
  const sportsDetails = location.state?.sportsDetails || [];
  const locality_id = location.state?.locality_id;
  const subcategory_id = location.state?.subcategory_id;
  const category_id = location.state?.category_id;
  const academy_id = location.state?.academy_id;
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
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
                onClick={() => {
                  navigate(`/wellness_sports_category`, {
                    state: {
                      category_id: category_id,
                      subcategory_id: subcategory_id,
                      academy_id: academy_id,
                    },
                  });
                }}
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
            <div></div>
            <div className="row g-3 mt-3">
              {sportsDetails && sportsDetails.length > 0 ? (
                sportsDetails.map((item, index) => (
                  <div
                    key={index}
                    className="col-12 col-sm-6 col-md-4"
                    onClick={() => {
                      navigate("/wellness_sports/game/detail", {
                        state: {
                          vendor_id: item.vendor_id,
                          category_id: category_id,
                          locality_id: locality_id,
                          subcategory_id: subcategory_id,
                          academy_id: item.academy_id,
                        },
                      });
                    }}
                  >
                    <div className="main_div" style={{ position: "relative" }}>
                      <img
                        src={item.academy_image}
                        alt="Cinque Terre"
                        className="img-fluid img_hover"
                        style={{
                          cursor: "pointer",
                          borderRadius: "8px",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />

                      {/* <div
                        className="fw-semibold text-dark"
                        style={{
                          position: "absolute",
                          top: "6px",
                          left: "10px",
                          backgroundColor:
                            item.slot_count > 0
                              ? "rgb(255 243 185)"
                              : "#FFEADB", // soft light tone
                          color: "#000",
                          padding: "6px 14px",
                          fontSize: "12px",
                          fontWeight: 600,
                          borderRadius: "20px",
                          minWidth: "70px",
                          textAlign: "center",
                          border: `2px solid ${
                            item.slot_count > 0 ? "#E6B800" : "#fea047ff"
                          }`, // elegant dark yellow / orange border
                          boxShadow: "0 2px 6px rgba(0,0,0,0.15)", // softer shadow for premium look
                          zIndex: 1,
                          letterSpacing: "0.3px", // subtle spacing
                        }}
                      >
                        {item.slot_count > 0
                          ? `${item.slot_count} Slots`
                          : "No Slots"}
                      </div> */}

                      <div
                        className="fw-semibold text-dark"
                        style={{
                          position: "absolute",
                          top: "0px",
                          right: "0px",
                          backgroundColor:
                            item.slot_count > 0 ? "#FFD700" : "#FFA500",
                          color: "#000",
                          padding: "10px 10px",
                          fontSize: "12px",
                          borderRadius: "0 8px 0px 8px",
                          minWidth: "60px",
                          textAlign: "center",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          zIndex: 1,
                        }}
                      >
                        {item.slot_count > 0
                          ? `${item.slot_count} Slots`
                          : "No Slots"}
                      </div>
                    </div>

                    <div className="d-flex justify-content-start align-items-center">
                      <p className="text-uppercase text-dark fw-semibold small mb-1 mt-2">
                        <span
                          data-translate
                          data-original={item.academy_nameOriginal}
                        >
                          {item.academy_name}
                        </span>
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <>No academies found, Try other location.</>
              )}
            </div>

            {/* <div className="row g-3 mt-3">
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/1.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/2.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/3.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/4.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/5.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>
                            <div className="col-3">
                                <a href={`/wellness_sports/game/detail/${id}`} className="text-decoration-none">
                                    <div className="main_div">
                                        <img src="/assets/images/wellness/6.png" alt="Cinque Terre" className="img-fluid img_hover" />
                                        <div class="topright fw-semibold text-dark"><i class="fa-solid fa-less-than" style={{fontSize:'8px',}}></i> 1 KMS</div>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <p>
                                            <p className="text-uppercase text-dark fw-semibold small mb-1 mt-3">Carrom</p>
                                            <p className="text-muted small">saravanampatti</p>
                                        </p>
                                        <p className="fw-bold text-dark">Rs.1000.00</p>

                                    </div>
                                </a>
                            </div>

                        </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games_Detail_Page;
