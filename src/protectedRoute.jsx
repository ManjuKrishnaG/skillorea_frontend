import { useLocation, Navigate, Outlet } from "react-router-dom";
import { useMemo } from "react";
import { useAuth } from "./hooks/AuthContext";

const ProtectedRoute = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { user, flattenMenu, loading } = useAuth();

  // Routes that are protected but not shown in menu
  const extraAllowedRoutes = [
    "/student/profile",
    "/login-activity",
    "/reward-points",
    "/academy/syllabus/assessment/term-content",
    "/academy/syllabus/:term/qa",
    "/test-screen",

    // newly added routes
    "/academy/assessment-subject/assessment_detail",
    "/assessment/term-content/test",
    "/student/skill/self-learning/my-learning",
    "/skills/preview/:id",
    "/skills/preview/read/modal/:id",
    "/skills/test_screen/:id",
    "/student/yoga/history",
    "/your-tickets",
    "/doctor-on-call/history",

    // wildcards
    "/academy/*",   // allow everything under academy
    "/skills/*",    // allow everything under skills
    "/wellness/*",  // allow everything under wellness
    "/tuition/self-learning/*",

    // Super admin
    "/superadmin/teacher/usermanagement/edit/:id",
    "/superadmin/career/add_government_exam",
    "/superadmin/syllabus_management/edit_syllabus",
    "/superadmin/syllabus_management/add_chapter",
    "/superadmin/syllabus_management/add_syllabus"
  ];

  const hasAccess = useMemo(() => {
    if (!flattenMenu || flattenMenu.length === 0) return false;

    // Check if current route matches any menu item
    const inMenu = flattenMenu.some(menuItem => menuItem.route === currentPath);

    // Check if current route is in extra allowed list
    const inExtra = extraAllowedRoutes.some(route =>
      matchRoute(route, currentPath)
    );

    return inMenu || inExtra;
  }, [flattenMenu, currentPath]);

  if (loading) {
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

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!flattenMenu || flattenMenu.length === 0) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh" }}
      >
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  if (!hasAccess) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

// Small helper to match routes with params + wildcards
function matchRoute(pattern, path) {
  // wildcard support (/academy/*)
  if (pattern.endsWith("/*")) {
    const base = pattern.replace("/*", "");
    return path.startsWith(base);
  }

  // param support (/skills/:id)
  if (pattern.includes(":")) {
    const regex = new RegExp("^" + pattern.replace(/:\w+/g, "[^/]+") + "$");
    return regex.test(path);
  }

  return pattern === path;
}

export default ProtectedRoute;
