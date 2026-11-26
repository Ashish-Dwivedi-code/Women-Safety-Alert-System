import { Router } from "express";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { verifyAdmin } from "../middlewares/admin.middleware.js";

import {
    getDashboardStats,
    getAllUsers,
    getAllIncidents,
    getAllSOSAlerts,
    getAnalytics,
    getHeatmapData,
    updateIncidentStatus,
    resolveSOSAdmin
} from "../controllers/admin.controller.js";

const router = Router();

router.use(verifyJWT, verifyAdmin);

router.route("/dashboard")
    .get(getDashboardStats);

router.route("/users")
    .get(getAllUsers);

router.route("/incidents")
    .get(getAllIncidents);

router.route("/sos")
    .get(getAllSOSAlerts);

router.route("/analytics")
    .get(getAnalytics);

router.route("/heatmap")
    .get(getHeatmapData);

router.patch(
    "/incidents/:incidentId",
    updateIncidentStatus
);

router.patch(
    "/sos/:sosId",
    resolveSOSAdmin
);


export default router;