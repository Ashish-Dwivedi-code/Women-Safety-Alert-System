import { Router } from "express";

import {
    createSOS,
    getMySOSAlerts,
    resolveSOS
} from "../controllers/sos.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/*  SOS Routes */

// Create SOS Alert
router.route("/")
    .post(verifyJWT, createSOS);

// Get Current User SOS History
router.route("/my-alerts")
    .get(verifyJWT, getMySOSAlerts);

// Resolve SOS Alert
router.route("/:sosId/resolve")
    .patch(verifyJWT, resolveSOS);

export default router;