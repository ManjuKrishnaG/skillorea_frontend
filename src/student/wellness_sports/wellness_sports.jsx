import React, { useEffect, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { wellness_get_categories } from "../../redux/super_admin/wellnessSlice.js";
import { Link, useNavigate } from "react-router-dom";
import { show_credit_point } from "../../api_services/apiService.js";
import ContentLoader from "../../components/Loader/ContentLoader.jsx";
import { useAuth } from "../../hooks/AuthContext.jsx";

const Wellness_Sports = () => {
  const {user}=useAuth();
    const { translations } = useSelector((state) => state.language);
    const [categories, setCategories] = useState(null)
    const [isToggled, setIsToggled] = useState(false);
    const [freeCredit, setFreeCredit] = useState(null)
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    useEffect(() => {
        setLoading(true)
        const getCategories = async () => {
            const response = await dispatch(wellness_get_categories())
            if (wellness_get_categories.fulfilled.match(response)) {
                setCategories(response.payload?.data)
            }
            setLoading(false)
        }
        getCategories();
    }, [dispatch,user])

    useEffect(() => {
        const fetchFreeCredit = async () => {
            const response = await show_credit_point()
            setFreeCredit(response.data?.creditPoints)
        }

        fetchFreeCredit()
    }, [])

    useEffect(() => {
        if (translations && translations.length > 0) {
            setTimeout(() => {
                document.querySelectorAll("[data-translate]").forEach((element) => {
                    const originalText = element.dataset.original || element.innerText.trim();

                    // Find the matching translation
                    const translationEntry = translations.find(
                        (t) => t.original.trim().toLowerCase() === originalText.toLowerCase()
                    );

                    // Store the original text to avoid overwriting it permanently
                    if (!element.dataset.original) {
                        element.dataset.original = originalText;
                    }

                    // Apply translated text (only update displayed text)
                    if (translationEntry) {
                        element.innerText = translationEntry.translated;
                    }
                });
            }, 50);
        }
    }, [translations]);


    return (
        <>

            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid mt-4">
                            {/* <a href="/tuition/self-learning" className="small text-dark text-decoration-none">
                            <i className="fa-solid fa-arrow-left me-2 small"></i>Back
                        </a> */}
                            <div className="d-flex justify-content-end align-items-center">
                                <Link to="/wellness_sports/history" className="btn text-white border-0 px-3 py-2" style={{
                                    fontSize: '14px',
                                    background: 'rgb(216,81,1)',
                                    background: 'linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)'
                                }}><i class="fa-regular fa-clock me-1"></i>
                                    <span data-translate data-original="History">
                                        History
                                    </span>
                                </Link>
                                
                                <a className="btn text-white border-0 px-3 ms-2 py-2" style={{
                                    fontSize: '14px',
                                    cursor: 'default',
                                    background: 'linear-gradient(180deg, rgba(70,2,255,1) 35%, rgba(117,66,255,1) 100%)'
                                }}>
                                    <span className="bg-warning p-1 rounded-5 me-1">
                                        <i className="fa-solid fa-star" style={{ color: 'rgba(70,2,255,1)' }}></i>
                                    </span>
                                    <span data-translate data-original="Active Rewards">Active Rewards</span>
                                    :<span className="fw-semibold">{freeCredit}</span>
                                </a>


                            </div>
                            <div className="mt-4 text-center">
                                <strong style={{ color: '#170645', fontSize: '24px' }}>
                                    <span data-translate data-original="Wellness & Sports">Wellness & Sports</span>
                                </strong>
                            </div>

                            <div className="row g-3 mt-5">

                                {categories?.length > 0 ? (
                                    categories.map((category, index) => (
                                        <div
                                            key={category._id || index}
                                            className="col-xl-4 col-lg-6 col-md-6"
                                            style={{ marginTop: "70px" }}
                                        >

                                            <div

                                                onClick={() => navigate(`/wellness_sports_category`, { state: { category_id: category._id } })}
                                                className="text-decoration-none"
                                            >
                                                <div className="custom-card-1">
                                                    <div className="image-container-1">
                                                        <img src={category.category_image} alt={category.category_name || "Category"} />
                                                    </div>
                                                    <div className="text-container" data-translate data-original={category.category_name_original}>
                                                        {category.category_name}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <>
                                        {loading ? <ContentLoader /> : "No Conted Provided"}
                                    </>
                                )}


                            </div>




                        </div>
                    </div>
                </div>

                {/* Static Image Breaking Card Effect */}
                <style>

                </style>
            </div>
        </>

    );
};

export default Wellness_Sports;
