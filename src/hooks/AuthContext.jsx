import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { check_current_user, loginStudentApi, LogoutApi } from "../api_services/apiService";
import { toastError } from "../utils/toastUtils";
import { sidebar_for_user } from "../api_services/super_admin/apiService";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import CryptoJS from "crypto-js";

const AuthContext = createContext();

const SECRET = import.meta.env.VITE_MENU_ITEM_SECRET

  


 const saveEncrypted = (key, data) => {
  try {
    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(data),
      SECRET
    ).toString();
    localStorage.setItem(key, encrypted);
  } catch (e) {
    console.error("Error encrypting data:", e);
  }
};


const loadDecrypted = (key) => {
  try {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;
    const bytes = CryptoJS.AES.decrypt(encrypted, SECRET);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  } catch (e) {
    console.error("Error decrypting data:", e);
    return null;
  }
};



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuLoading, setMenuLoading] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [menuItems, setMenuItems] = useState(() => {
  const cached = loadDecrypted("menuItems");
  return cached || [];
});

  const [sideMenus, setSideMenus] = useState([]);
  const [openSubmenus, setOpenSubmenus] = useState({});
  const [flattenMenu, setFlattenMenu] = useState([]);
  const navigate = useNavigate()






  const hasFetchedUser = useRef(false)

  const currentPath = location.pathname;


  const fetchUser = async () => {
    try {
      const response = await check_current_user();
      setUser(response.userDetails);
      setIsAuthenticated(true);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasFetchedUser.current) {
      fetchUser()
      hasFetchedUser.current = true
    }
  }, [])


  // Login function
  const login = async (loginData) => {
    try {
      setUser(null)
      try {
        const response = await loginStudentApi(loginData);
        if (response.message === "User is not confirmed.") {
          toastError("User is not confirmed.");
          return { statusCode: 401, message: "User is not confirmed." };
        } else if (response.message === "Invalid credentials - Incorrect password") {
          toastError("Invalid credentials - Incorrect password");
          return { statusCode: 401, message: "Invalid credentials - Incorrect password" };
        }
        setIsAuthenticated(true);
        // if(response)
        if (response?.userDetails) {
          const userData = response.userDetails || []
          // await fetchMenuItems(userData?.id, userData?.role_id);
        }

        return response;
      } catch (error) {
        return { statusCode: error.statusCode || 400, message: error.message || "Something went wrong" }
      }


    } catch (error) {
      return { statusCode: 401, message: error.message };
    }
  };

  const logout = async () => {
    try {
      await LogoutApi();
      setUser(null);
      setIsAuthenticated(false)
       setMenuItems([]);
        setSideMenus([]);
        setFlattenMenu([]);
        setOpenSubmenus({});
        localStorage.removeItem("menuItems");
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };
  const getHomepageForRole = (role) => {
    switch (role) {
      case 'Admin':
        return '/admin/dashboard';
      case 'Super Admin':
        return '/superadmin/dashboard';
      case 'Student':
        return '/dashboard';
      case 'teacher':
        return '/teacher/dashboard';
      default:
        return '/dashboard';
    }
  };


  // Menu Items Code

const fetchMenuItems = async (userId, roleId) => {
  try {
    setMenuLoading(true)
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("role_id", roleId);

    const response = await sidebar_for_user(formData);

    if (response?.data?.length > 0) {
      const menuList = response.data;

      // Create flattenMenu array
      const flattenMenuArray = [];

      const formattedMenu = menuList?.map((menuItem) => {
        flattenMenuArray.push({
          title: menuItem.title,
          icon: menuItem.icon,
          route: menuItem.route,
          functionalities: menuItem.functionalities || [],
          order : menuItem.order || 0
        });

        const submenus = (menuItem.submenus || []).map((submenu) => {
          flattenMenuArray.push({
            title: submenu.title,
            icon: submenu.icon,
            route: submenu.route,
            functionalities: submenu.functionalities || [],
            order : submenu.order || 0
          });

          const branches = (submenu.branches || []).map((branch) => {
            flattenMenuArray.push({
              title: branch.title,
              icon: branch.icon,
              route: branch.route,
              functionalities: branch.functionalities || [],
              order : branch.order || 0
            });

            return {
              _id: branch._id, // ← PRESERVE _id
              title: branch.title,
              icon: branch.icon,
              route: branch.route,
              functionalities: branch.functionalities || [],
              order : branch.order
            };
          });

          return {
            _id: submenu._id, // ← PRESERVE _id
            title: submenu.title,
            icon: submenu.icon,
            route: submenu.route,
            functionalities: submenu.functionalities || [],
            order : submenu.order,
            branches,
          };
        });

        return {
          _id: menuItem._id, // ← PRESERVE _id
          title: menuItem.title,
          icon: menuItem.icon,
          route: menuItem.route,
          functionalities: menuItem.functionalities || [],
          order : menuItem.order,
          submenus,
        };
      });

      // Set both arrays at once to prevent multiple re-renders
      setSideMenus(formattedMenu);
      setFlattenMenu(flattenMenuArray);
      return formattedMenu;
    }
  } catch (error) {
    console.error("Error fetching menu items:", error);
    toastError("Failed to load menu items");
  } finally{
    setMenuLoading(false)
  }
  return [];
};

useEffect(() => {
  if (!Array.isArray(sideMenus) || sideMenus.length === 0) return;

  try {
    const cached = loadDecrypted("menuItems");
    const isSame = cached && JSON.stringify(cached) === JSON.stringify(sideMenus);
    if (!isSame) {
      setMenuItems(sideMenus);
      saveEncrypted("menuItems", sideMenus);
    }
  } catch (error) {
    console.error("Error syncing menu items with encrypted storage:", error);
  }
}, [sideMenus]);


  useEffect(() => {
    let isMounted = true;

    const loadMenuItems = async () => {
      if (!user?.role_id || !user?.id) return;

      const menuData = await fetchMenuItems(user.id, user?.role_id);
    };

    loadMenuItems();

    return () => {
      isMounted = false;
    };
  }, [user?.role_id, user?.id]);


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

  const isActive = (path) => currentPath === path;


const toggleSubmenu = (clickedId, type = 'auto', parentId = null) => {
  setOpenSubmenus((prev) => {
    const newState = { ...prev };
    
    // Determine the type based on the menu structure if not specified
    if (type === 'auto') {
      // Check if this is a main menu
      const isMainMenu = menuItems.some(menu => menu._id === clickedId);
      if (isMainMenu) {
        type = 'menu';
      } else {
        // Check if this is a submenu by looking through all menus
        let found = false;
        menuItems.forEach(menu => {
          if (menu.submenus?.some(sub => sub._id === clickedId)) {
            type = 'submenu';
            parentId = menu._id;
            found = true;
          }
        });
        if (!found) type = 'branch';
      }
    }
    
    if (type === 'menu') {
      // When clicking a main menu
      const clickedMenu = menuItems.find(menu => menu._id === clickedId);
      
      // Close all other main menus and their children
      menuItems.forEach(menu => {
        if (menu._id !== clickedId) {
          newState[menu._id] = false;
          // Close all submenus and branches of other main menus
          if (menu.submenus) {
            menu.submenus.forEach(submenu => {
              newState[submenu._id] = false;
            });
          }
        }
      });
      
      // Toggle the clicked menu
      newState[clickedId] = !prev[clickedId];
      
      // If closing the menu, close all its submenus
      if (!newState[clickedId] && clickedMenu?.submenus) {
        clickedMenu.submenus.forEach(submenu => {
          newState[submenu._id] = false;
        });
      }
      
    } else if (type === 'submenu') {
      // When clicking a submenu, close other submenus under the same parent
      const parentMenu = menuItems.find(menu => menu._id === parentId);
      
      if (parentMenu?.submenus) {
        parentMenu.submenus.forEach(submenu => {
          if (submenu._id !== clickedId) {
            newState[submenu._id] = false;
          }
        });
      }
      
      // Toggle the clicked submenu
      newState[clickedId] = !prev[clickedId];
    }
    
    return newState;
  });
};

  useEffect(() => {
  if (!currentPath) return;

  setOpenSubmenus((prev) => {
    const newState = { ...prev };

    menuItems.forEach((menu) => {
      if (isActive(menu.route)) {
        newState[menu._id] = true;
      }

      // Check if any submenu matches
      menu.submenus?.forEach((submenu) => {
        if (isActive(submenu.route)) {
          newState[menu._id] = true;
          newState[submenu._id] = true
        }

        // Check if branch matches
        submenu.branches?.forEach((branch) => {
          if (isActive(branch.route)) {
            newState[menu._id] = true;
            newState[submenu._id] = true;
            newState[branch._id] = true;
          }
        });
      });
    });

    return newState;
  });
}, [currentPath, menuItems]);


const renderedMenuItemsWebView = useMemo(() => {
  // Sort menuItems by order
  const sortedMenuItems = [...menuItems].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <ul className="sidebar-nav nav-pills nav-stacked" id="menu">
      {sortedMenuItems.map((menu) => {
        const hasSubmenus = menu.submenus?.length > 0;
        const isActiveMenu = isActive(menu.route);

        // Sort submenus by order if they exist
        const sortedSubmenus = hasSubmenus 
          ? [...menu.submenus].sort((a, b) => (a.order || 0) - (b.order || 0))
          : [];

        return (
          <li key={menu._id} className={isActiveMenu ? "active" : ""}>
            {hasSubmenus ? (
              <>
                {/* Menu with submenu */}
                <a onClick={() => toggleSubmenu(menu._id, 'menu')}>
                  <img
                    src={menu.icon}
                    alt={menu.title}
                    style={{ width: "18px" }}
                    className="me-2"
                  />
                  <span data-translate>{menu.title}</span>
                  <span style={{ float: "right" }}>
                    <i
                      className={`fa-solid ${
                        openSubmenus[menu._id] ? "fa-chevron-down" : "fa-chevron-right"
                      }`}
                    ></i>
                  </span>
                </a>

                {/* Submenus */}
                <ul
                  className="submenu"
                  style={{
                    display: openSubmenus[menu._id] ? "block" : "none",
                  }}
                >
                  {sortedSubmenus.map((submenu) => {
                    const hasBranches = submenu.branches?.length > 0;
                    const isSubmenuActive = isActive(submenu.route);

                    // Sort branches by order if they exist
                    const sortedBranches = hasBranches
                      ? [...submenu.branches].sort((a, b) => (a.order || 0) - (b.order || 0))
                      : [];

                    return (
                      <li
                        key={submenu._id}
                        className={isSubmenuActive ? "active" : ""}
                      >
                        {hasBranches ? (
                          <>
                            {/* Submenu with branches */}
                            <a onClick={() => toggleSubmenu(submenu._id, 'submenu', menu._id)}>
                              <img
                                src={submenu.icon}
                                alt={submenu.title}
                                style={{ width: "18px" }}
                                className="me-2"
                              />
                              <span data-translate>{submenu.title}</span>
                              <span style={{ float: "right" }}>
                                <i
                                  className={`fa-solid ${
                                    openSubmenus[submenu._id] ? "fa-chevron-down" : "fa-chevron-right"
                                  }`}
                                ></i>
                              </span>
                            </a>

                            {/* Branches */}
                            <ul
                              className="submenu"
                              style={{
                                display: openSubmenus[submenu._id]
                                  ? "block"
                                  : "none",
                              }}
                            >
                              {sortedBranches.map((branch) => {
                                const isBranchActive = isActive(branch.route);
                                return (
                                  <li
                                    key={branch._id}
                                    className={isBranchActive ? "active" : ""}
                                  >
                                    <Link
                                      to={branch.route}
                                      className="d-flex align-items-center text-decoration-none"
                                    >
                                      <img
                                        src={branch.icon}
                                        alt={branch.title}
                                        style={{
                                          width: "18px",
                                          marginLeft: "10px",
                                        }}
                                        className="me-2"
                                      />
                                      <span data-translate>{branch.title}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </>
                        ) : (
                          /* Submenu without branches - Fixed alignment */
                          <Link
                            to={submenu.route}
                            className="d-flex align-items-center text-decoration-none"
                          >
                            <img
                              src={submenu.icon}
                              alt={submenu.title}
                              style={{ width: "18px", marginLeft : "8px" }}
                              // className="me-2"
                            />
                            <span data-translate>{submenu.title}</span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              // Menu without submenu
              <Link 
                to={menu.route}
                onClick={() => toggleSubmenu(menu._id, 'menu')}
              >
                <img
                  src={menu.icon}
                  alt={menu.title}
                  style={{ width: "18px" }}
                  className="me-2"
                />
                <span data-translate>{menu.title}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}, [menuItems, openSubmenus, currentPath, navigate]);

const renderMenuItemsForTab = useMemo(() => {
  // Sort menuItems by order
  const sortedMenuItems = [...menuItems].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div
      className="offcanvas offcanvas-start custom-scroll-section"
      keyboard={false}
      style={{ backgroundColor: "#070759",margin:"12px", }}
      tabIndex="-1"
      id="offcanvasNavbar"
      aria-labelledby="offcanvasNavbarLabel"
    >
      <div className="offcanvas-header">
        <div className="navbar-header fixed-brand img-bg">
          <a className="navbar-brand">
            <img
              src="\images\logo\new_logo_white.svg"
              alt="Logo"
              className="img-fluid logo-res"
            />
          </a>
        </div>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body">
        <ul className="sidebar-nav nav-pills nav-stacked" id="menu">
          {sortedMenuItems.map((menu) => {
            const hasSubmenus = menu.submenus?.length > 0;
            const isActiveMenu = isActive(menu.route);

            // Sort submenus by order if they exist
            const sortedSubmenus = hasSubmenus 
              ? [...menu.submenus].sort((a, b) => (a.order || 0) - (b.order || 0))
              : [];

            return (
              <li key={menu._id} className={isActiveMenu ? "active" : ""}>
                {hasSubmenus ? (
                  <>
                    {/* Menu with submenu */}
                    <a onClick={() => toggleSubmenu(menu._id, 'menu')}>
                      <img
                        src={menu.icon}
                        alt={menu.title}
                        style={{ width: "18px" }}
                        className="me-2"
                      />
                      <span data-translate>{menu.title}</span>
                      <span style={{ float: "right" }}>
                        <i
                          className={`fa-solid fa-chevron-down ${
                            openSubmenus[menu._id] ? "rotate" : ""
                          }`}
                        ></i>
                      </span>
                    </a>

                    {/* Submenus */}
                    <ul
                      className="submenu"
                      style={{
                        display: openSubmenus[menu._id] ? "block" : "none",
                      }}
                    >
                      {sortedSubmenus.map((submenu) => {
                        const hasBranches = submenu.branches?.length > 0;
                        const isSubmenuActive = isActive(submenu.route);

                        // Sort branches by order if they exist
                        const sortedBranches = hasBranches
                          ? [...submenu.branches].sort((a, b) => (a.order || 0) - (b.order || 0))
                          : [];

                        return (
                          <li
                            key={submenu._id}
                            className={isSubmenuActive ? "active" : ""}
                          >
                            {hasBranches ? (
                              <>
                                <a onClick={() => toggleSubmenu(submenu._id, 'submenu', menu._id)}>
                                  <img
                                    src={submenu.icon}
                                    alt={submenu.title}
                                    style={{ width: "18px" }}
                                    className="me-2"
                                  />
                                  <span data-translate>{submenu.title}</span>
                                  <span style={{ float: "right" }}>
                                    <i
                                      className={`fa-solid fa-chevron-down ${
                                        openSubmenus[submenu._id] ? "rotate" : ""
                                      }`}
                                    ></i>
                                  </span>
                                </a>

                                {/* Branches */}
                                <ul
                                  className="submenu"
                                  style={{
                                    display: openSubmenus[submenu._id]
                                      ? "block"
                                      : "none",
                                  }}
                                >
                                  {sortedBranches.map((branch) => {
                                    const isBranchActive = isActive(branch.route);
                                    return (
                                      <li
                                        key={branch._id}
                                        className={isBranchActive ? "active" : ""}
                                      >
                                        <Link
                                          to={branch.route}
                                          className="d-flex align-items-center text-decoration-none"
                                        >
                                          <img
                                            src={branch.icon}
                                            alt={branch.title}
                                            style={{
                                              width: "18px",
                                              marginLeft: "10px",
                                            }}
                                            className="me-2"
                                          />
                                          <span data-translate>{branch.title}</span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </>
                            ) : (
                              <Link
                                to={submenu.route}
                                className="d-flex align-items-center text-decoration-none"
                              >
                                <img
                                  src={submenu.icon}
                                  alt={submenu.title}
                                  style={{ width: "18px" }}
                                  className="me-2"
                                />
                                <span data-translate>{submenu.title}</span>
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  // Menu without submenu
                  <Link 
                    to={menu.route}
                    onClick={() => toggleSubmenu(menu._id, 'menu')}
                  >
                    <img
                      src={menu.icon}
                      alt={menu.title}
                      style={{ width: "18px" }}
                      className="me-2"
                    />
                    <span data-translate>{menu.title}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}, [menuItems, openSubmenus, currentPath, navigate]);

  return (
    <AuthContext.Provider value={{
      user, setUser, menuLoading, loading, login, logout, fetchUser, getHomepageForRole, flattenMenu, isAuthenticated, renderedMenuItemsWebView, renderMenuItemsForTab, hasRole: (requiredRoles) => {
        if (!user) return false;
        if (!requiredRoles) return true;
        const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
        return roles.includes(user.role);

      }
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);