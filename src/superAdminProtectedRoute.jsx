import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./hooks/AuthContext";

const SuperAdminProtectedRoute = () => {
  const location = useLocation();
  const { user, flattenMenu, loading } = useAuth();
  const currentPath = location.pathname;

   console.log("Current path:", currentPath); 
  // Superadmin-only extra routes
  const extraAllowedRoutes = [
    "/superadmin/settings",
    "/user-management/:id",
    "/superadmin/teacher/usermanagement/edit/:id" 
  ];

  const hasAccess = (() => {
    if (!flattenMenu || flattenMenu.length === 0) return false;

    const inMenu = flattenMenu.some(menuItem =>
      currentPath === menuItem.route || currentPath.startsWith(menuItem.route + "/")
    );

    const inExtra = extraAllowedRoutes.some(route =>
      matchRoute(route, currentPath)
    );

    return inMenu || inExtra;
  })();

 if(loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(255, 255, 255, 0.7)",
          zIndex: 9999,
        }}
      >
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!user || user.role !== "Super Admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

// Helper
function matchRoute(pattern, path) {
  if (pattern.includes(":")) {
    const regex = new RegExp("^" + pattern.replace(/:\w+/g, "[^/]+") + "$");
    return regex.test(path);
  }
  return pattern === path;
}

export default SuperAdminProtectedRoute;
