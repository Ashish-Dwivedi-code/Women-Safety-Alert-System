import { Router } from "express";

import {startJourney,endJourney,getJourneyHistory,trackJourney} from "../controllers/journey.controller.js";

import {verifyJWT} from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
    "/start",
    verifyJWT,
    startJourney
);

router.patch(
    "/end/:id",
    verifyJWT,
    endJourney
);

router.get(
    "/history",
    verifyJWT,
    getJourneyHistory
);

router.get(
    "/track/:trackingId",
    trackJourney
);

export default router;