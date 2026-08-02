console.log("INCIDENT ROUTES LOADED");

import { Router } from "express";

import {
    createIncident,
    getAllIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident,
    getMyIncidents
} from "../controllers/incident.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

import { upload } from "../middlewares/multer.middleware.js";

console.log("before router");

const router = Router();

// TEMP DEBUG - remove after fix
router.use((req, res, next) => {
    console.log("INCIDENT ROUTER HIT:", req.method, req.path);
    next();
});


// ✅ SPECIFIC routes FIRST
router.route("/my-reports")
  .get((req, res, next) => {
    console.log("MY REPORTS ROUTE HIT");
    next();
  }, verifyJWT, getMyIncidents);

// ✅ Root route
router.route("/")
  .post(verifyJWT, upload.fields([{ name: "image", maxCount: 1 }]), createIncident)
  .get(verifyJWT, getAllIncidents);

// ✅ Param routes LAST
router.route("/:incidentId")
  .get(verifyJWT, getIncidentById)
  .patch(verifyJWT, updateIncident)
  .delete(verifyJWT, deleteIncident);

export default router;