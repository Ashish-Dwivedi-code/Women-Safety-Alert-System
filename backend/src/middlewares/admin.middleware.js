import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken"


const verifyAdmin = (req, res, next) => {

    console.log("User:", req.user);

    if (!req.user) {
        throw new ApiError(401, "Unauthorized request");
    }

    if (req.user.role !== "Admin") {
        throw new ApiError(403, "Admin access required");
    }

    next();
};

export { verifyAdmin };