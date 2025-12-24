import { createContext, useContext } from "react";
import useUserActivity from "./useUserActivityHook";

const UserActivityContext = createContext()

export const UserActivityProvider = ({ children }) => {
    const userActivity = useUserActivity()

    return (
        <UserActivityContext.Provider value={userActivity}>
            {children}
        </UserActivityContext.Provider>
    )
}

export const useUserActivityContext = () => useContext(UserActivityContext)