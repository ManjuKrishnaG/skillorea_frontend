import { useNavigate } from 'react-router-dom';
import Unauthorized_Navbar from './layouts/unauthorized_navbar';
import Sidebar from './layouts/sidebar';
import { useState } from 'react';

const Unauthorized = () => {
    const navigate = useNavigate();
      const [isToggled, setIsToggled] = useState(false);
    
    
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };
    const goBack = () => {
        navigate(-1);
    };

    //   const goToDashboard = () => {
    //     navigate('/');
    //   };

    return (
        <div className="dashboard">
            <Unauthorized_Navbar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div className="container-fluid d-flex justify-content-center align-items-center min-vh-100">
                    <div className="text-center">
                        <div className="mb-4">
                            <h1 className="display-1 text-danger">403</h1>
                            <h2 className="mb-3">Access Denied</h2>
                            <p className="lead mb-4">
                                You don't have permission to access this page.
                            </p>
                        </div>

                        <div className="d-flex gap-3 justify-content-center">
                            <button
                                onClick={goBack}
                                className="btn btn-secondary"
                            >
                                Go Back
                            </button>
                            {/* <button 
            onClick={goToDashboard}
            className="btn btn-primary"
          >
            Go to Dashboard
          </button> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Unauthorized;