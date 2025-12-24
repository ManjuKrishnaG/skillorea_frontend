import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import { trail_periods } from "../redux/student/studentSlice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useAuth } from "../hooks/AuthContext";

const Sidebar = ({ isToggled }) => {
  const dispatch = useDispatch();
  const { user, renderedMenuItemsWebView, renderMenuItemsForTab } = useAuth();
  const [trail_periods_days, setTrail_periods_days] = useState("");

  const trialData = useSelector((state) => state.student.trail_periods_counts);

  useEffect(() => {
    if (user?.id) {
      dispatch(trail_periods({ studentId: user.id }));
    }
  }, [dispatch, user?.id]);

  useEffect(() => {
    if (trialData?.trail_period?.remaining?.days !== undefined) {
      setTrail_periods_days(trialData.trail_period.remaining.days);
    }
  }, [trialData]);

  return (
    <>
      <div id="sidebar-wrapper">
        {/* Dynamic menu for web */}

        {renderedMenuItemsWebView}

        {/* Dynamic menu for web ends */}
        {user?.role === "Student" && (
          <ul className="d-flex align-items-end" style={{ height: "89vh" }}>
            <li
              className="reward-points-1 bg-light px-3 py-2 rounded-3 button-gradient text-center"
              style={{ width: "83%" }}
            >
              <span data-translate>Remaining Days :</span> <br />
              <span className="fs-6 fw-bold mx-1">
                {trail_periods_days ?? 0} <span data-translate>days only</span>
              </span>
            </li>
          </ul>
        )}
      </div>

      {renderMenuItemsForTab}
      <style>{`
      .custom-scroll-section {
          max-height: 100vh;
          overflow-y: auto;
          padding-right: 10px;
          scrollbar-width: none; 
          margin: 12px;
    border-radius: 30px;
        }

        .custom-scroll-section::-webkit-scrollbar {
          // width: 0px;
          background: transparent; /* Hide scrollbar */
        }
      `}</style>
    </>
  );
};

export default Sidebar;
