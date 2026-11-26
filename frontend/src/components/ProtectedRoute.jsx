import {
    Navigate
} from "react-router-dom";

import {
    useAuth
} from "../context/auth.js";

const ProtectedRoute =
({ children, adminOnly = false }) => {

    const { user } =
    useAuth();

    if (!user) {

        return (
            <Navigate
                to="/login"
            />
        );
    }

    if (adminOnly && user.role !== "Admin") {

        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );
    }

    return children;
};

export default ProtectedRoute;