import React, { useState, useEffect, useRef } from "react";
import AppRoutes from "./route";
import { Provider } from 'react-redux';
import store, { persistor } from '../src/redux/store';
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// import DashboardRoute from "./dashboard_route";  
import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';  // Import Toastify CSS
import { TriggerProvider } from "./hooks/triggerHook";
import { UserActivityProvider } from "./hooks/userActivityContext";
import { AuthProvider } from "./hooks/AuthContext";
import { ActivityProvider } from "./hooks/AcitivityContext"
import '../src/localization/react18'
import { PersistGate } from "redux-persist/integration/react";

// Dont remove
// import { pdfjs } from "react-pdf";
function App() {
  // pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>

        <div>
          <TriggerProvider>
            <AuthProvider>
              <UserActivityProvider>
                <ActivityProvider>
                  <AppRoutes />
                  <ToastContainer />
                </ActivityProvider>
              </UserActivityProvider>
            </AuthProvider>
          </TriggerProvider>
        </div>
      </PersistGate>
    </Provider>
  );
}

export default App;

