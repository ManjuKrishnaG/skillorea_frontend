import { createContext, useContext, useEffect, useState } from "react";
import { check_current_user } from "../../../api_services/apiService";
import { sidebar_for_user } from "../../../api_services/super_admin/apiService";

const RBACContext = createContext()

export const useRBAC = () => {
    const context = useContext(RBACContext)
    if (context === undefined) {
        throw new Error('useRBAC must be used within a RBACProvider')
    }
    return context
}

export const ConditionalRBACPovider = ({ children }) => {
    const [userRole, setUserRole] = useState(null);
    const [permissions, setPermissions] = useState({});
    const [loading, setLoading] = useState(true);

    const RBAC_ROLES = ["Super Admin"]

    useEffect(() => {
        fetchUserData()
    }, [])

    const fetchUserData = async () => {
        try {
            const response = await check_current_user();
            const data = response.data;
            const role = data?.userDetails?.role
            setUserRole(role);

            if (RBAC_ROLES.includes(role)) {
                const formData = new FormData();
                formData.append("userId", data?.userDetails?._id);
                formData.append("roleName", role);
                const permissions = await sidebar_for_user(formData);
                const permissionsData = permissions?.data?.data

                const permissionMap = {}
                permissionsData.forEach(menu => {
                    if (menu.route) {
                        permissionMap[menu.route] = menu.functionalities || []
                    }
                    menu.submenus?.forEach(submenu => {
                        if (submenu.route) {
                            permissionMap[submenu.route] = submenu.functionalities || []
                        }
                        submenu.branches?.forEach(branch => {
                            if (branch.route) {
                                permissionMap[branch.route] = branch.functionalities || []
                            }
                        })
                    })

                })
                setPermissions(permissionMap)
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        } finally {
            setLoading(false)
        }
    }
    const needsRBAC = () => {
        return RBAC_ROLES.includes(userRole);
    }

    const hasPermission = (route, functionality) => {
        if (!needsRBAC()) return true;

        const routerPermissions = permissions[route] || [];
        return routerPermissions.includes(functionality);
    }

    const getPermission = (route) => {
        if (!needsRBAC) {
            return ["view", "create", "update", "delete"]
        }
        return permissions[route] || [];
    }

    return (
        <RBACContext.Provider value={{
            userRole,
            permissions,
            loading,
            needsRBAC,
            hasPermission,
            getPermissions,
            refreshPermissions: fetchUserData
        }}>
            {children}
        </RBACContext.Provider>
    );
}