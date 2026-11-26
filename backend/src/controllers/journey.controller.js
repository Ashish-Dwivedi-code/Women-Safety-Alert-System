import { Journey } from "../models/journey.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asynchandler } from "../utils/asyncHandler.js";
import { v4 as uuidv4 } from "uuid";
import { sendSMS } from "../utils/sendSMS.js";
import { getIO } from "../socket/socket.js";

const startJourney = asynchandler(async (req, res) => {

    const { destination } = req.body;

    const trackingId = uuidv4();

    const journey = await Journey.create({
        user: req.user._id,
        destination,
        trackingId,
        status: "active"
    });

    const user = await User.findById(req.user._id);

    const clientUrl = process.env.CORS_ORIGIN || "http://localhost:5173";

    const trackingLink =
        `${clientUrl.replace(/\/+$/, "")}/track/${trackingId}`;

    for (const contact of user.trustedContacts) {

        await sendSMS(
            contact.phone,
            `
Journey Started

${user.name} has started a journey.

Track Live Location:
${trackingLink}
            `
        );
    }

    return res.status(201).json(
        new ApiResponse(
            201,
            {
                journey,
                trackingLink
            },
            "Journey started successfully"
        )
    );
});

const endJourney = asynchandler(async (req, res) => {

    const journey = await Journey.findById(req.params.id);

    if (!journey) {
        throw new ApiError(404,"Journey not found");
    }

    if (
        journey.user.toString() !==
        req.user._id.toString()
    ) {
        throw new ApiError(403,"Unauthorized");
    }

    journey.status = "completed";
    journey.endedAt = new Date();

    await journey.save();

    // SOCKET EMIT
    const io = getIO();

    io.to(journey.trackingId).emit(
        "journey-ended",
        {
            status: "completed"
        }
    );

    return res.status(200).json(
        new ApiResponse(
            200,
            journey,
            "Journey ended successfully"
        )
    );
});

const getJourneyHistory = asynchandler(async (req, res) => {

    const journeys = await Journey.find({
        user: req.user._id
    }).sort({
        createdAt: -1
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            journeys,
            "Journey history fetched successfully"
        )
    );
});

const trackJourney = asynchandler(async (req, res) => {

    const journey = await Journey.findOne({
        trackingId: req.params.trackingId
    }).populate(
        "user",
        "name"
    );

    if (!journey) {
        throw new ApiError(
            404,
            "Journey not found"
        );
    }

    return res.status(200).json(
        new ApiResponse(
            200,
            journey,
            "Journey fetched successfully"
        )
    );
});

export {
    startJourney,
    endJourney,
    getJourneyHistory,
    trackJourney
};