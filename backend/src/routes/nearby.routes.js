import { Router } from "express";

import { verifyJWT } from "../middlewares/auth.middleware.js";

import {getNearbyPlaces} from "../controllers/nearby.controller.js";

const router = Router();

router.route("/locations")
    .get(
        verifyJWT,
        getNearbyPlaces
    );

export default router;