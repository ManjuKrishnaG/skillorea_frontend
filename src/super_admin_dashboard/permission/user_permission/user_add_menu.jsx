import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";
import "../../../styles/dashboard.css";
import { list_role, sidebar_for_user } from "../../../api_services/super_admin/apiService";
import { useDispatch, useSelector } from "react-redux";
import { addMenuForUsers, getUsersForMenu, listMenuByRole } from "../../../redux/super_admin/menuSlice";
import { useAuth } from "../../../hooks/AuthContext";
import { toastError, toastSuccess } from "../../../utils/toastUtils";
import { ListChecks, Cog, List, ArrowLeft, Save } from "lucide-react";
import Sidebar from "../../../layouts/sidebar";

const User_add_menu = () => {
    const dispatch = useDispatch();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedUser, setSelectedUser] = useState("");
    const [isToggled, setIsToggled] = useState(false);
    const [listRoles, setListRoles] = useState();
    const { loading } = useSelector((state) => state.menu);
    const [users, setUsers] = useState([]);
    const [totalUsers, setTotalUsers] = useState("");
    
    const [hierarchicalMenus, setHierarchicalMenus] = useState([]);
    const [userExistingMenus, setUserExistingMenus] = useState([]);
    const [selectedMenuIds, setSelectedMenuIds] = useState(new Set());
    
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const { user } = useAuth();

    const organizeMenusHierarchically = (menuData) => {
        if (!menuData) return [];
        return menuData.map(mainMenu => ({
            id: mainMenu._id,
            title: mainMenu.title,
            icon: mainMenu.icon,
            route: mainMenu.route,
            functionalities: mainMenu.functionalities || [],
            hasChildren: (mainMenu.submenus && mainMenu.submenus.length > 0),
            submenus: (mainMenu.submenus || []).map(submenu => ({
                id: submenu._id,
                title: submenu.title,
                icon: submenu.icon,
                route: submenu.route,
                functionalities: submenu.functionalities || [],
                parentId: mainMenu._id,
                hasChildren: (submenu.branches && submenu.branches.length > 0),
                branches: (submenu.branches || []).map(branch => ({
                    id: branch._id,
                    title: branch.title,
                    icon: branch.icon,
                    route: branch.route,
                    functionalities: branch.functionalities || [],
                    parentId: submenu._id,
                    grandParentId: mainMenu._id
                }))
            }))
        }));
    };

    const isMenuSelected = (menuId) => {
        return selectedMenuIds.has(menuId?.toString());
    };

    const getAllChildrenIds = (menuId, menuType) => {
        const childIds = [];
        
        if (menuType === 'main') {
            hierarchicalMenus.forEach(mainMenu => {
                if (mainMenu.id === menuId) {
                    (mainMenu.submenus || []).forEach(submenu => {
                        childIds.push(submenu.id?.toString());
                        (submenu.branches || []).forEach(branch => {
                            childIds.push(branch.id?.toString());
                        });
                    });
                }
            });
        } else if (menuType === 'sub') {
            hierarchicalMenus.forEach(mainMenu => {
                (mainMenu.submenus || []).forEach(submenu => {
                    if (submenu.id === menuId) {
                        (submenu.branches || []).forEach(branch => {
                            childIds.push(branch.id?.toString());
                        });
                    }
                });
            });
        }
        
        return childIds;
    };

    const areAllChildrenUnselected = (menuId, menuType, selectedSet) => {
        const childIds = getAllChildrenIds(menuId, menuType);
        return childIds.length > 0 && childIds.every(childId => !selectedSet.has(childId));
    };

    const handleMenuSelection = (menuId, menuType, parentId = null, grandParentId = null) => {
        const newSelectedMenus = new Set(selectedMenuIds);
        const menuIdStr = menuId?.toString();

        if (newSelectedMenus.has(menuIdStr)) {
            newSelectedMenus.delete(menuIdStr);
            const childIds = getAllChildrenIds(menuId, menuType);
            childIds.forEach(childId => newSelectedMenus.delete(childId));

            if (menuType === 'branch' && parentId) {
                if (areAllChildrenUnselected(parentId, 'sub', newSelectedMenus)) {
                    newSelectedMenus.delete(parentId?.toString());
                    
                    if (grandParentId && areAllChildrenUnselected(grandParentId, 'main', newSelectedMenus)) {
                        newSelectedMenus.delete(grandParentId?.toString());
                    }
                }
            } else if (menuType === 'sub' && grandParentId) {
                if (areAllChildrenUnselected(grandParentId, 'main', newSelectedMenus)) {
                    newSelectedMenus.delete(grandParentId?.toString());
                }
            }
        } else {
            newSelectedMenus.add(menuIdStr);
            
            if (menuType === 'branch' && parentId) {
                newSelectedMenus.add(parentId?.toString());
                if (grandParentId) {
                    newSelectedMenus.add(grandParentId?.toString());
                }
            } else if (menuType === 'sub' && grandParentId) {
                newSelectedMenus.add(grandParentId?.toString());
            }
        }

        setSelectedMenuIds(newSelectedMenus);
    };

    const canSubmit = () => {
        return selectedRole && selectedUser && selectedMenuIds.size > 0;
    };

    useEffect(() => {
        if (selectedUser) {
            setSelectedMenuIds(new Set());
        }
    }, [selectedUser, selectedRole]);

    useEffect(() => {
        if (!selectedUser || !selectedRole || !hierarchicalMenus.length) return;
        
        const fetchUserMenus = async () => {
            try {
                const formData = new FormData();
                formData.append("userId", selectedUser);
                formData.append("role_id", selectedRole);

                const response = await sidebar_for_user(formData);
                console.log("response", response)
                if (response?.data?.length > 0) {
                    const menuData = response.data;
                    const existingMenuIds = new Set();

                    menuData.forEach(menu => {
                        existingMenuIds.add(menu._id?.toString());
                        (menu.submenus || []).forEach(submenu => {
                            existingMenuIds.add(submenu._id?.toString());
                            (submenu.branches || []).forEach(branch => {
                                existingMenuIds.add(branch._id?.toString());
                            });
                        });
                    });

                    setSelectedMenuIds(existingMenuIds);
                    setUserExistingMenus(menuData);
                } else {
                    setSelectedMenuIds(new Set());
                    setUserExistingMenus([]);
                }
            } catch (error) {
                console.error("Error fetching user menus:", error);
                setSelectedMenuIds(new Set());
                setUserExistingMenus([]);
            }
        };

        fetchUserMenus();
    }, [selectedUser, selectedRole, hierarchicalMenus]);

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await list_role();
                console.log("Response", response)
                setListRoles(response.data);
            } catch (error) {
                console.error("Error fetching roles:", error);
            }
        }
        fetchRoles();
    }, [])

    useEffect(() => {
        if (!selectedRole) return;

        const fetchUsers = async () => {
            try {
                const formData = new FormData();
                formData.append("roleId", selectedRole);
                formData.append("searchQuery", searchQuery);
                const response = await dispatch(getUsersForMenu(formData))
                console.log("response", response)
                if (getUsersForMenu.fulfilled.match(response)) {
                    const { data, totalCount } = response?.payload || {};
                    setUsers(data || []);
                    setTotalUsers(totalCount || 0);
                } else if (getUsersForMenu.rejected.match(response)) {
                    setUsers([])
                    setTotalUsers(0)
                    console.error("Failed to fetch users:", response.error);
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        }
        fetchUsers();
    }, [selectedRole, searchQuery, dispatch])

    useEffect(() => {
        if (!selectedRole) return;

        const fetchRoleMenus = async () => {
            try {
                const formData = new FormData();
                formData.append("roleId", selectedRole);

                const response = await dispatch(listMenuByRole(formData));
                console.log("dhnjdsks", response)
                if (listMenuByRole.fulfilled.match(response)) {
                    const organized = organizeMenusHierarchically(response.payload?.data);
                    setHierarchicalMenus(organized);
                } else if(listMenuByRole.rejected.match(response)){
                    toastError("Failed to load role menus");
                    setHierarchicalMenus([]);
                }
            } catch (error) {
                console.error("Error fetching menu items:", error);
                toastError("Failed to load menu items");
                setHierarchicalMenus([]);
            }
        };

        fetchRoleMenus();
    }, [selectedRole, dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();
       
        if (!canSubmit()) {
            toastError("Please select role, user and at least one menu");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("user_id", selectedUser);
            formData.append("role_id", selectedRole);

            Array.from(selectedMenuIds).forEach(id => {
                formData.append("menu_ids", id);
            });

            const response = await dispatch(addMenuForUsers(formData));
            
            if(addMenuForUsers.fulfilled.match(response)){
                toastSuccess(response.payload?.message || "Menu permissions updated successfully");
            } else if(addMenuForUsers.rejected.match(response)) {
                toastError(response.payload?.message || "Failed to update menu permissions");
            }
        } catch (error) {
            console.error("Error updating menu permissions:", error);
            toastError("Failed to update menu permissions");
        }
    };

    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4 mb-4">
                            <h4 className="fw-bold " style={{ color: '#170645' }}>Manage User Menu Permissions</h4>
                            <a
                                href="/superadmin/permission"
                                className="btn btn-outline-primary px-4"
                            >
                                <ArrowLeft size={18} className="me-2" />
                                Back
                            </a>
                        </div>

                        <div className="row">
                            <div className="col-12">
                                <div className="card shadow-sm mb-4">
                                    <div className="card-body p-4">
                                        <div className="row g-4">
                                            <div className="col-md-6">
                                                <label className="form-label small fw-semibold">Select Role</label>
                                                <select 
                                                    className="form-select form-select-lg fs-6" 
                                                    value={selectedRole}
                                                    onChange={(e) => {
                                                        setSelectedRole(e.target.value);
                                                        setSelectedUser("");
                                                    }}
                                                >
                                                    <option value="">Choose a role...</option>
                                                    {listRoles?.map((role, index) => (
                                                        <option key={index} value={role._id}>
                                                            {role.role_name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label small fw-semibold">Select User</label>
                                                <select
                                                    className="form-select form-select-lg fs-6"
                                                    onChange={(e) => setSelectedUser(e.target.value.trim())}
                                                    value={selectedUser}
                                                    disabled={!selectedRole}
                                                >
                                                    <option value="" >Choose a user...</option>
                                                    {loading ? (
                                                        <option disabled>Loading users...</option>
                                                    ) : users?.length > 0 ? (
                                                        users.map((user, index) => {
                                                            const name =
                                                                user.student_name ||
                                                                user.admin_name ||
                                                                user.teacher_name ||
                                                                user.parent_name ||
                                                                user.name ||
                                                                user.superadminname ||
                                                                'Unknown';

                                                            const email =
                                                                user.student_email ||
                                                                user.admin_email ||
                                                                user.teacher_email ||
                                                                user.parent_email ||
                                                                user.email ||
                                                                'N/A';

                                                            return (
                                                                <option key={index} value={user._id}>
                                                                    {name} ({email})
                                                                </option>
                                                            );
                                                        })
                                                    ) : (
                                                        <option disabled className="fs-6">No users found for this role</option>
                                                    )}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {selectedRole && selectedUser && (
                                    <>
                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                            <h5 className="fw-semibold text-secondary mb-0">
                                                <ListChecks size={18} className="me-2" />
                                                Available Menus
                                            </h5>
                                            <div className="d-flex align-items-center gap-3">
                                                <span className="badge bg-primary fs-6 px-3 py-2">
                                                    {selectedMenuIds.size} selected
                                                </span>
                                            </div>
                                        </div>

                                        <form onSubmit={handleSubmit}>
                                            <div className="menu-hierarchy-container">
                                                {hierarchicalMenus.length > 0 ? (
                                                    hierarchicalMenus.map((mainMenu) => (
                                                        <div key={mainMenu.id} className="menu-level-1-container">
                                                            <div className={`menu-box ${isMenuSelected(mainMenu.id) ? 'selected' : ''}`}>
                                                                <div className="menu-box-header">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={isMenuSelected(mainMenu.id)}
                                                                        onChange={() => handleMenuSelection(mainMenu.id, 'main')}
                                                                    />
                                                                    <div className="menu-content">
                                                                        <div className="menu-title">
                                                                            <i className={mainMenu.icon}></i>
                                                                            {mainMenu.title}
                                                                        </div>
                                                                        {mainMenu.route && (
                                                                            <div className="menu-route">{mainMenu.route}</div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {mainMenu.hasChildren && (
                                                                <div className="submenu-level-container">
                                                                    {mainMenu.submenus.map((submenu) => (
                                                                        <div key={submenu.id} className="menu-level-2-container">
                                                                            <div className={`menu-box ${isMenuSelected(submenu.id) ? 'selected' : ''}`}>
                                                                                <div className="menu-box-header">
                                                                                    <input
                                                                                        type="checkbox"
                                                                                        checked={isMenuSelected(submenu.id)}
                                                                                        onChange={() => handleMenuSelection(submenu.id, 'sub', submenu.parentId, mainMenu.id)}
                                                                                    />
                                                                                    <div className="menu-content">
                                                                                        <div className="menu-title">
                                                                                            <i className={submenu.icon}></i>
                                                                                            {submenu.title}
                                                                                        </div>
                                                                                        {submenu.route && (
                                                                                            <div className="menu-route">{submenu.route}</div>
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            {submenu.hasChildren && (
                                                                                <div className="branch-level-container">
                                                                                    {submenu.branches.map((branch) => (
                                                                                        <div key={branch.id} className="menu-level-3-container">
                                                                                            <div className={`menu-box ${isMenuSelected(branch.id) ? 'selected' : ''}`}>
                                                                                                <div className="menu-box-header">
                                                                                                    <input
                                                                                                        type="checkbox"
                                                                                                        checked={isMenuSelected(branch.id)}
                                                                                                        onChange={() => handleMenuSelection(branch.id, 'branch', submenu.id, mainMenu.id)}
                                                                                                    />
                                                                                                    <div className="menu-content">
                                                                                                        <div className="menu-title">
                                                                                                            <i className={branch.icon}></i>
                                                                                                            {branch.title}
                                                                                                        </div>
                                                                                                        {branch.route && (
                                                                                                            <div className="menu-route">{branch.route}</div>
                                                                                                        )}
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="empty-state">
                                                        <List size={48} className="mb-3 opacity-30" />
                                                        <h5>No menus available</h5>
                                                        <p className="text-muted">No menus found for the selected role.</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="text-center mt-5 pb-4">
                                                <button 
                                                    type="submit" 
                                                    className="btn btn-primary btn-sm float-end"
                                                    disabled={!canSubmit() || loading}
                                                >
                                                    {loading ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                                            Updating...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Save size={18} className="me-2" />
                                                            Save Menu Permissions
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </form>
                                    </>
                                )}

                                {(!selectedRole || !selectedUser) && (
                                    <div className="empty-state">
                                        <Cog size={64} className="mb-3 opacity-30" />
                                        <h5>Get Started</h5>
                                        <p className="text-muted small">Select both role and user above to manage menu permissions</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .menu-hierarchy-container {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .menu-box {
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    padding: 16px;
                    background: white;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                    margin-bottom: 8px;
                    transition: all 0.2s ease;
                }

                .menu-box.selected {
                    border-color: #170645;
                    background-color: #f8f9fa;
                }

                .menu-box-header {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }

                .menu-content {
                    flex: 1;
                }

                .menu-title {
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .menu-route {
                    font-size: 0.85rem;
                    color: #6c757d;
                    margin-top: 4px;
                }

                input[type="checkbox"] {
                    width: 18px;
                    height: 18px;
                    accent-color: #170645;
                }

                .menu-level-1-container {
                    background: #f8f9fa;
                    padding: 16px;
                    border-radius: 8px;
                    border: 1px solid #e0e0e0;
                }

                .submenu-level-container {
                    margin-top: 12px;
                    margin-left: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .branch-level-container {
                    margin-top: 8px;
                    margin-left: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .empty-state {
                    text-align: center;
                    padding: 40px 20px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    border: 1px dashed #e0e0e0;
                }

                .btn-primary {
                    background: linear-gradient(135deg, #170645 0%, #2d1b69 100%);
                    border: none;
                    border-radius: 8px;
                    padding: 12px 24px;
                    font-weight: 600;
                    transition: all 0.2s ease;
                }

                .btn-primary:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(23, 6, 69, 0.3);
                }

                .btn-outline-primary {
                    border-color: #170645;
                    color: #170645;
                }

                .btn-outline-primary:hover {
                    background-color: #170645;
                    border-color: #170645;
                    color: white;
                }

                .badge {
                    border-radius: 20px;
                }

                @media (max-width: 768px) {
                    .submenu-level-container,
                    .branch-level-container {
                        margin-left: 16px;
                    }
                    
                    .menu-box {
                        padding: 12px;
                    }
                }
            `}</style>
        </div>
    );
};

export default User_add_menu;