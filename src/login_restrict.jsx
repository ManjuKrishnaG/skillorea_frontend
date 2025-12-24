import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import "../styles/dashboard.css";
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./layouts/navbar.jsx";
import Sidebar from "./layouts/sidebar.jsx";
import { useAuth } from "./hooks/AuthContext.jsx";
import { useUserActivityContext } from "./hooks/userActivityContext.jsx";
import { listLoginActivity } from "./redux/student/loginActivitySlice.js";
 
 
const Login_Activity = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [itemsPerPage] = useState(10);
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
    const { showActivityModal, countdown, closeActivityModal } = useUserActivityContext()
 
 
    const {
    data:loginActivities,
    loading: loginLoading,
    error: loginError,
    } = useSelector((state) => state.loginActivities);
 
 
 
 
 
    useEffect(() => {
      if (user?.email) {
        dispatch(listLoginActivity({email:user.email}));
      }
    }, [dispatch, user?.email]);
 
 
 
  return (
    <>
      <Modal show={showActivityModal} onHide={closeActivityModal} backdrop="static" centered>
        <Modal.Header>
          <Modal.Title>Inactive Warning</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          No actions detected. You will be logged out in <strong>{countdown} seconds</strong>.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={closeActivityModal}>
            Stay Logged In
          </Button>
        </Modal.Footer>
      </Modal>
            <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
 
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <h5 className="my-3">Login Activity</h5>
 
            {/* Date Picker for Filtering */}
            <DatePicker
              selected={selectedDate}
              onChange={(date) => {
                setSelectedDate(date);
              }}
              dateFormat="yyyy-MM-dd"
              className="form-control"
              placeholderText="Choose a date"
            />
 
            <div className="card border-0 my-4 rounded-3">
              <div
                className="tab-pane fade active show rounded-2"
                id="nav-home"
                role="tabpanel"
              >
                <div
                  className="table-responsive rounded-3"
                  style={{ border: "1px solid rgb(70, 12, 169)" }}
                >
                  <table className="table mb-0 align-middle custom-table table-bordered">
                    <thead>
                      <tr>
                        <th className="text-center">S.No</th>
                        <th className="text-center">Date</th>
                        <th className="text-center">Starting Time</th>
                        <th className="text-center">Ending Time</th>
                        <th className="text-center">Total Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loginLoading ? (
                        <tr>
                          <td className="text-center" colSpan="5">
                            Loading activities...
                          </td>
                        </tr>
                      ) : loginError ? (
                        <tr>
                          <td className="text-center" colSpan="5">
                            {error}
                          </td>
                        </tr>
                      ) : loginActivities?.data?.length > 0 ?(
                        loginActivities?.data?.map((activity, index) => {
                          // const loginDate = new Date(activity.login_time);
                          // const logoutDate = activity.logout_time ? new Date(activity.logout_time) : null;
 
 
                          // const duration = activity.duration ||
                          // (logoutDate ?
                          //   formatDuration(logoutDate - loginDate) :
                          //   null);
 
                          return (
                            <tr key={index}>
                              <td className="text-center">{index + 1}</td>
                              {/* Date only */}
                              <td className="text-center">
                                {activity?.date}
                              </td>
                     
                              {/* Exact login time */}
                              <td className="text-center">
                              {activity?.login_time}
                              </td>
                     
                              {/* Exact logout time */}
                              <td className="text-center">
                             {activity?.logout_time || '--'}
                              </td>
                     
                              {/* Duration */}
                              <td className="text-center">
                              {activity.duration || '--'}
                              </td>
                            </tr>
                          );
                        })
                      )
                       : (
                        <tr>
                          <td className="text-center" colSpan="5">
                            No activities found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
   
  );
};
 
export default Login_Activity;
 