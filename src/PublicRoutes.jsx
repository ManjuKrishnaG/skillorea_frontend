import { Navigate, Outlet } from "react-router-dom"
import { useMemo } from "react"
import { useAuth } from "./hooks/AuthContext"

const PublicRoute = ({ element }) => {
    const { user, flattenMenu, loading } = useAuth()

    const firstRoute = useMemo(() => {
        if (!flattenMenu || flattenMenu.length === 0) return

        const excludedRoutes = ["/logout"]

        const firstMenuWithRoute = flattenMenu.find(menu =>
            menu.route &&
            menu.route !== "" &&
            !excludedRoutes.includes(menu.route)
        )

        return firstMenuWithRoute?.route
    }, [flattenMenu])

    if (loading) {
        return (
            <div
                className="d-flex justify-content-center align-items-center"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)', 
                    zIndex: 9999, // ensure it's on top
                }}
            >
                <div className="spinner-border text-primary" role="status">
                </div>
            </div>
        );
    }

    if (user) {
        return <Navigate to={firstRoute} replace />
    }

    return <Outlet element={element} />
}

export default PublicRoute