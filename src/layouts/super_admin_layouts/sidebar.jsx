import React, { useState, useEffect, useMemo } from "react";
import "../../styles/super_admin/dashboard.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/AuthContext";
import { sidebar_for_user } from "../../api_services/super_admin/apiService";
import { toastError } from "../../utils/toastUtils";
import { ChevronDown } from "lucide-react";

const Sidebar = ({ isToggled }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const role_id = user?.role_id;
  const currentPath = location.pathname;
  const [sideMenus, setSideMenus] = useState([]);
  const [openSubmenus, setOpenSubmenus] = useState({});

  // Get menu items from localStorage or initialize as empty array
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const cachedMenuItems = localStorage.getItem("menuItems");
      return cachedMenuItems ? JSON.parse(cachedMenuItems) : [];
    } catch (error) {
      console.error("Error parsing menuItems from localStorage:", error);
      return [];
    }
  });

  // Fetch menu items from API
  useEffect(() => {
    let isMounted = true;
    const fetchMenuItems = async () => {
      if (!role_id || !user?.id) return;
      try {
        const formData = new FormData();
        formData.append("userId", user?.id);
        formData.append("role_id", role_id);

        const response = await sidebar_for_user(formData);
        console.log("dd", response)

        if (isMounted && response?.data?.length > 0) {
          const menuList = response.data;

          const formattedMenus = menuList.map((menuItem) => ({
            title: menuItem.title,
            icon: menuItem.icon,
            route: menuItem.route,
            functionalities: menuItem.functionalities || [],
            submenus: (menuItem.submenus || []).map((submenu) => ({
              title: submenu.title,
              icon: submenu.icon,
              route: submenu.route,
              functionality: submenu.functionalities || [],
              branches: (submenu.branches || []).map((branch) => ({
                title: branch.title,
                icon: branch.icon,
                route: branch.route,
                functionality: branch.functionalities || [],
              })),
            })),
          }));

          setSideMenus(formattedMenus);
        }
      } catch (error) {
        console.error("Error fetching menu items:", error);
        toastError("Failed to load menu items");
      }
    };

    fetchMenuItems();

    return () => {
      isMounted = false;
    };
  }, [role_id, user?.id]);

  // Sync sideMenus with localStorage
  useEffect(() => {
    if (!Array.isArray(sideMenus) || sideMenus.length === 0) return;

    try {
      const cachedSideMenu = localStorage.getItem("menuItems");
      const parsed = cachedSideMenu ? JSON.parse(cachedSideMenu) : null;

      const isSame = parsed && JSON.stringify(parsed) === JSON.stringify(sideMenus);

      if (!isSame) {
        setMenuItems(sideMenus);
        localStorage.setItem("menuItems", JSON.stringify(sideMenus));
      }
    } catch (error) {
      console.error("Error syncing menu items with localStorage:", error);
    }
  }, [sideMenus]);

  // Auto-open submenus for current path
  useEffect(() => {
    if (!sideMenus || sideMenus.length === 0) return;

    const newOpenSubmenus = { ...openSubmenus };
    let shouldUpdate = false;

    sideMenus.forEach((menu) => {
      const shouldOpen = menu.submenus?.some(
        (sub) =>
          sub.route === currentPath ||
          sub.branches?.some((branch) => branch.route === currentPath)
      );

      if (shouldOpen && !newOpenSubmenus[menu.title]) {
        newOpenSubmenus[menu.title] = true;
        shouldUpdate = true;
      }
    });

    if (shouldUpdate) {
      setOpenSubmenus(newOpenSubmenus);
    }
  }, [sideMenus, currentPath]);

  const toggleSubmenu = (menuTitle) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [menuTitle]: !prev[menuTitle],
    }));
  };

  const isActive = (path) => currentPath === path;

  const handleNavigation = (route, e) => {
    e?.preventDefault();
    if (route) {
      navigate(route);
    }
  };

  // Memoize menu items rendering
  const renderedMenuItems = useMemo(() => {
    return menuItems.map((menu) => {
      const hasSubmenus = menu.submenus?.length > 0;
      const isOpen = openSubmenus[menu.title];
      const isActiveMenu = isActive(menu.route);

      return (
        <li key={menu.title}>
          <div className="menu-item d-flex justify-content-between align-items-center">
            <a
              onClick={(e) => {
                e.preventDefault();
                if (hasSubmenus) {
                  toggleSubmenu(menu.title);
                } else if (menu.route) {
                  navigate(menu.route);
                }
              }}
              className={`d-flex align-items-center w-100 ${
                isActiveMenu ? "active" : ""
              }`}
              style={{
                cursor: "pointer",
                borderLeft: isActiveMenu ? "2px solid #170645" : "none",
                backgroundColor: isActiveMenu ? "#fff" : "transparent",
              }}
            >
              <img
                src={menu.icon}
                alt={menu.title}
                className="pe-2"
                style={{ width: "27px", marginLeft: "10px" }}
              />
              {menu.title}
            </a>

            {hasSubmenus && (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSubmenu(menu.title);
                }}
                style={{ paddingRight: "10px", cursor: "pointer" }}
              >
                <ChevronDown
                  className={`transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  size={16}
                />
              </span>
            )}
          </div>

          {isOpen && hasSubmenus && (
            <ul className="submenu">
              {menu.submenus.map((submenu) => {
                const hasBranches = submenu.branches?.length > 0;
                const isSubmenuActive = isActive(submenu.route);

                return (
                  <li
                    key={submenu.title}
                    className={isSubmenuActive ? "active" : ""}
                  >
                    <a
                      onClick={(e) => handleNavigation(submenu.route, e)}
                      className="d-flex align-items-center mt-1"
                      style={{
                        cursor: "pointer",
                        borderLeft: isSubmenuActive
                          ? "2px solid #170645"
                          : "none",
                        backgroundColor: isSubmenuActive
                          ? "#f8f9fa"
                          : "transparent",
                      }}
                    >
                      <img
                        src={submenu.icon}
                        alt={submenu.title}
                        className="pe-2"
                        style={{ width: "27px", marginLeft: "10px" }}
                      />
                      {submenu.title}
                    </a>

                    {hasBranches && (
                      <ul className="branchmenu">
                        {submenu.branches.map((branch) => {
                          const isBranchActive = isActive(branch.route);
                          return (
                            <li
                              key={branch.title}
                              className={isBranchActive ? "active" : ""}
                            >
                              <a
                                onClick={(e) => handleNavigation(branch.route, e)}
                                className="d-flex align-items-center mt-1 ms-3"
                                style={{
                                  cursor: "pointer",
                                  borderLeft: isBranchActive
                                    ? "2px solid #170645"
                                    : "none",
                                  backgroundColor: isBranchActive
                                    ? "#f8f9fa"
                                    : "transparent",
                                }}
                              >
                                <img
                                  src={branch.icon}
                                  alt={branch.title}
                                  className="pe-2"
                                  style={{ width: "20px" }}
                                />
                                {branch.title}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      );
    });
  }, [menuItems, openSubmenus, currentPath]);

  return (
    <div id="sidebar-wrapper" className={isToggled ? "toggled" : ""}>
      <ul className="sidebar-nav nav-pills nav-stacked" id="menu">
        {renderedMenuItems}
      </ul>
    </div>
    
  );
};

export default Sidebar;