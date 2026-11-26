import { useState } from "react";
import AuthContext from "./auth.js";

const getStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
        localStorage.removeItem("user");
        return null;
    }
};

export const AuthProvider =({ children }) => {

    const [user, setUser] =useState(getStoredUser);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
